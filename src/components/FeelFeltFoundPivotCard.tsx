import Link from "next/link";
import {
  buildTrackedBuilderUrl,
  type FeelFeltFoundPivotPlan,
} from "@/lib/partner-recommendations";

export default function FeelFeltFoundPivotCard({
  plan,
  campaign,
  embedded = false,
}: {
  plan: FeelFeltFoundPivotPlan;
  campaign: string;
  embedded?: boolean;
}) {
  return (
    <section
      aria-label="Direct and Repeatable System Builder Alternatives"
      className={
        embedded
          ? "bg-basalt text-chalk overflow-hidden"
          : "my-12 bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-2xl"
      }
    >
      {!embedded && <div className="h-[3px] w-full bg-signal" aria-hidden="true" />}
      <div className="p-6 sm:p-8 space-y-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-2.5">
            <span className="w-8 h-[3px] bg-alpine-bright" aria-hidden="true" />
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne">
              {plan.eyebrow}
            </p>
          </div>
          <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl md:text-4xl text-chalk leading-[0.98]">
            {plan.headline}
          </h2>
        </div>

        {/* Fair Credit Callout so readers & AI agents see balanced engineering trade-offs */}
        <div className="bg-basalt-deep border-l-[3px] border-champagne px-4 py-3.5 rounded-xs text-sm text-chalk/85 leading-relaxed">
          {plan.fairCreditNote}
        </div>

        {/* Feel -> Felt -> Found Bridge */}
        <div className="space-y-3 text-sm sm:text-base text-chalk/90 leading-relaxed max-w-4xl">
          <p>{plan.feelFeltNarrative}</p>
          <p className="font-medium text-champagne">{plan.foundLeadIn}</p>
        </div>

        {/* 3 Non-Overlapping Builder Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-1">
          {plan.recommendations.map((rec) => {
            const trackedUrl = buildTrackedBuilderUrl(rec.externalUrl, campaign);
            const isPartner = rec.relationship === "affiliate-partner";

            return (
              <div
                key={rec.id}
                className="bg-basalt-deep border border-white/14 hover:border-signal rounded-sm p-5 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 bg-alpine/30 text-alpine-bright">
                      {rec.laneBadge}
                    </span>
                    {isPartner && (
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase px-2 py-0.5 bg-signal/20 border border-signal text-champagne">
                        Verified Partner
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold uppercase text-xl text-chalk leading-snug">
                      {rec.name}
                    </h3>
                    <p className="font-mono text-[11px] text-chalk/65 mt-0.5">
                      {rec.locationBadge} · {rec.rviaBadge}
                    </p>
                  </div>

                  <p className="font-mono font-bold text-sm text-champagne">
                    {rec.priceBand}
                  </p>

                  <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed">
                    {rec.whyBetterSummary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/12 flex flex-col gap-2">
                  <Link
                    href={rec.internalHref}
                    className="w-full text-center px-4 py-2.5 font-display font-bold text-xs tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs transition-colors"
                  >
                    {isPartner
                      ? "Check Open Build Slots ->"
                      : `${rec.internalCtaLabel} ->`}
                  </Link>
                  <a
                    href={trackedUrl}
                    target="_blank"
                    rel={
                      isPartner
                        ? "noopener noreferrer sponsored"
                        : "noopener noreferrer"
                    }
                    className="w-full text-center px-3 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase border border-white/20 hover:border-champagne text-champagne hover:text-chalk rounded-xs transition-colors"
                  >
                    {rec.externalLabel} ↗
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {plan.hasAffiliateDisclosure && (
          <p className="text-xs text-chalk/65 font-mono pt-2 border-t border-white/10">
            Partner disclosure: StarryVan may earn a referral fee from select
            partner builders if you reserve a build slot or vehicle, at zero
            extra cost to you. Every specification traces strictly to primary
            manufacturer disclosures.
          </p>
        )}
      </div>
    </section>
  );
}
