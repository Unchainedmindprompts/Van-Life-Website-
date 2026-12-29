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
      variant: "compare";
      leftVan: VanModel;
      rightVan: VanModel;
      matchupSlug: string;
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
      variant: "article";
      mode: "insurance-focus" | "rental-and-insurance" | "warranty-and-glass";
      subId: string;
    };

export default function OwnershipProtectionCard(props: OwnershipCardProps) {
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
                Smart Pre-Purchase Due Diligence // Avoid $40k Year-1 Regret
              </p>
            </div>
            <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl md:text-4xl text-chalk leading-[0.98]">
              Two 5-Minute Checks Before Wiring Funds On A {van.name}.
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
        className="mb-16 bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-2xl"
      >
        <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
              Real-World Tiebreaker // Test The Footprint &amp; Insurance Spread
            </p>
            <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight">
              Torn Between {leftVan.name} And {rightVan.name}? Spend ~$500
              Testing Before Spending {leftVan.priceRange}.
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-basalt-deep border border-white/14 rounded-sm p-5 space-y-4">
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-alpine-bright">
                01 // Weekend Floorplan &amp; Chassis Test On Outdoorsy
              </p>
              <p className="text-xs sm:text-sm text-chalk/85 leading-relaxed">
                Spec sheets show tank gallons and battery kWh, not how two
                adults and a dog move past each other in the aisle at 6:00 AM or
                how each chassis handles highway crosswinds. Where an exact
                boutique rig isn&apos;t on rental apps, we point you honestly to
                the matching underlying chassis footprint:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="border border-white/14 rounded-xs p-3.5 flex flex-col justify-between gap-3 bg-basalt/55">
                  <div>
                    <span className="inline-block font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-white/10 text-champagne mb-1.5">
                      {leftRental.badge}
                    </span>
                    <p className="font-display font-bold uppercase text-base text-chalk">
                      {leftName}
                    </p>
                  </div>
                  <a
                    href={leftRentUrl}
                    {...OWNERSHIP_SPONSORED_LINK_PROPS}
                    className="block text-center px-3 py-2.5 font-display font-bold text-xs tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs transition-colors"
                  >
                    {leftRental.ctaLabel} ↗
                  </a>
                </div>

                <div className="border border-white/14 rounded-xs p-3.5 flex flex-col justify-between gap-3 bg-basalt/55">
                  <div>
                    <span className="inline-block font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-white/10 text-champagne mb-1.5">
                      {rightRental.badge}
                    </span>
                    <p className="font-display font-bold uppercase text-base text-chalk">
                      {rightName}
                    </p>
                  </div>
                  <a
                    href={rightRentUrl}
                    {...OWNERSHIP_SPONSORED_LINK_PROPS}
                    className="block text-center px-3 py-2.5 font-display font-bold text-xs tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs transition-colors"
                  >
                    {rightRental.ctaLabel} ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-basalt-deep border border-white/14 rounded-sm p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne">
                  02 // Agreed-Value Insurance &amp; VSC Check
                </p>
                <p className="text-xs sm:text-sm text-chalk/85 leading-relaxed">
                  Insurance premiums and extended service contracts differ
                  sharply across Sprinter diesel, Transit AWD, ProMaster gas,
                  and Class 5 4x4 trucks. Run a free 2-minute Agreed-Value
                  motorhome quote with Roamly before finalizing your budget.
                </p>
              </div>
              <div className="space-y-2 pt-2 border-t border-white/12">
                <a
                  href={roamlyInsUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-4 py-2.5 font-display font-bold text-xs tracking-[0.15em] uppercase bg-champagne hover:bg-chalk text-basalt-deep rounded-xs transition-colors"
                >
                  Free 2-Min Roamly Insurance Quote ↗
                </a>
                <a
                  href={roamlyVscUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider border border-white/20 hover:border-champagne text-champagne hover:text-chalk rounded-xs transition-colors"
                >
                  Compare Extended Warranty (VSC) ↗
                </a>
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
        aria-label="Pre-Purchase Insurance, Extended Warranty and Rental Due Diligence"
        className="relative z-10 bg-basalt-deep text-chalk border-y border-white/14 py-14 md:py-18 px-6"
      >
        <div className="max-w-7xl mx-auto space-y-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                Used &amp; Turnkey Buyer Protection // Before You Wire Closing
                Funds
              </p>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-chalk leading-[0.96]">
              Three Costly Mistakes Private-Party &amp; Dealer Buyers Avoid
              Here.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="bg-basalt border border-white/14 rounded-sm p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright">
                  01 // Agreed-Value Motorhome Policy
                </span>
                <h3 className="font-display font-extrabold uppercase text-xl text-chalk">
                  Lock Full Replacement Value—Not Cargo-VIN ACV
                </h3>
                <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed">
                  Paying cash for a used Sprinter, Transit, or custom build?
                  Regular auto policies often decode the 17-digit VIN as a bare
                  cargo van. Check a free 2-minute Agreed-Value RV quote with
                  Roamly before pickup.
                </p>
              </div>
              <a
                href={roamlyInsUrl}
                {...OWNERSHIP_SPONSORED_LINK_PROPS}
                className="block w-full text-center px-4 py-3 font-display font-bold text-xs tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs transition-colors"
              >
                Get Free Roamly Insurance Quote ↗
              </a>
            </div>

            <div className="bg-basalt border border-white/14 rounded-sm p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne">
                  02 // Expired 12–24 Mo Coach Warranties
                </span>
                <h3 className="font-display font-extrabold uppercase text-xl text-chalk">
                  Price Used-Van Extended Warranty &amp; ADAS Glass
                </h3>
                <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed">
                  Most 2021–2024 Class B vans are past their 1-to-2-year house
                  warranty—leaving hydronic heaters, inverters, and $2,000+
                  heated Sprinter ADAS windshields out of pocket. Compare
                  service-plan and glass coverage upfront.
                </p>
              </div>
              <div className="space-y-2">
                <a
                  href={roamlyVscUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-4 py-2.5 font-display font-bold text-xs tracking-[0.15em] uppercase bg-champagne hover:bg-chalk text-basalt-deep rounded-xs transition-colors"
                >
                  Check RV Extended Warranty (VSC) ↗
                </a>
                <a
                  href={roamlyGlassUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider border border-white/20 hover:border-champagne text-champagne rounded-xs transition-colors"
                >
                  ADAS Windshield &amp; Roadside ↗
                </a>
              </div>
            </div>

            <div className="bg-basalt border border-white/14 rounded-sm p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright">
                  03 // Weekend Floorplan Test Or Rental Offset
                </span>
                <h3 className="font-display font-extrabold uppercase text-xl text-chalk">
                  Rent The Layout First—Or Offset Payments
                </h3>
                <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed">
                  Before flying across the country for a used Revel, Storyteller,
                  Travato, Solis, or EKKO, rent one locally for a weekend on
                  Outdoorsy—or check real owner payout rates if you plan to rent
                  yours 14+ days a year.
                </p>
              </div>
              <div className="space-y-2">
                <a
                  href={outdoorsySearchUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-4 py-2.5 font-display font-bold text-xs tracking-[0.15em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/25 hover:border-signal text-chalk rounded-xs transition-colors"
                >
                  Browse Camper Vans on Outdoorsy ↗
                </a>
                <a
                  href={outdoorsyListUrl}
                  {...OWNERSHIP_SPONSORED_LINK_PROPS}
                  className="block w-full text-center px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider border border-white/20 hover:border-champagne text-champagne rounded-xs transition-colors"
                >
                  Check Outdoorsy Owner Earnings ↗
                </a>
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

  // variant === "article"
  const { mode, subId } = props;
  const roamlyInsUrl = buildRoamlyAffiliateUrl("rv-insurance", `${subId}-ins`);
  const roamlyVscUrl = buildRoamlyAffiliateUrl(
    "extended-warranty",
    `${subId}-vsc`
  );
  const roamlyGlassUrl = buildRoamlyAffiliateUrl(
    "windshield",
    `${subId}-glass`
  );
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
      className="my-12 relative overflow-hidden bg-basalt text-chalk border border-white/16 rounded-2xl p-6 sm:p-8 shadow-xl"
    >
      <div className="absolute top-0 inset-x-0 h-[3px] bg-signal" />

      {mode === "rental-and-insurance" && (
        <div className="space-y-5">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-champagne mb-2">
              Try Before You Buy &amp; Rental-Permitting RV Insurance
            </p>
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-chalk leading-tight">
              Run Your Own Weekend Test-Drive Or Rental-Eligible Policy Numbers.
            </h2>
          </div>
          <p className="text-sm text-chalk/85 leading-relaxed">
            Whether you are spending ~$500–$750 to cold-test a camper van layout
            before buying or checking whether a rental-permitting policy pencils
            out on your own rig, use the direct partner links below:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href={outdoorsyRentUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="text-center px-4 py-3 font-display font-bold text-xs tracking-wider uppercase bg-signal hover:bg-signal-hover text-white rounded-lg transition-colors"
            >
              Rent a Camper Van on Outdoorsy ↗
            </a>
            <a
              href={outdoorsyHostUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="text-center px-4 py-3 font-display font-bold text-xs tracking-wider uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/25 hover:border-champagne text-champagne rounded-lg transition-colors"
            >
              Estimate Outdoorsy Host Earnings ↗
            </a>
            <a
              href={roamlyInsUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="text-center px-4 py-3 font-display font-bold text-xs tracking-wider uppercase bg-champagne hover:bg-chalk text-basalt-deep rounded-lg transition-colors"
            >
              Free Roamly Rental-OK Quote ↗
            </a>
          </div>
        </div>
      )}

      {mode === "warranty-and-glass" && (
        <div className="space-y-5">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-champagne mb-2">
              Out-Of-Warranty Mechanical, House-System, Glass &amp; Towing Quotes
            </p>
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-chalk leading-tight">
              Compare Real Extended Warranty, ADAS Glass &amp; Heavy Towing
              Rates.
            </h2>
          </div>
          <p className="text-sm text-chalk/85 leading-relaxed">
            Skip finance-office markups at the dealership desk. You can price
            standalone motorhome Vehicle Service Contracts (VSC), heated ADAS
            Sprinter/Transit windshield protection, heavy-duty RV roadside
            towing, and Agreed-Value RV insurance directly online in two
            minutes:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={roamlyVscUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="text-center px-4 py-3 font-display font-bold text-xs tracking-wider uppercase bg-signal hover:bg-signal-hover text-white rounded-lg transition-colors"
            >
              Check Roamly Extended Warranty (VSC) ↗
            </a>
            <a
              href={roamlyInsUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="text-center px-4 py-3 font-display font-bold text-xs tracking-wider uppercase bg-champagne hover:bg-chalk text-basalt-deep rounded-lg transition-colors"
            >
              Free 2-Min Agreed-Value RV Insurance ↗
            </a>
            <a
              href={roamlyGlassUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="text-center px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase bg-basalt-deep border border-white/22 hover:border-champagne text-champagne rounded-lg transition-colors"
            >
              ADAS Windshield Protection ↗
            </a>
            <a
              href={roamlyRoadsideUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="text-center px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase bg-basalt-deep border border-white/22 hover:border-champagne text-champagne rounded-lg transition-colors"
            >
              Heavy-Duty RV Roadside Towing ↗
            </a>
          </div>
        </div>
      )}

      {mode === "insurance-focus" && (
        <div className="space-y-5">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-champagne mb-2">
              2-Minute Agreed-Value RV &amp; Custom Conversion Quote
            </p>
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-chalk leading-tight">
              Check Real Agreed-Value Insurance &amp; Warranty Numbers For Your
              Rig.
            </h2>
          </div>
          <p className="text-sm text-chalk/85 leading-relaxed">
            Whether you are insuring an RVIA factory Class B, a turnkey system
            build, or a NOAH-certified custom Sprinter—or comparing out-of-pocket
            risk once a 12-month factory coach warranty expires—get a real
            Agreed-Value quote before binding coverage on a standard auto form:
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={roamlyInsUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="px-5 py-3 font-display font-bold text-xs tracking-wider uppercase bg-signal hover:bg-signal-hover text-white rounded-lg transition-colors"
            >
              Get Free 2-Min Roamly RV Insurance Quote ↗
            </a>
            <a
              href={roamlyVscUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="px-5 py-3 font-display font-bold text-xs tracking-wider uppercase bg-basalt-deep border border-white/25 hover:border-champagne text-champagne rounded-lg transition-colors"
            >
              Check Extended Warranty (VSC) ↗
            </a>
            <a
              href={outdoorsyRentUrl}
              {...OWNERSHIP_SPONSORED_LINK_PROPS}
              className="px-5 py-3 font-display font-bold text-xs tracking-wider uppercase bg-basalt-deep border border-white/25 hover:border-champagne text-chalk rounded-lg transition-colors"
            >
              Rent-Test a Van on Outdoorsy ↗
            </a>
          </div>
        </div>
      )}

      <p className="text-[11px] text-chalk/65 font-mono mt-5 pt-3 border-t border-white/10 leading-relaxed">
        {OWNERSHIP_PARTNER_DISCLOSURE}
      </p>
    </section>
  );
}
