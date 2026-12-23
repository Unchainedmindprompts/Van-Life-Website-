import Link from "next/link";
import type { Metadata } from "next";
import { ORIGIN } from "@/lib/business";
import { COMPARE_MATCHUPS } from "@/lib/compare-matchups";
import { getModelPage } from "@/lib/model-pages";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { getVerifiedTelemetry } from "@/components/SpecTelemetry";
import { formatVanName, getVehicleWing, vans } from "@/lib/vans";
import PageHeroBanner from "@/components/PageHeroBanner";
import BuyerConciergeCard from "@/components/BuyerConciergeCard";
import ShowroomRigCard from "@/components/ShowroomRigCard";
import ClippedScrollWindow from "@/components/kinetic/ClippedScrollWindow";
import SideGlideShowcase from "@/components/kinetic/SideGlideShowcase";

const PAGE_TITLE =
  "4x4 Class C & Super C RVs (2026–2027): Entegra, Winnebago EKKO, Jayco & Dynamax Compared | Starry Van";
const PAGE_DESCRIPTION =
  "Shop and compare 16 manufacturer-verified AWD Compact Class C crossovers and heavy-duty 4x4 Super C motorhomes & expedition trucks—including Entegra Condor & Accolade XT, Winnebago EKKO, Jayco Granite Ridge & Seneca XT, Dynamax Isata 5 4x4, AEONrv & AEONrv EXT, and Storyteller GXV HILT.";
const HERO_ALT =
  "Lifted 4x4 Super C overland motorhome with molded cab-over cap, steel off-road bumper, and all-terrain tires parked on a Western backcountry canyon overlook at golden hour";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/4x4-class-c-rvs",
  image: "/images/heroes/class-c-4x4-super-c-canyon-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
});

export const CLASS_C_SHOWROOM_FAQS = [
  {
    question: "What is the difference between an AWD Class C and a 4x4 Super C motorhome?",
    answer:
      "The chassis underneath determines the class. Compact AWD Class Cs (such as the Entegra Condor 22T/23S, Jayco Granite Ridge 22T, Winnebago EKKO 22A/23B, and Tiffin Open Trail 25 AO) are built on light-duty 11,000-to-11,030-lb GVWR Ford Transit or Mercedes-Benz Sprinter van cutaways with on-demand electronic AWD and 5,000-lb towing. Heavy-duty 4x4 Super Cs (such as the Entegra Accolade XT, Jayco Seneca XT, and Dynamax Isata 5 4x4) are built on 19,500+ lb GVWR commercial diesel truck frames (Ford F-550/F-600 Power Stroke or Ram 5500 Cummins) featuring true mechanical 2-speed 4WD low-range transfer cases and 10,000-to-12,000+ lb towing capacities.",
  },
  {
    question: "Are Entegra Coach motorhomes classified as Class Cs or Super Cs?",
    answer:
      "Entegra Coach builds both. The Entegra Condor (22T on Ford Transit 350HD AWD and 23S on Mercedes Sprinter 3500 AWD) is a compact, zero-slide AWD Class C adventure crossover. The Entegra Accolade XT (29T on Ford F-550 4x4 and 32U/35L on Ford F-600 4x4) is a heavy-duty 4x4 Super C diesel motorhome.",
  },
  {
    question: "How do modern 4x4 Class C crossovers avoid cab-over water leaks?",
    answer:
      "Traditional budget Class C motorhomes leak where multi-piece aluminum trim seams join the over-cab bunk to laminated wood sidewalls. Modern overland Class Cs and Super Cs address this with one-piece seamless molded fiberglass cab-over front caps (Entegra Condor & Accolade XT, Jayco Granite Ridge & Seneca XT, Dynamax Isata 5) or full thermal-bridge-free closed-cell composite monocoques/panels (AEONrv, Supertramp, Storyteller GXV HILT, Rossmönster).",
  },
  {
    question: "Will an AWD Class C or 4x4 Super C fit in a 10-foot or 12-foot RV garage door?",
    answer:
      "No fixed-roof AWD Class C crossover clears a 10-foot door—models like the Winnebago EKKO (10 ft 6 in to 10 ft 11 in) and Entegra Condor / Jayco Granite Ridge (11 ft 1 in to 11 ft 3 in) strictly require a 12-foot RV shop door (only the lowered Rossmönster Baja hard pop-top sits at 9 ft 11 in). Heavy-duty 4x4 Super Cs and Class 5 trucks (Entegra Accolade XT and Jayco Seneca XT at 12 ft 6 in, Dynamax Isata 5 at 12 ft 4 in, and Storyteller GXV HILT at 12 ft 7 in) exceed 12-foot doors and require a 14-foot commercial bay.",
  },
  {
    question: "When should a buyer step up from a Class B camper van to a 4x4 Class C?",
    answer:
      "Step up to an AWD Class C crossover when you want 50+ gallons of heated fresh water (vs. 20–37 gal in a Class B), an indoor heated bike/ski garage under dedicated twin-to-king beds, and composite wall insulation while staying under 25.5 feet. Step up to a 4x4 Super C when you need a true walk-in residential dry bath, 3,000+ lbs of payload for 4–6 passengers, true 4WD low-range gearing, or 10,000–12,000 lbs of towing capacity.",
  },
];

