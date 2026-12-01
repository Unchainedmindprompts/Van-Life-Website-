export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const WEB3FORMS_FROM_NAME = "Starry Van Website";

const EMAIL_RE = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;

/**
 * Reads `NEXT_PUBLIC_WEB3FORMS_KEY` via literal property access so Next.js
 * inlines the public key into client bundles at build time.
 */
export function getWeb3FormsKey(): string {
  return (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim();
}

export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  return trimmed.length > 0 && trimmed.length <= 254 && EMAIL_RE.test(trimmed);
}

export interface Web3FormsSubmission {
  accessKey: string;
  subject: string;
  email: string;
  name?: string;
  botcheck?: string;
  fields: Record<string, string>;
}

export function buildWeb3FormsPayload(
  submission: Web3FormsSubmission
): Record<string, string> {
  return {
    access_key: submission.accessKey.trim(),
    from_name: WEB3FORMS_FROM_NAME,
    subject: submission.subject,
    botcheck: submission.botcheck ?? "",
    ...(submission.name ? { name: submission.name } : {}),
    email: submission.email.trim(),
    replyto: submission.email.trim(),
    ...submission.fields,
  };
}

/**
 * Submits directly from the browser to `https://api.web3forms.com/submit`
 * (required on Web3Forms' free tier, which blocks Vercel server-side IPs).
 */
export async function submitWeb3Forms(
  submission: Web3FormsSubmission
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (submission.botcheck && submission.botcheck.trim() !== "") {
    return { ok: false, error: "Automated submission blocked." };
  }

  const payload = buildWeb3FormsPayload(submission);
  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
  };

  if (res.ok && data.success === true) {
    return { ok: true };
  }

  return {
    ok: false,
    error:
      typeof data.message === "string" && data.message.trim()
        ? data.message
        : "Unable to complete form delivery right now.",
  };
}
