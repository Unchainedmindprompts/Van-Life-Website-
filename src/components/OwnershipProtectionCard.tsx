import Link from "next/link";
import { formatVanName, type VanModel } from "@/lib/vans";
import {
  OWNERSHIP_PARTNER_DISCLOSURE,
  OWNERSHIP_SPONSORED_LINK_PROPS,
  buildOutdoorsyAffiliateUrl,
  buildRoamlyAffiliateUrl,
  getModelProtectionPlan,
  getModelRentalGuidance,
} from "@/lib/ownership-partners";

export type OwnershipCardProps =
  | {
      variant: "model";
      van: VanModel;
    }
  | {
      variant: "model-rental";
      van: VanModel;
    }
  | {
      variant: "model-insurance";
      van: VanModel;
    }
  | {
      variant: "quiz-experience";
      van: VanModel;
    }
  | {
      variant: "compare";
      leftVan: VanModel;
      rightVan: VanModel;
      matchupSlug: string;
    }
  | {
      variant: "compare-workbench";
      vans: VanModel[];
    }
  | {
      variant: "builder";
      builderName: string;
      builderSlug: string;
    }
  | {
      variant: "for-sale";
    }
  | {
      variant: "article-inline";
      mode: "insurance-focus" | "rental-and-insurance" | "warranty-and-glass";
      subId: string;
    }
  | {
      variant: "article";
      mode: "insurance-focus" | "rental-and-insurance" | "warranty-and-glass";
      subId: string;
    };

