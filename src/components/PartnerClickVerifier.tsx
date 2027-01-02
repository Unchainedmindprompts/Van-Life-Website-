"use client";

import { useEffect } from "react";
import {
  PARTNER_CLICK_COOKIE_NAME,
  PARTNER_CLICK_COOKIE_SCOPE,
  PARTNER_CLICK_QUERY_PARAM,
  createPartnerClickProof,
  normalizeClickSubId,
} from "@/lib/partner-click-proof";

/**
 * Stamps trusted human interactions on `/go/roamly` and `/go/outdoorsy` anchors
 * before native browser navigation executes—blocking U.S./CA residential proxy
 * HTML scrapers from inflating Tune clicks while adding zero interstitial friction
 * or popup-blocker risk for real visitors.
 */
export default function PartnerClickVerifier() {
  useEffect(() => {
    function stampAnchor(event: Event) {
      if (!event.isTrusted) return;
      if (
        event.type === "keydown" &&
        (event as KeyboardEvent).key !== "Enter" &&
        (event as KeyboardEvent).key !== " "
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href*="/go/"]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      let parsed: URL;
      try {
        parsed = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (
        parsed.pathname !== "/go/roamly" &&
        parsed.pathname !== "/go/outdoorsy"
      ) {
        return;
      }

      const nowSec = Math.floor(Date.now() / 1000);
      const subId = normalizeClickSubId(parsed.searchParams.get("sub"));
      parsed.searchParams.set(
        PARTNER_CLICK_QUERY_PARAM,
        createPartnerClickProof(subId, nowSec)
      );
      anchor.href = parsed.toString();

      const cookieProof = createPartnerClickProof(
        PARTNER_CLICK_COOKIE_SCOPE,
        nowSec
      );
      const secureFlag =
        window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${PARTNER_CLICK_COOKIE_NAME}=${cookieProof}; path=/go; max-age=300; SameSite=Lax${secureFlag}`;
    }

    const opts: AddEventListenerOptions = { capture: true, passive: true };
    document.addEventListener("pointerdown", stampAnchor, opts);
    document.addEventListener("touchstart", stampAnchor, opts);
    document.addEventListener("keydown", stampAnchor, opts);
    document.addEventListener("auxclick", stampAnchor, opts);
    document.addEventListener("click", stampAnchor, opts);

    return () => {
      document.removeEventListener("pointerdown", stampAnchor, opts);
      document.removeEventListener("touchstart", stampAnchor, opts);
      document.removeEventListener("keydown", stampAnchor, opts);
      document.removeEventListener("auxclick", stampAnchor, opts);
      document.removeEventListener("click", stampAnchor, opts);
    };
  }, []);

  return null;
}
