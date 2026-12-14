"use client";

import { useCallback, useState } from "react";
import { BUSINESS } from "./business";
import {
  extractProblemError,
  validateInquiry,
  type InquiryTopic,
  type ReferralChannel,
  type ValidatedInquiry,
} from "./inquiry-validation";
import { getWeb3FormsKey, submitWeb3Forms } from "./web3forms";

export { extractProblemError };

export type InquirySubmitStatus = "idle" | "sending" | "sent" | "error";

export interface DeliverStarryInquiryOptions {
  /** Raw inquiry input validated identically on client and server. */
  inquiry: {
    name: string;
    email: string;
    topic: InquiryTopic;
    message: string;
    website?: string;
    via?: ReferralChannel;
  };
  /** Subject line sent when Web3Forms browser transport is active. */
  web3Subject: string;
  /** Structured key-value fields attached to Web3Forms submissions. */
  web3Fields?: Record<string, string>;
  /** Server fallback endpoint when `NEXT_PUBLIC_WEB3FORMS_KEY` is unset (default `/api/contact`). */
  fallbackEndpoint?: string;
  /** Optional custom JSON payload for non-`/api/contact` fallback endpoints (e.g. `/api/subscribe`). */
  fallbackBody?: Record<string, unknown>;
  /**
   * Optional silent background subscriber sync (`RESEND_AUDIENCE_ID`) fired
   * non-blockingly when Web3Forms is active and subscriber/alert opt-in is enabled.
   */
  backgroundSubscriberSync?: {
    enabled: boolean;
    endpoint: "/api/subscribe" | "/api/compare-request";
    body: Record<string, unknown>;
  };
}

export function syncStarrySubscriberInBackground(
  endpoint: "/api/subscribe" | "/api/compare-request",
  body: Record<string, unknown>
): void {
  if (typeof fetch === "undefined") return;
  void fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/problem+json, application/json",
    },
    body: JSON.stringify(body),
  }).catch(() => {});
}

export async function deliverStarryInquiry(
  options: DeliverStarryInquiryOptions
): Promise<
  | { ok: true; validated: ValidatedInquiry }
  | { ok: false; error: string }
> {
  const checked = validateInquiry({
    name: options.inquiry.name,
    email: options.inquiry.email,
    topic: options.inquiry.topic,
    message: options.inquiry.message,
    website: options.inquiry.website ?? "",
    via: options.inquiry.via ?? "direct",
  });

  if (!checked.ok) {
    return { ok: false, error: checked.error };
  }

  const web3Key = getWeb3FormsKey();

  try {
    if (web3Key) {
      const result = await submitWeb3Forms({
        accessKey: web3Key,
        subject: options.web3Subject,
        name: checked.data.name,
        email: checked.data.email,
        botcheck: options.inquiry.website ?? "",
        fields: options.web3Fields ?? {
          topic: checked.data.topic,
          message: checked.data.message,
          referral_channel: checked.data.via,
        },
      });

      if (!result.ok) {
        return {
          ok: false,
          error: `${result.error} Please email ${BUSINESS.email} directly.`,
        };
      }

      if (options.backgroundSubscriberSync?.enabled) {
        syncStarrySubscriberInBackground(
          options.backgroundSubscriberSync.endpoint,
          options.backgroundSubscriberSync.body
        );
      }

      return { ok: true, validated: checked.data };
    }

    const endpoint = options.fallbackEndpoint ?? "/api/contact";
    const body = options.fallbackBody ?? checked.data;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/problem+json, application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));
    if (res.ok && (data as { ok?: boolean }).ok !== false) {
      if (
        options.backgroundSubscriberSync?.enabled &&
        endpoint !== "/api/subscribe" &&
        endpoint !== "/api/compare-request"
      ) {
        syncStarrySubscriberInBackground(
          options.backgroundSubscriberSync.endpoint,
          options.backgroundSubscriberSync.body
        );
      }
      return { ok: true, validated: checked.data };
    }

    return {
      ok: false,
      error: extractProblemError(
        data,
        `Online delivery is temporarily unavailable. Please email ${BUSINESS.email} directly.`
      ),
    };
  } catch {
    return {
      ok: false,
      error: `Could not reach the delivery service. Please try again or email ${BUSINESS.email} directly.`,
    };
  }
}

export function useStarryInquirySubmit(
  initialStatus: InquirySubmitStatus = "idle"
) {
  const [status, setStatus] = useState<InquirySubmitStatus>(initialStatus);
  const [errorMessage, setErrorMessage] = useState("");

  const reset = useCallback(() => {
    setStatus("idle");
    setErrorMessage("");
  }, []);

  const fail = useCallback((msg: string) => {
    setErrorMessage(msg);
    setStatus("error");
  }, []);

  const submit = useCallback(
    async (
      options: DeliverStarryInquiryOptions
    ): Promise<ValidatedInquiry | null> => {
      setErrorMessage("");
      setStatus("sending");
      const res = await deliverStarryInquiry(options);
      if (res.ok) {
        setStatus("sent");
        return res.validated;
      }
      setErrorMessage(res.error);
      setStatus("error");
      return null;
    },
    []
  );

  return {
    status,
    errorMessage,
    reset,
    fail,
    submit,
  };
}