export default function OwnershipProtectionCard(props: OwnershipCardProps) {
  if (props.variant === "model-rental") {
    const { van } = props;
    const displayName = formatVanName(van.maker, van.name);
    const rental = getModelRentalGuidance(van);
    const rentalUrl = buildOutdoorsyAffiliateUrl({
      mode: "search",
      keywords: rental.searchKeywords,
      subId: `model-${van.id}-rent`,
    });

    return (
      <aside
        aria-label={`Try Before You Buy Weekend Rental for ${displayName}`}
        className="my-8 bg-stone-card border border-ink/14 border-l-[4px] border-l-signal rounded-sm p-6 sm:p-7 shadow-2xs"
      >
        <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-signal-ink">
            Try Before You Buy
          </span>
          <span
            className={`font-mono text-[10px] font-semibold tracking-[0.12em] uppercase px-2 py-0.5 rounded-xs border ${
              rental.availability === "exact-model"
                ? "bg-alpine/12 border-alpine/35 text-alpine"
                : "bg-sand-warm border-ink/18 text-ink-muted"
            }`}
          >
            {rental.badge}
          </span>
        </div>

        <h3 className="font-display font-extrabold uppercase text-2xl sm:text-[26px] text-ink leading-tight mb-2.5">
          {rental.headline}
        </h3>

        <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-5 max-w-3xl">
          {rental.explanation}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={rentalUrl}
            {...OWNERSHIP_SPONSORED_LINK_PROPS}
            className="inline-flex items-center justify-center px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
          >
            {rental.ctaLabel} ↗
          </a>
          <Link
            href="/blog/rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math"
            className="text-xs sm:text-sm font-medium text-ink-muted hover:text-ink underline underline-offset-4"
          >
            Rental math &amp; owner tax rules &rarr;
          </Link>
        </div>

        <p className="text-[11px] text-ink-muted/80 mt-4 pt-3 border-t border-ink/10 leading-relaxed">
          {OWNERSHIP_PARTNER_DISCLOSURE}
        </p>
      </aside>
    );
  }

  if (props.variant === "model-insurance") {
    const { van } = props;
    const displayName = formatVanName(van.maker, van.name);
    const protection = getModelProtectionPlan(van, "model");
    const isHeavyTruck =
      van.chassis.toLowerCase().includes("5500") ||
      van.chassis.toLowerCase().includes("f-550") ||
      van.chassis.toLowerCase().includes("f-600") ||
      van.chassis.toLowerCase().includes("f-350");

    return (
      <aside
        aria-label={`Free 2-Minute RV Insurance and Warranty Quote for ${displayName}`}
        className="my-8 bg-stone-card border border-ink/14 border-l-[4px] border-l-alpine rounded-sm p-6 sm:p-7 shadow-2xs"
      >
        <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-alpine">
            Real Monthly Cost Check
          </span>
          <span className="font-mono text-[10px] font-semibold tracking-[0.12em] uppercase px-2 py-0.5 rounded-xs bg-alpine/12 border border-alpine/35 text-alpine">
            $0 · Free 2-Min Quote
          </span>
        </div>

        <h3 className="font-display font-extrabold uppercase text-2xl sm:text-[26px] text-ink leading-tight mb-2.5">
          Check Real Agreed-Value RV Insurance on a {van.name}
        </h3>

        <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-5 max-w-3xl">
          {protection.insuranceSummary}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={protection.insuranceUrl}
            {...OWNERSHIP_SPONSORED_LINK_PROPS}
            className="inline-flex items-center justify-center px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-alpine hover:bg-basalt text-chalk rounded-sm transition-colors"
          >
            Get Free 2-Min Roamly RV Insurance Quote ↗
          </a>
        </div>

        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mt-4">
          Shopping used or past the 12&ndash;24 month factory coach warranty?{" "}
          <a
            href={protection.warrantyUrl}
            {...OWNERSHIP_SPONSORED_LINK_PROPS}
            className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
          >
            Check RV Extended Warranty (VSC) ↗
          </a>{" "}
          &middot;{" "}
          <a
            href={protection.windshieldUrl}
            {...OWNERSHIP_SPONSORED_LINK_PROPS}
            className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
          >
            {isHeavyTruck
              ? "Heavy-Duty RV Towing ↗"
              : "ADAS Windshield Cover ↗"}
          </a>
        </p>

        <p className="text-[11px] text-ink-muted/80 mt-4 pt-3 border-t border-ink/10 leading-relaxed">
          {OWNERSHIP_PARTNER_DISCLOSURE}
        </p>
      </aside>
    );
  }

  if (props.variant === "quiz-experience") {
    const { van } = props;
    const displayName = formatVanName(van.maker, van.name);
    const rental = getModelRentalGuidance(van);
    const protection = getModelProtectionPlan(van, "quiz");
    const rentalUrl = buildOutdoorsyAffiliateUrl({
      mode: "search",
      keywords: rental.searchKeywords,
      subId: `quiz-${van.id}-rent`,
    });

    return (
      <section
        aria-label={`Where to See, Touch and Drive a ${displayName}`}
        className="mt-8 bg-stone-card text-ink border border-ink/16 rounded-sm overflow-hidden shadow-xs"
      >
        <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-7 h-[3px] bg-signal" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-signal-ink">
                See, Touch &amp; Feel It In Person
              </p>
            </div>
            <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink leading-[0.98] mb-2.5">
              Where Can You Step Inside &amp; Experience a {van.name}?
            </h3>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Specs on a screen only tell half the story&mdash;standing in the
              aisle, testing the bed length, and driving it on a real highway
              tells you the rest. Here are the two best ways to experience one
              with zero sales pressure:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Option 1: Step inside & rent-test near you on Outdoorsy */}
            <div className="bg-chalk border border-ink/14 border-t-[3px] border-t-signal rounded-sm p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] font-bold tracking-[0.15em] uppercase text-signal-ink">
                  01 &middot; Drive &amp; Sleep In One Near You
                </span>
                <h4 className="font-display font-extrabold uppercase text-xl text-ink leading-tight">
                  {rental.availability === "exact-model"
                    ? `Try a Real ${van.name} for a Weekend`
                    : "Try a Similar-Size Rig Near Your ZIP"}
                </h4>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {rental.availability === "exact-model"
                    ? `Private owners rent out real ${displayName} vans on Outdoorsy. Spending two nights in one near your town is the easiest way to test the bed, wet bath, and driving feel firsthand.`
                    : `Because ${displayName} is built in smaller numbers, local dealer lots rarely have one sitting open. Renting a comparable ${rental.searchKeywords} layout near you on Outdoorsy lets you feel the real cabin size and driving position in person first.`}
                </p>
              </div>
              <div>
                <a
                  href={rentalUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-4 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                >
                  {rental.availability === "exact-model"
                    ? `See ${van.name} Rentals Near You ↗`
                    : "See Comparable Rentals Near You ↗"}
                </a>
              </div>
            </div>

            {/* Option 2: Full visual guide + official manufacturer showroom / dealer locator */}
            <div className="bg-chalk border border-ink/14 border-t-[3px] border-t-basalt rounded-sm p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] font-bold tracking-[0.15em] uppercase text-ink-muted">
                  02 &middot; Photos, Floorplans &amp; Showrooms
                </span>
                <h4 className="font-display font-extrabold uppercase text-xl text-ink leading-tight">
                  See Cabin Layout &amp; {van.maker} Locations
                </h4>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Read our plain-English {van.name} guide (with interactive
                  day/night floorplan scale), or visit {van.maker}&apos;s
                  official page for factory photo galleries, walkthroughs, and
                  their nearest dealer or factory tour.
                </p>
              </div>
              <div className="space-y-2.5">
                <Link
                  href={`/models/${van.id}`}
                  className="block w-full text-center px-4 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors"
                >
                  Read Our Full {van.name} Guide &rarr;
                </Link>
                <a
                  href={van.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
                >
                  Visit {van.maker}&apos;s Official Site &amp; Dealer Locator ↗
                </a>
              </div>
            </div>
          </div>

          {/* Soft, zero-pressure early-budgeting insurance note */}
          <div className="bg-chalk/80 border border-ink/12 rounded-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              <strong className="text-ink">
                Curious what monthly insurance runs on a {van.priceRange} rig?
              </strong>{" "}
              Check a free 2-minute RV estimate with Roamly anytime ($0, no
              commitment &middot;{" "}
              <a
                href={protection.warrantyUrl}
                {...OWNERSHIP_SPONSORED_LINK_PROPS}
                className="text-signal-ink hover:text-ink underline underline-offset-3"
              >
                used-van warranty info ↗
              </a>
              ).
            </p>
            <a
              href={protection.insuranceUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="inline-flex items-center justify-center px-4 py-2.5 font-display font-bold text-xs tracking-[0.13em] uppercase bg-alpine hover:bg-basalt text-chalk rounded-sm transition-colors shrink-0"
            >
              Free 2-Min Insurance Estimate ↗
            </a>
          </div>

          <p className="text-[11px] text-ink-muted/80 pt-2 border-t border-ink/10 leading-relaxed">
            {OWNERSHIP_PARTNER_DISCLOSURE}
          </p>
        </div>
      </section>
    );
  }

  if (props.variant === "model") {
    const { van } = props;
    const displayName = formatVanName(van.maker, van.name);
    const rental = getModelRentalGuidance(van);
    const protection = getModelProtectionPlan(van, "model");
    const rentalUrl = buildOutdoorsyAffiliateUrl({
      mode: "search",
      keywords: rental.searchKeywords,
      subId: `model-${van.id}-rent`,
    });
    const isHeavyTruck =
      van.chassis.toLowerCase().includes("5500") ||
      van.chassis.toLowerCase().includes("f-550") ||
      van.chassis.toLowerCase().includes("f-600") ||
      van.chassis.toLowerCase().includes("f-350");

    return (
      <section
        aria-label={`Try Before You Buy and Insurance Check for ${displayName}`}
        className="my-12 bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-2xl"
      >
        <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-2">
              <span
                className="w-8 h-[3px] bg-alpine-bright"
                aria-hidden="true"
              />
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne">
                See It In Person &amp; Check Ownership Costs
              </p>
            </div>
            <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl md:text-4xl text-chalk leading-[0.98]">
              Test-Drive a {van.name} &amp; Check Monthly Insurance.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Column 1: Weekend Rental / Footprint Reality Check */}
            <div className="bg-basalt-deep border border-white/14 rounded-sm p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-chalk/65">
                    01 // Weekend Layout &amp; Chassis Test
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-0.5 border ${
                      rental.availability === "exact-model"
                        ? "bg-alpine/35 border-alpine-bright/60 text-alpine-bright"
                        : "bg-signal/15 border-champagne/50 text-champagne"
                    }`}
                  >
                    {rental.badge}
                  </span>
                </div>

                <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-chalk leading-tight">
                  {rental.headline}
                </h3>

                <p className="text-xs sm:text-sm text-chalk/85 leading-relaxed">
                  {rental.explanation}
                </p>
              </div>

              <div className="pt-4 border-t border-white/12 space-y-2.5">
                <a
                  href={rentalUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs transition-colors"
                >
                  {rental.ctaLabel} ↗
                </a>
                <p className="text-[11px] font-mono text-chalk/70 text-center">
                  Already buying or own one?{" "}
                  <Link
                    href="/blog/rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math"
                    className="text-champagne underline decoration-signal underline-offset-3 hover:text-chalk"
                  >
                    See real Outdoorsy net profit &amp; IRS § 280A tax rules &rarr;
                  </Link>
                </p>
              </div>
            </div>

            {/* Column 2: Roamly Agreed-Value Insurance + VSC / Glass */}
            <div className="bg-basalt-deep border border-white/14 rounded-sm p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-chalk/65">
                    02 // Agreed-Value &amp; Out-Of-Warranty Cover
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-0.5 bg-alpine/35 border border-alpine-bright/60 text-alpine-bright">
                    Free 2-Min Quote · Rental-Eligible
                  </span>
                </div>

                <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-chalk leading-tight">
                  {protection.headline}
                </h3>

                <p className="text-xs sm:text-sm text-chalk/85 leading-relaxed">
                  {protection.insuranceSummary}
                </p>
                <p className="text-xs text-chalk/75 leading-relaxed">
                  {protection.warrantyAndGlassSummary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/12 space-y-2.5">
                <a
                  href={protection.insuranceUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.15em] uppercase bg-champagne hover:bg-chalk text-basalt-deep rounded-xs transition-colors"
                >
                  Get Free 2-Min Roamly RV Insurance Quote ↗
                </a>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={protection.warrantyUrl}
                    {...OWNERSHIP_SPONSORED_LINK_PROPS}
                    className="text-center px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider border border-white/20 hover:border-champagne text-champagne hover:text-chalk rounded-xs transition-colors"
                  >
                    Extended Warranty (VSC) ↗
                  </a>
                  <a
                    href={protection.windshieldUrl}
                    {...OWNERSHIP_SPONSORED_LINK_PROPS}
                    className="text-center px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider border border-white/20 hover:border-champagne text-champagne hover:text-chalk rounded-xs transition-colors"
                  >
                    {isHeavyTruck
                      ? "Heavy-Duty RV Towing ↗"
                      : "ADAS Windshield Cover ↗"}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-chalk/65 font-mono pt-2 border-t border-white/10 leading-relaxed">
            {OWNERSHIP_PARTNER_DISCLOSURE}
          </p>
        </div>
      </section>
    );
  }

  if (props.variant === "compare-workbench") {
    const selectedVans = props.vans;
    const roamlyInsUrl = buildRoamlyAffiliateUrl(
      "rv-insurance",
      "compare-workbench-ins"
    );
    const roamlyVscUrl = buildRoamlyAffiliateUrl(
      "extended-warranty",
      "compare-workbench-vsc"
    );

    return (
      <section
        aria-label="Pre-Purchase Insurance and Weekend Test-Drive Check for Selected Vans"
        className="my-10 bg-stone-card text-ink border border-ink/14 border-t-[4px] border-t-alpine rounded-sm p-6 sm:p-8 shadow-2xs"
      >
        <div className="max-w-3xl mb-6">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-alpine mb-1.5">
            Narrowed It Down to {selectedVans.length} Rigs?
          </p>
          <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink leading-tight mb-2">
            Check Real Monthly Insurance &amp; Weekend-Test Before You Decide.
          </h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Spec tables narrow the shortlist&mdash;these two quick checks show
            what each rig really costs to insure and how the layout feels on an
            overnight trip.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Roamly $0 2-Min Insurance Quote */}
          <div className="lg:col-span-5 bg-chalk border border-ink/12 rounded-sm p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-alpine">
                  01 · Real Monthly Insurance
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-xs bg-alpine/12 border border-alpine/35 text-alpine">
                  $0 · 2-Min Quote
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                Agreed-Value RV insurance rates vary noticeably between Sprinter
                diesel, Ford Transit AWD, Ram ProMaster, and 4x4 trucks. Run a
                free 2-minute Roamly quote so you don&apos;t guess on monthly
                ownership cost.
              </p>
            </div>
            <div className="space-y-2.5 pt-2">
              <a
                href={roamlyInsUrl}
                {...OWNERSHIP_SPONSORED_LINK_PROPS}
                className="block w-full text-center px-4 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-alpine hover:bg-basalt text-chalk rounded-sm transition-colors"
              >
                Get Free 2-Min Roamly Insurance Quote ↗
              </a>
              <p className="text-xs text-ink-muted leading-relaxed">
                Comparing used or out-of-warranty units?{" "}
                <a
                  href={roamlyVscUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
                >
                  Check RV Extended Warranty (VSC) ↗
                </a>
              </p>
            </div>
          </div>

          {/* Right: Outdoorsy Weekend Test for the Selected Rigs */}
          <div className="lg:col-span-7 bg-chalk border border-ink/12 rounded-sm p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-signal-ink">
                02 · Weekend Layout Test on Outdoorsy
              </span>
              <p className="text-sm text-ink-muted leading-relaxed">
                Rent your top pick (or a matching chassis footprint where
                factory-direct rigs are rare) near your zip before signing a
                $150k&ndash;$300k+ purchase order:
              </p>
            </div>

            <div
              className={`grid grid-cols-1 gap-3 ${
                selectedVans.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
              }`}
            >
              {selectedVans.map((van) => {
                const rental = getModelRentalGuidance(van);
                const rentUrl = buildOutdoorsyAffiliateUrl({
                  mode: "search",
                  keywords: rental.searchKeywords,
                  subId: `compare-wb-${van.id}`,
                });
                return (
                  <div
                    key={van.id}
                    className="bg-stone-card border border-ink/12 rounded-sm p-3.5 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <span
                        className={`inline-block font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs border mb-1.5 ${
                          rental.availability === "exact-model"
                            ? "bg-alpine/12 border-alpine/35 text-alpine"
                            : "bg-sand-warm border-ink/14 text-ink-muted"
                        }`}
                      >
                        {rental.availability === "exact-model"
                          ? "Exact Model"
                          : "Comparable Chassis"}
                      </span>
                      <p className="font-display font-bold uppercase text-base text-ink leading-tight">
                        {formatVanName(van.maker, van.name)}
                      </p>
                    </div>
                    <a
                      href={rentUrl}
                      {...OWNERSHIP_SPONSORED_LINK_PROPS}
                      className="block w-full text-center px-3 py-2.5 font-display font-bold text-xs tracking-[0.12em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                    >
                      Test on Outdoorsy ↗
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-[11px] text-ink-muted/85 mt-5 pt-3 border-t border-ink/10 leading-relaxed">
          {OWNERSHIP_PARTNER_DISCLOSURE}
        </p>
      </section>
    );
  }

  if (props.variant === "compare") {
    const { leftVan, rightVan, matchupSlug } = props;
    const leftName = formatVanName(leftVan.maker, leftVan.name);
    const rightName = formatVanName(rightVan.maker, rightVan.name);
    const leftRental = getModelRentalGuidance(leftVan);
    const rightRental = getModelRentalGuidance(rightVan);
    const leftRentUrl = buildOutdoorsyAffiliateUrl({
      mode: "search",
      keywords: leftRental.searchKeywords,
      subId: `cmp-${matchupSlug}-l`,
    });
    const rightRentUrl = buildOutdoorsyAffiliateUrl({
      mode: "search",
      keywords: rightRental.searchKeywords,
      subId: `cmp-${matchupSlug}-r`,
    });
    const roamlyInsUrl = buildRoamlyAffiliateUrl(
      "rv-insurance",
      `cmp-${matchupSlug}-ins`
    );
    const roamlyVscUrl = buildRoamlyAffiliateUrl(
      "extended-warranty",
      `cmp-${matchupSlug}-vsc`
    );

    return (
      <section
        aria-label={`Weekend Test-Drive and Insurance Comparison for ${leftName} vs. ${rightName}`}
        className="mb-14 bg-stone-card text-ink border border-ink/14 border-t-[4px] border-t-signal rounded-sm p-6 sm:p-8 shadow-2xs"
      >
        <div className="max-w-3xl mb-6">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-signal-ink mb-1.5">
            Real-World Tiebreaker
          </p>
          <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink leading-tight mb-2">
            Torn Between {leftVan.name} and {rightVan.name}?
          </h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Spec sheets show tank gallons and battery kWh, not how two adults
            move past each other at 6:00 AM or what monthly Agreed-Value
            insurance actually costs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Weekend Test on Outdoorsy */}
          <div className="lg:col-span-7 bg-chalk border border-ink/12 rounded-sm p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-signal-ink">
                01 · Weekend Layout Test on Outdoorsy
              </p>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Where an exact factory-direct rig rarely appears on rental apps,
                we point you honestly to the matching chassis footprint:
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-stone-card border border-ink/12 rounded-sm p-4 flex flex-col justify-between gap-3">
                <div>
                  <span
                    className={`inline-block font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs border mb-1.5 ${
                      leftRental.availability === "exact-model"
                        ? "bg-alpine/12 border-alpine/35 text-alpine"
                        : "bg-sand-warm border-ink/14 text-ink-muted"
                    }`}
                  >
                    {leftRental.badge}
                  </span>
                  <p className="font-display font-bold uppercase text-base text-ink leading-snug">
                    {leftName}
                  </p>
                </div>
                <a
                  href={leftRentUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block text-center px-3 py-2.5 font-display font-bold text-xs tracking-[0.13em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                >
                  {leftRental.ctaLabel} ↗
                </a>
              </div>

              <div className="bg-stone-card border border-ink/12 rounded-sm p-4 flex flex-col justify-between gap-3">
                <div>
                  <span
                    className={`inline-block font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs border mb-1.5 ${
                      rightRental.availability === "exact-model"
                        ? "bg-alpine/12 border-alpine/35 text-alpine"
                        : "bg-sand-warm border-ink/14 text-ink-muted"
                    }`}
                  >
                    {rightRental.badge}
                  </span>
                  <p className="font-display font-bold uppercase text-base text-ink leading-snug">
                    {rightName}
                  </p>
                </div>
                <a
                  href={rightRentUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block text-center px-3 py-2.5 font-display font-bold text-xs tracking-[0.13em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                >
                  {rightRental.ctaLabel} ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right: Roamly $0 Insurance Quote */}
          <div className="lg:col-span-5 bg-chalk border border-ink/12 rounded-sm p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-alpine">
                  02 · Real Insurance Spread
                </p>
                <span className="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-xs bg-alpine/12 border border-alpine/35 text-alpine">
                  $0 · 2-Min Quote
                </span>
              </div>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Insurance premiums and extended warranties differ sharply across
                Sprinter diesel, Transit AWD, ProMaster gas, and 4x4 trucks.
                Check a real Agreed-Value motorhome quote before finalizing your
                budget.
              </p>
            </div>
            <div className="space-y-2.5 pt-2">
              <a
                href={roamlyInsUrl}
                {...OWNERSHIP_SPONSORED_LINK_PROPS}
                className="block w-full text-center px-4 py-3 font-display font-bold text-xs tracking-[0.14em] uppercase bg-alpine hover:bg-basalt text-chalk rounded-sm transition-colors"
              >
                Free 2-Min Roamly Insurance Quote ↗
              </a>
              <p className="text-xs text-ink-muted leading-relaxed">
                Buying used or past factory warranty?{" "}
                <a
                  href={roamlyVscUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
                >
                  Compare Extended Warranty (VSC) ↗
                </a>
              </p>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-ink-muted/85 mt-5 pt-3 border-t border-ink/10 leading-relaxed">
          {OWNERSHIP_PARTNER_DISCLOSURE}
        </p>
      </section>
    );
  }

  if (props.variant === "builder") {
    const { builderName, builderSlug } = props;
    const roamlyInsUrl = buildRoamlyAffiliateUrl(
      "rv-insurance",
      `builder-${builderSlug}-ins`
    );
    const roamlyGlassUrl = buildRoamlyAffiliateUrl(
      "windshield",
      `builder-${builderSlug}-glass`
    );
    const outdoorsyWheelbaseUrl = buildOutdoorsyAffiliateUrl({
      mode: "search",
      keywords: "sprinter camper van",
      subId: `builder-${builderSlug}-rent`,
    });

    return (
      <section
        aria-label={`Custom Camper Van Agreed-Value Insurance Check for ${builderName}`}
        className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-2xl"
      >
        <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne">
              Custom Build Financial Protection // Cash &amp; BYOV Buyers
            </p>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 bg-alpine/35 border border-alpine-bright/60 text-alpine-bright">
              RVIA · NOAH · Documented Build Sheets
            </span>
          </div>

          <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight">
            Commissioning A {builderName} Build? Don&apos;t Leave A $200k Rig On
            A $68k Cargo-VIN Auto Policy.
          </h3>

          <p className="text-sm text-chalk/85 leading-relaxed max-w-4xl">
            In standard passenger-auto quoting software, a 17-digit Sprinter,
            Transit, or ProMaster VIN decodes as an empty commercial cargo van
            and caps aftermarket equipment at $1,000–$5,000. When you pay cash
            or supply your own base van, no bank desk audits your policy before
            pickup. Roamly underwrites true{" "}
            <strong className="text-chalk">
              Agreed-Value custom conversion policies
            </strong>{" "}
            from itemized professional builder invoices, RVIA seals, or NOAH
            certifications—and allows optional peer-to-peer rental coverage.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={roamlyInsUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="px-6 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs transition-colors"
            >
              Get Free Agreed-Value Custom Van Quote (Roamly) ↗
            </a>
            <a
              href={outdoorsyWheelbaseUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="px-5 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.15em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/22 hover:border-champagne text-champagne hover:text-chalk rounded-xs transition-colors"
            >
              Weekend-Test 144&quot; vs. 170&quot; on Outdoorsy ↗
            </a>
            <a
              href={roamlyGlassUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-chalk/80 hover:text-champagne underline decoration-signal underline-offset-4"
            >
              Sprinter ADAS Windshield Protection ↗
            </a>
          </div>

          <p className="text-[11px] text-chalk/65 font-mono pt-2 border-t border-white/10 leading-relaxed">
            {OWNERSHIP_PARTNER_DISCLOSURE}
          </p>
        </div>
      </section>
    );
  }

  if (props.variant === "for-sale") {
    const roamlyInsUrl = buildRoamlyAffiliateUrl(
      "rv-insurance",
      "forsale-hub-ins"
    );
    const roamlyVscUrl = buildRoamlyAffiliateUrl(
      "extended-warranty",
      "forsale-hub-vsc"
    );
    const roamlyGlassUrl = buildRoamlyAffiliateUrl(
      "windshield",
      "forsale-hub-glass"
    );
    const outdoorsySearchUrl = buildOutdoorsyAffiliateUrl({
      mode: "search",
      keywords: "class b camper van",
      subId: "forsale-hub-rent",
    });
    const outdoorsyListUrl = buildOutdoorsyAffiliateUrl({
      mode: "list-your-rv",
      subId: "forsale-hub-host",
    });

    return (
      <section
        id="buyer-protection"
        aria-label="Pre-Purchase Insurance, Extended Warranty and Rental Due Diligence"
        className="relative z-10 bg-chalk text-ink border-b border-ink/14 py-16 md:py-20 px-6 scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 mb-2.5">
              <span className="w-8 h-[3px] bg-alpine" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-alpine">
                Steps 2 &amp; 3 · Before You Shake Hands on a Deal
              </p>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink leading-[0.98] mb-3">
              Check Real Insurance &amp; Test the Layout Before You Commit.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Once a listing&apos;s specs and price check out above, these two
              quick steps protect you from the biggest surprises private-party
              and dealer buyers run into.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Step 2: Roamly Agreed-Value RV Insurance & Used Extended Warranty */}
            <div className="bg-stone-card border border-ink/14 border-t-[4px] border-t-alpine rounded-sm p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-alpine">
                    Step 2 · Insurance &amp; Warranty
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-alpine/12 border border-alpine/35 text-alpine">
                    $0 · Free 2-Min Quote
                  </span>
                </div>
                <h3 className="font-display font-extrabold uppercase text-2xl text-ink leading-tight">
                  Get a Real Agreed-Value RV Insurance Quote
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Regular auto insurance often treats a converted $200k camper
                  van VIN like an empty cargo van and caps the interior build.
                  Run a free 2-minute Agreed-Value quote with Roamly before
                  pickup&mdash;it costs $0 and won&apos;t lock you in.
                </p>
              </div>

              <div className="space-y-3.5 pt-2">
                <a
                  href={roamlyInsUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-5 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-alpine hover:bg-basalt text-chalk rounded-sm transition-colors"
                >
                  Get Free 2-Min Roamly Insurance Quote ↗
                </a>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Buying a used 2021&ndash;2024 van past factory warranty?{" "}
                  <a
                    href={roamlyVscUrl}
                    {...OWNERSHIP_SPONSORED_LINK_PROPS}
                    className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
                  >
                    Check Extended Warranty (VSC) ↗
                  </a>{" "}
                  &middot;{" "}
                  <a
                    href={roamlyGlassUrl}
                    {...OWNERSHIP_SPONSORED_LINK_PROPS}
                    className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
                  >
                    ADAS Windshield Cover ↗
                  </a>
                </p>
              </div>
            </div>

            {/* Step 3: Outdoorsy Weekend Test-Drive Before Buying */}
            <div className="bg-stone-card border border-ink/14 border-t-[4px] border-t-signal rounded-sm p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-signal-ink">
                    Step 3 · Weekend Reality Check
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-sand-warm border border-ink/16 text-ink-muted">
                    Rent Near Your ZIP
                  </span>
                </div>
                <h3 className="font-display font-extrabold uppercase text-2xl text-ink leading-tight">
                  Rent-Test a Comparable Van Before You Buy
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Before flying across the country for a Revel, Storyteller,
                  Travato, Solis, or EKKO, rent a similar layout near you for
                  one weekend on Outdoorsy. Two nights on the road tells you
                  more than ten showroom walkthroughs.
                </p>
              </div>

              <div className="space-y-3.5 pt-2">
                <a
                  href={outdoorsySearchUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-5 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                >
                  Browse Camper Vans on Outdoorsy ↗
                </a>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Thinking about renting your van out to help cover payments?{" "}
                  <a
                    href={outdoorsyListUrl}
                    {...OWNERSHIP_SPONSORED_LINK_PROPS}
                    className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
                  >
                    Estimate Outdoorsy Owner Earnings ↗
                  </a>
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-ink-muted/85 leading-relaxed">
            {OWNERSHIP_PARTNER_DISCLOSURE}
          </p>
        </div>
      </section>
    );
  }

  if (props.variant === "article-inline") {
    const { mode, subId } = props;
    const roamlyInsUrl = buildRoamlyAffiliateUrl("rv-insurance", `${subId}-ins`);
    const roamlyVscUrl = buildRoamlyAffiliateUrl(
      "extended-warranty",
      `${subId}-vsc`
    );

    const isWarranty = mode === "warranty-and-glass";
    const ctaHref = isWarranty ? roamlyVscUrl : roamlyInsUrl;
    const badgeText = isWarranty
      ? "Skip Dealership F&I Markups"
      : "$0 · Free 2-Min Quote";
    const eyebrowText = isWarranty
      ? "Quick Out-of-Warranty Reality Check"
      : "Quick Monthly Cost Check";
    const headlineText = isWarranty
      ? "Price a Direct RV Extended Warranty (VSC) Before Paying Out of Pocket"
      : "Don't Guess on Insurance—Check a Real Agreed-Value RV Quote";
    const bodyText = isWarranty
      ? "Most Class B coach warranties expire in 12–24 months—leaving hydronic heaters, lithium inverters, and $2,000+ ADAS windshields exposed. See direct online VSC rates in two minutes."
      : "Standard auto policies often read a converted camper van VIN as an empty cargo van and cap interior build coverage. Checking a real Agreed-Value RV quote with Roamly takes 2 minutes and costs $0.";
    const buttonText = isWarranty
      ? "Check Direct RV Extended Warranty (VSC) ↗"
      : "Get Free 2-Min Roamly RV Insurance Quote ↗";

    return (
      <aside
        aria-label={headlineText}
        className="my-10 bg-chalk border border-ink/14 border-l-[4px] border-l-alpine rounded-xl p-5 sm:p-6 shadow-2xs"
      >
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-alpine">
            {eyebrowText}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-xs bg-alpine/12 border border-alpine/35 text-alpine">
            {badgeText}
          </span>
        </div>
        <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-ink leading-tight mb-2">
          {headlineText}
        </h3>
        <p className="text-sm text-ink-muted leading-relaxed mb-4">
          {bodyText}
        </p>
        <a
          href={ctaHref}
          {...OWNERSHIP_SPONSORED_LINK_PROPS}
          className="inline-flex items-center justify-center px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.13em] uppercase bg-alpine hover:bg-basalt text-chalk rounded-lg transition-colors"
        >
          {buttonText}
        </a>
        <p className="text-[11px] text-ink-muted/85 mt-3.5 pt-2.5 border-t border-ink/10 leading-relaxed">
          {OWNERSHIP_PARTNER_DISCLOSURE}
        </p>
      </aside>
    );
  }

  // variant === "article" (Calm Daylight Style)
  const { mode, subId } = props;
  const roamlyInsUrl = buildRoamlyAffiliateUrl("rv-insurance", `${subId}-ins`);
  const roamlyVscUrl = buildRoamlyAffiliateUrl(
    "extended-warranty",
    `${subId}-vsc`
  );
  const roamlyGlassUrl = buildRoamlyAffiliateUrl("windshield", `${subId}-glass`);
  const roamlyRoadsideUrl = buildRoamlyAffiliateUrl(
    "roadside-assistance",
    `${subId}-roadside`
  );
  const outdoorsyRentUrl = buildOutdoorsyAffiliateUrl({
    mode: "search",
    keywords: "class b camper van",
    subId: `${subId}-rent`,
  });
  const outdoorsyHostUrl = buildOutdoorsyAffiliateUrl({
    mode: "list-your-rv",
    subId: `${subId}-host`,
  });

  return (
    <section
      aria-label="Verified Ownership Insurance, Extended Warranty and Rental Tools"
      className="my-12 bg-chalk text-ink border border-ink/14 border-l-[4px] border-l-signal rounded-xl p-6 sm:p-7 shadow-xs"
    >
      {mode === "rental-and-insurance" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-signal-ink">
              Try Before You Buy
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-xs bg-sand-warm border border-ink/14 text-ink-muted">
              Weekend Test · Near Your ZIP
            </span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ink leading-tight">
            Weekend-Test a Camper Van Layout Before Spending $150k+.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Spending one weekend sleeping, cooking, and parking in a comparable
            van near home tells you more than ten showroom walkthroughs.
          </p>
          <div className="pt-1">
            <a
              href={outdoorsyRentUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="inline-flex items-center justify-center px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-lg transition-colors"
            >
              Browse Camper Vans Near You on Outdoorsy ↗
            </a>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
            Planning to rent yours out or check ownership insurance?{" "}
            <a
              href={outdoorsyHostUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
            >
              Estimate Outdoorsy Owner Earnings ↗
            </a>{" "}
            &middot;{" "}
            <a
              href={roamlyInsUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="font-semibold text-alpine hover:text-ink underline underline-offset-4"
            >
              Free 2-Min Roamly RV Insurance Quote ↗
            </a>
          </p>
        </div>
      )}

      {mode === "warranty-and-glass" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-alpine">
              Out-of-Warranty Protection Check
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-xs bg-alpine/12 border border-alpine/35 text-alpine">
              $0 · Free 2-Min Quote
            </span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ink leading-tight">
            Lock Agreed-Value Insurance &amp; Compare Direct Warranty Rates.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Skip dealership finance-office markups. Check true Agreed-Value RV
            insurance first, then price standalone extended service plans,
            heated ADAS windshield coverage, and heavy-duty RV towing online.
          </p>
          <div className="pt-1">
            <a
              href={roamlyInsUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="inline-flex items-center justify-center px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-alpine hover:bg-basalt text-chalk rounded-lg transition-colors"
            >
              Get Free 2-Min Agreed-Value RV Quote (Roamly) ↗
            </a>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
            Also worth pricing on older or heavily traveled rigs:{" "}
            <a
              href={roamlyVscUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
            >
              RV Extended Warranty (VSC) ↗
            </a>{" "}
            &middot;{" "}
            <a
              href={roamlyGlassUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
            >
              ADAS Windshield Cover ↗
            </a>{" "}
            &middot;{" "}
            <a
              href={roamlyRoadsideUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
            >
              Heavy-Duty RV Towing ↗
            </a>
          </p>
        </div>
      )}

      {mode === "insurance-focus" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-alpine">
              Custom &amp; High-Value RV Protection
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-xs bg-alpine/12 border border-alpine/35 text-alpine">
              RVIA · NOAH · Documented Builds
            </span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ink leading-tight">
            Check Real Agreed-Value Insurance Before Picking Up Your Rig.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Whether you are buying an RVIA factory Class B, a factory-direct
            composite rig, or a documented custom build, run a free 2-minute
            Agreed-Value quote before letting a standard auto policy treat your
            VIN like an empty cargo van.
          </p>
          <div className="pt-1">
            <a
              href={roamlyInsUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="inline-flex items-center justify-center px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-alpine hover:bg-basalt text-chalk rounded-lg transition-colors"
            >
              Get Free 2-Min Roamly RV Insurance Quote ↗
            </a>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
            Want to protect older systems or test a layout first?{" "}
            <a
              href={roamlyVscUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
            >
              Check Extended Warranty (VSC) ↗
            </a>{" "}
            &middot;{" "}
            <a
              href={outdoorsyRentUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="font-semibold text-signal-ink hover:text-ink underline underline-offset-4"
            >
              Weekend-Test a Van on Outdoorsy ↗
            </a>
          </p>
        </div>
      )}

      <p className="text-[11px] text-ink-muted/85 mt-5 pt-3 border-t border-ink/10 leading-relaxed">
        {OWNERSHIP_PARTNER_DISCLOSURE}
      </p>
    </section>
  );
}