export default function FourByFourClassCShowroomPage() {
  const awdClassCRigs = vans
    .filter((v) => getVehicleWing(v) === "awd-class-c")
    .map((van) => {
      const content = getModelPage(van.id);
      if (!content) return null;
      return {
        van,
        modelYear: content.ledger.modelYear,
        tagline: content.tagline,
        telemetry: getVerifiedTelemetry(van.id),
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const superCRigs = vans
    .filter((v) => getVehicleWing(v) === "super-c-4x4")
    .map((van) => {
      const content = getModelPage(van.id);
      if (!content) return null;
      return {
        van,
        modelYear: content.ledger.modelYear,
        tagline: content.tagline,
        telemetry: getVerifiedTelemetry(van.id),
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const allFourByFourRigs = [...awdClassCRigs, ...superCRigs];
  const classCMatchups = COMPARE_MATCHUPS.filter(
    (m) => m.category !== "class-b-van"
  );

  const pageUrl = `${ORIGIN}/4x4-class-c-rvs`;
  const jsonLd = buildPageGraph([
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: websiteRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/heroes/class-c-4x4-super-c-canyon-hero-og-1200x630.jpg`,
      },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#list` },
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#list`,
      name: "Verified AWD Class C & 4x4 Super C Motorhomes",
      numberOfItems: allFourByFourRigs.length,
      itemListElement: allFourByFourRigs.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: formatVanName(item.van.maker, item.van.name),
        url: `${ORIGIN}/models/${item.van.id}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      isPartOf: { "@id": `${pageUrl}#webpage` },
      mainEntity: CLASS_C_SHOWROOM_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "4x4 Class C & Super C RVs",
          item: pageUrl,
        },
      ],
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PageHeroBanner
        breadcrumbLabel="4x4 Class C & Super C"
        eyebrow={`01 // ${allFourByFourRigs.length} Manufacturer-Verified AWD & 4x4 Spec Sheets`}
        title="4x4 Class C & Super C Showroom."
        subtitle={`Compare ${awdClassCRigs.length} nimble AWD Compact Class C crossovers (Entegra Condor, Winnebago EKKO, Jayco Granite Ridge, AEONrv, Tiffin Open Trail) alongside ${superCRigs.length} heavy-duty 2-speed 4x4 Super Cs & Expedition Trucks (Entegra Accolade XT, Jayco Seneca XT, Dynamax Isata 5, Storyteller GXV HILT, Rossmönster, Supertramp).`}
        imageSrc="/images/heroes/class-c-4x4-super-c-canyon-hero.jpg"
        imageAlt={HERO_ALT}
        objectPosition="72% 52%"
        textSide="left"
      />

      {/* ─── Band 1: 3-Architecture Engineering Decision Matrix (Class B vs. AWD Class C vs. 4x4 Super C) ─── */}
      <section className="relative z-10 bg-chalk text-ink border-b border-ink/14 py-16 md:py-22 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
              01 // Choose The Right Engineering Platform First
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-ink leading-[0.95] mb-4">
            Class B Van vs. AWD Class C vs. 4x4 Super C.
          </h2>
          <p className="text-ink-muted text-base md:text-lg max-w-3xl leading-relaxed mb-8">
            Most RV sites lump 23-foot Transit AWD crossovers and 31-foot
            19,500-lb commercial diesel Super Cs into one confusing bucket. Here
            is where the physics actually split:
          </p>

          <div className="overflow-x-auto bg-stone-card border border-ink/16 rounded-sm shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-basalt text-chalk font-mono text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 border-b border-white/14">Engineering Metric</th>
                  <th className="py-3.5 px-4 border-b border-white/14">Class B Camper Vans</th>
                  <th className="py-3.5 px-4 border-b border-white/14 text-champagne">AWD Compact Class C</th>
                  <th className="py-3.5 px-4 border-b border-white/14 text-signal">4x4 Super C &amp; Expedition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/12">
                <tr>
                  <td className="py-3.5 px-4 font-mono font-bold text-xs uppercase text-ink">Chassis &amp; GVWR</td>
                  <td className="py-3.5 px-4 text-ink/90">Sprinter / Transit / ProMaster unibody (9,050–11,030 lbs)</td>
                  <td className="py-3.5 px-4 text-ink font-medium">Transit 350HD / Sprinter 3500 cutaway (11,000–11,030 lbs)</td>
                  <td className="py-3.5 px-4 text-ink font-medium">Ford F-350/F-550/F-600 or Ram 5500 truck (14,000–19,500+ lbs)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-mono font-bold text-xs uppercase text-ink">4WD / AWD Transfer Case</td>
                  <td className="py-3.5 px-4 text-ink/90">On-demand electronic AWD (or FWD on ProMaster)</td>
                  <td className="py-3.5 px-4 text-ink font-medium">On-demand electronic AWD (snow &amp; graded forest roads)</td>
                  <td className="py-3.5 px-4 text-ink font-medium">True mechanical 2-speed 4WD (4-High + 4-Low crawling)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-mono font-bold text-xs uppercase text-ink">Body Width &amp; Length</td>
                  <td className="py-3.5 px-4 text-ink/90">79&quot;–81&quot; wide · 19&apos; 7&quot;–24&apos; 9&quot; long (fits standard stalls)</td>
                  <td className="py-3.5 px-4 text-ink font-medium">84&quot;–86.5&quot; wide · 22&apos; 0&quot;–25&apos; 6&quot; long (zero slide-outs)</td>
                  <td className="py-3.5 px-4 text-ink font-medium">85&quot;–101&quot; wide · 23&apos; 6&quot;–37&apos; 3&quot; long (0–2 slide-outs)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-mono font-bold text-xs uppercase text-ink">Fresh Water &amp; Bath</td>
                  <td className="py-3.5 px-4 text-ink/90">18–37 gal · Compact wet bath or fold-away shower</td>
                  <td className="py-3.5 px-4 text-ink font-medium">48–59 gal heated · Pivoting dry/wet or enclosed bath + bike garage</td>
                  <td className="py-3.5 px-4 text-ink font-medium">40–120 gal · Full walk-in residential dry bath (Super Cs)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-mono font-bold text-xs uppercase text-ink">Tow Hitch &amp; Shop Door</td>
                  <td className="py-3.5 px-4 text-ink/90">3,500–5,000 lbs · 10-ft or 12-ft shop door</td>
                  <td className="py-3.5 px-4 text-ink font-medium">5,000 lbs · Strictly requires 12-ft RV shop door</td>
                  <td className="py-3.5 px-4 text-ink font-medium">10,000–12,000+ lbs · Super Cs require 14-ft commercial bay</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── Band 2: Wing A — Compact AWD Class C Adventure Crossovers (Starry-Night Basalt) ─── */}
      <section
        id="awd-compact-class-c"
        className="relative z-10 py-20 md:py-26 px-6 bg-basalt-deep text-chalk border-b border-white/14 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                  02 // Wing A · {awdClassCRigs.length} Zero-Slide Cutaway Crossovers (22&apos;–25.5&apos;)
                </span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-[0.95]">
                AWD Compact Class C Crossovers.
              </h2>
              <p className="text-chalk/80 text-base md:text-lg leading-relaxed mt-3">
                Built on Ford Transit 350HD AWD and Mercedes-Benz Sprinter 3500
                AWD cutaways: zero slide-outs to jam or leak, 48–59 gallons of
                heated fresh water, and indoor heated bike &amp; ski garages.
              </p>
            </div>
            <Link
              href="/compare?vans=entegra-condor-22t,jayco-granite-ridge-22t,winnebago-ekko-22a"
              className="px-5 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shrink-0 self-start lg:self-auto"
            >
              Compare Condor vs. Granite Ridge vs. EKKO &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awdClassCRigs.map(({ van, modelYear, tagline, telemetry }, idx) => (
              <SideGlideShowcase
                key={van.id}
                direction={idx % 2 === 0 ? "left" : "right"}
                distancePx={40}
                className="h-full"
              >
                <ShowroomRigCard
                  van={van}
                  modelYear={modelYear}
                  tagline={tagline}
                  telemetry={telemetry}
                  surface="dark"
                />
              </SideGlideShowcase>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Band 3: Wing B — Heavy-Duty 4x4 Super C & Expedition Trucks (Desert Chalk) ─── */}
      <section
        id="super-c-4x4"
        className="relative z-10 py-20 md:py-26 px-6 bg-chalk text-ink border-b border-ink/14 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                  03 // Wing B · {superCRigs.length} Commercial Truck 4x4s (2-Speed 4WD Low-Range)
                </span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-ink leading-[0.95]">
                4x4 Super C Motorhomes &amp; Expedition Trucks.
              </h2>
              <p className="text-ink-muted text-base md:text-lg leading-relaxed mt-3">
                True mechanical 4WD low-range transfer cases on Ford F-350/F-550
                Power Stroke and Ram 5500 Cummins platforms—built for heavy
                10,000–12,000 lb towing, walk-in dry baths, and multi-week
                backcountry autonomy.
              </p>
            </div>
            <Link
              href="/compare?vans=entegra-accolade-xt-29t,jayco-seneca-xt-29t,dynamax-isata-5-28ss-4x4"
              className="px-5 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-basalt hover:bg-signal text-chalk rounded-sm transition-colors shrink-0 self-start lg:self-auto"
            >
              Compare 4x4 Super C Trio &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {superCRigs.map(({ van, modelYear, tagline, telemetry }, idx) => (
              <SideGlideShowcase
                key={van.id}
                direction={idx % 2 === 0 ? "left" : "right"}
                distancePx={40}
                className="h-full"
              >
                <ShowroomRigCard
                  van={van}
                  modelYear={modelYear}
                  tagline={tagline}
                  telemetry={telemetry}
                  surface="light"
                />
              </SideGlideShowcase>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Mid-Page Clipped Scroll Window ─── */}
      <ClippedScrollWindow
        imageSrc="/images/heroes/sprinter-desert-mtb-hero.webp"
        imageAlt="Adventure camper rig staged at a desert trailhead with mountain bikes"
        objectPosition="center 52%"
        minHeightClassName="min-h-[380px] md:min-h-[440px]"
      >
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
              04 // Cross-Segment Buyer Advisory
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-[0.95] mb-4 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">
            Torn Between A Sprinter Van{" "}
            <span className="text-champagne">And An AWD Class C?</span>
          </h2>
          <p className="text-chalk/90 text-base sm:text-lg max-w-2xl leading-relaxed mb-7">
            Run our 60-second matcher or test real family + full-water OCCC
            payload margins across all {vans.length} verified Class B, Class C,
            and Super C platforms.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/find-my-van"
              className="px-6 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
            >
              Take 11-Question Rig Matcher &rarr;
            </Link>
            <Link
              href="/systems/payload-calculator"
              className="px-6 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-basalt-deep/85 hover:bg-basalt border border-white/30 text-chalk rounded-sm transition-colors"
            >
              Test OCCC Payload Math
            </Link>
          </div>
        </div>
      </ClippedScrollWindow>

      {/* ─── Band 5: Head-to-Head 4x4 Class C Matchups & Visible FAQ Parity ─── */}
      <section className="relative z-10 py-16 md:py-22 px-6 bg-chalk text-ink">
        <div className="max-w-6xl mx-auto space-y-16">
          <div>
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                05 // Verified Head-to-Head Comparisons
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink mb-6">
              Direct 4x4 Class C &amp; Super C Rivalries.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {classCMatchups.map((m) => (
                <Link
                  key={m.slug}
                  href={`/compare/${m.slug}`}
                  className="group bg-stone-card border border-ink/16 hover:border-signal rounded-sm p-5 transition-all shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-signal-ink mb-1.5">
                      {m.eyebrow}
                    </span>
                    <h3 className="font-display font-extrabold uppercase text-xl text-ink group-hover:text-signal-ink leading-tight">
                      {m.shortLabel}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-ink-muted group-hover:text-signal-ink mt-4 inline-block">
                    Open Spec Verdict &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                06 // Buyer Questions Answered
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink mb-6">
              4x4 Class C vs. Super C Frequently Asked Questions.
            </h2>
            <div className="space-y-4">
              {CLASS_C_SHOWROOM_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-stone-card border border-ink/15 rounded-sm p-5 sm:p-6"
                >
                  <h3 className="font-display font-extrabold uppercase text-xl text-ink mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-ink/85 text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Band 7: Compact Availability & Builder Connection Strip ─── */}
          <div>
            <BuyerConciergeCard
              comparedModels={[
                "AWD Compact Class C (Condor / EKKO / Granite Ridge / AEONrv)",
                "4x4 Super C & Expedition (Accolade XT / Seneca XT / Isata 5 / HILT)",
              ]}
              sourceRoute="/4x4-class-c-rvs"
              defaultExpanded={false}
              headline="Interested in One of These 4x4 Rigs? Check Availability."
            />
          </div>
        </div>
      </section>
    </>
  );
}
