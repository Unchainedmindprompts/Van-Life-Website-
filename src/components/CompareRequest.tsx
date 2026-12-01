"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MARKET, findModel } from "@/lib/market";
import { BUSINESS } from "@/lib/business";
import {
  getWeb3FormsKey,
  isValidEmail,
  submitWeb3Forms,
} from "@/lib/web3forms";

export default function CompareRequest() {
  const router = useRouter();
  const [vanA, setVanA] = useState("");
  const [vanB, setVanB] = useState("");
  const [email, setEmail] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  const a = vanA ? findModel(vanA) : undefined;
  const b = vanB ? findModel(vanB) : undefined;
  const bothSelected = Boolean(a && b);
  const bothVerified = Boolean(a?.verified && b?.verified);
  const same = Boolean(a && b && a.id === b.id);
  const needsQueueRequest = Boolean(a && b && !same && !bothVerified);

  const options = useMemo(
    () =>
      MARKET.map((brand) => (
        <optgroup key={brand.brand} label={brand.brand}>
          {brand.models.map((m) => (
            <option key={m.id} value={m.id}>
              {brand.brand} {m.name}
              {m.verified ? " (full comparison available)" : ""}
            </option>
          ))}
        </optgroup>
      )),
    []
  );

  const selectCls =
    "w-full bg-charcoal-900 border border-charcoal-600 rounded px-4 py-3 text-sand-100 text-sm focus:border-earth-500 focus:outline-none";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!a || !b || same) return;

    // When both vans are verified in our ledger, navigate straight to the live side-by-side matrix!
    if (bothVerified) {
      router.push(`/compare?vans=${a.id},${b.id}`);
      return;
    }

    const cleanEmail = email.trim();
    if (!isValidEmail(cleanEmail)) {
      setState("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (botcheck.trim() !== "") {
      setState("error");
      setErrorMsg(`Unable to submit. Please email ${BUSINESS.email} directly.`);
      return;
    }

    setState("sending");
    setErrorMsg("");
    const web3Key =
      (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();

    try {
      if (web3Key) {
        const result = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `Starry Van Comparison Request: ${a.brand} ${a.name} vs. ${b.brand} ${b.name}`,
          email: cleanEmail,
          botcheck,
          fields: {
            form_source: "Market Index Comparison Queue",
            first_van: `${a.brand} ${a.name} (${a.id}${a.verified ? " · Verified" : " · Listed"})`,
            second_van: `${b.brand} ${b.name} (${b.id}${b.verified ? " · Verified" : " · Listed"})`,
            message: `Comparison queue request from /market:\n- First Van: ${a.brand} ${a.name} (${a.id})\n- Second Van: ${b.brand} ${b.name} (${b.id})\n- Notify Email: ${cleanEmail}`,
          },
        });

        if (result.ok) {
          setState("done");
        } else {
          setState("error");
          setErrorMsg(
            `${result.error} Please email ${BUSINESS.email} directly.`
          );
        }
        return;
      }

      // Fallback when NEXT_PUBLIC_WEB3FORMS_KEY is unset
      const res = await fetch("/api/compare-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, vanA, vanB }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setState("done");
      } else {
        setState("error");
        setErrorMsg(
          typeof data.error === "string"
            ? data.error
            : `Online request delivery is unavailable right now. Please email ${BUSINESS.email} directly.`
        );
      }
    } catch {
      setState("error");
      setErrorMsg(
        `Something went wrong sending that request. Please email ${BUSINESS.email} directly.`
      );
    }
  }

  if (state === "done") {
    return (
      <div className="border border-earth-700 bg-charcoal-800 rounded-lg p-6 text-center">
        <p className="text-sand-100 font-display font-bold text-lg mb-2">
          Comparison request received.
        </p>
        <p className="text-sand-300 text-sm leading-relaxed">
          {a && b
            ? `${a.brand} ${a.name} vs. ${b.brand} ${b.name} has been added to our fact-verification queue. We will email you when the manufacturer-sourced breakdown is live.`
            : "We will email you when the manufacturer-sourced comparison is live."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="border border-charcoal-600 bg-charcoal-800 rounded-xl p-6"
    >
      <div aria-hidden="true" className="hidden">
        <label>
          Botcheck
          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={botcheck}
            onChange={(e) => setBotcheck(e.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <label className="block">
          <span className="block text-xs font-display font-bold tracking-widest uppercase text-sand-400 mb-2">
            First van
          </span>
          <select
            value={vanA}
            onChange={(e) => {
              setVanA(e.target.value);
              setState("idle");
            }}
            className={selectCls}
            required
          >
            <option value="">Choose first van…</option>
            {options}
          </select>
        </label>
        <label className="block">
          <span className="block text-xs font-display font-bold tracking-widest uppercase text-sand-400 mb-2">
            Second van
          </span>
          <select
            value={vanB}
            onChange={(e) => {
              setVanB(e.target.value);
              setState("idle");
            }}
            className={selectCls}
            required
          >
            <option value="">Choose second van…</option>
            {options}
          </select>
        </label>
      </div>

      {same && (
        <p className="text-sm text-yellow-400 mb-4">
          Pick two different Class B models to compare side by side.
        </p>
      )}

      {bothVerified && !same && a && b && (
        <div className="border border-earth-700 bg-earth-900/25 rounded-lg p-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sand-200 text-sm">
            Both{" "}
            <strong className="text-sand-100">
              {a.brand} {a.name}
            </strong>{" "}
            and{" "}
            <strong className="text-sand-100">
              {b.brand} {b.name}
            </strong>{" "}
            carry full manufacturer-verified spec ledgers.
          </p>
          <Link
            href={`/compare?vans=${a.id},${b.id}`}
            className="inline-block text-center shrink-0 px-6 py-3 font-display font-bold text-xs tracking-widest uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
          >
            Compare Side-by-Side &rarr;
          </Link>
        </div>
      )}

      {needsQueueRequest && a && b && (
        <div className="space-y-4">
          <p className="text-xs text-sand-400 leading-relaxed">
            {a.verified || b.verified ? (
              <>
                One of your selections isn&apos;t in the 12-van verified spec
                pool yet (
                {a.verified ? (
                  <Link
                    href={`/models/${a.id}`}
                    className="text-earth-400 underline"
                  >
                    read the {a.brand} {a.name} guide here
                  </Link>
                ) : b.verified ? (
                  <Link
                    href={`/models/${b.id}`}
                    className="text-earth-400 underline"
                  >
                    read the {b.brand} {b.name} guide here
                  </Link>
                ) : null}
                ). Enter your email to put{" "}
                <strong className="text-sand-200">
                  {a.brand} {a.name} vs. {b.brand} {b.name}
                </strong>{" "}
                in the verification queue.
              </>
            ) : (
              <>
                Neither model has a completed fact ledger yet. Enter your email
                to request{" "}
                <strong className="text-sand-200">
                  {a.brand} {a.name} vs. {b.brand} {b.name}
                </strong>{" "}
                next.
              </>
            )}
          </p>

          <label className="block">
            <span className="block text-xs font-display font-bold tracking-widest uppercase text-sand-400 mb-2">
              Email me when this comparison is live
            </span>
            <input
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-charcoal-900 border border-charcoal-600 rounded px-4 py-3 text-sand-100 text-sm focus:border-earth-500 focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full px-6 py-3.5 font-display font-bold text-sm tracking-widest uppercase bg-earth-600 hover:bg-earth-500 disabled:opacity-50 text-sand-100 rounded transition-colors"
          >
            {state === "sending"
              ? "Sending Request…"
              : "Request Fact-Checked Comparison"}
          </button>

          {state === "error" && (
            <p className="text-sm text-earth-300 bg-charcoal-900 border border-earth-700/60 rounded p-3 text-center">
              {errorMsg}{" "}
              <a
                href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
                  `Comparison Request: ${a.brand} ${a.name} vs ${b.brand} ${b.name}`
                )}`}
                className="underline text-earth-400 hover:text-earth-300"
              >
                Email {BUSINESS.email}
              </a>
            </p>
          )}
        </div>
      )}

      {/* Always render a visible submit control when fewer than two distinct vans are picked */}
      {(!bothSelected || same) && (
        <button
          type="submit"
          disabled={!bothSelected || same}
          className="w-full px-6 py-3.5 font-display font-bold text-sm tracking-widest uppercase bg-earth-600 text-sand-100 rounded transition-colors disabled:bg-charcoal-700 disabled:text-sand-500 disabled:cursor-not-allowed"
        >
          Compare Side-by-Side
        </button>
      )}
    </form>
  );
}
