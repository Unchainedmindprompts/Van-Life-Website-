import Link from "next/link";

export default function CrossoverTradeoffBanner({
  context = "model",
  modelName,
  requires14FtDoor = false,
}: {
  context?: "model" | "compare";
  modelName?: string;
  requires14FtDoor?: boolean;
}) {
  return (
    <section
      aria-label="4x4 Crossover and Expedition Truck Real-World Trade-Offs"
      className="relative z-10 bg-basalt border-y border-white/14 py-9 px-6 text-chalk"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-champagne">
                4x4 Crossover &amp; Expedition Truck Reality Check
              </p>
            </div>
            <h2 className="font-display font-extrabold uppercase text-2xl md:text-3xl text-chalk leading-tight">
              {context === "model" && modelName
                ? `3 Real-World Trade-Offs: ${modelName} vs. Steel-Body Class B Vans`
                : "3 Real-World Trade-Offs: Composite Crossovers & Expedition Trucks vs. Class B Vans"}
            </h2>
          </div>
          <Link
            href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
            className="font-mono text-xs font-semibold tracking-wider uppercase text-champagne hover:text-chalk underline underline-offset-4 shrink-0"
          >
            Garage Door &amp; Shop Clearance Guide &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-basalt-deep border border-white/14 rounded-sm overflow-hidden">
            <div className="h-[3px] w-12 bg-signal" aria-hidden="true" />
            <div className="p-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne mb-2">
                01 // 84&Prime;&ndash;96&Prime; Body Width
              </p>
              <p className="text-sm text-chalk/80 leading-relaxed">
                Square composite boxes (84&Prime; AEONrv &amp; Open Trail,
                86.5&Prime; EKKO, 85&Prime;&ndash;94&Prime; Baja, 96&Prime; HILT
                vs. ~79&Prime;&ndash;81&Prime; steel cargo vans) unlock
                full-width sleeping and elbow room, but catch branches on narrow
                forest two-tracks and overhang urban parking lines.
              </p>
            </div>
          </div>

          <div
            className={`bg-basalt-deep border rounded-sm overflow-hidden ${
              requires14FtDoor ? "border-signal" : "border-white/14"
            }`}
          >
            <div className="h-[3px] w-12 bg-signal" aria-hidden="true" />
            <div className="p-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne mb-2">
                02 // 10&prime; 0&Prime;&ndash;12&prime; 7&Prime; Shop Doors
              </p>
              <p className="text-sm text-chalk/80 leading-relaxed">
                Unlike 9&prime; 4&Prime;&ndash;9&prime; 6&Prime; ProMasters that
                squeeze under some 10-ft doors, AWD crossovers (10&prime;
                6&Prime; EKKO 22A, 10&prime; 11&Prime; EKKO 23B, 11&prime;
                2&Prime; Open Trail) strictly require a{" "}
                <strong className="text-chalk">12-ft RV shop door</strong>
                &mdash;and the 12&prime; 7&Prime; Storyteller GXV HILT requires
                a{" "}
                <strong className="text-champagne">
                  14-ft commercial bay door
                </strong>
                .{" "}
                <Link
                  href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
                  className="text-champagne underline hover:text-chalk"
                >
                  Check door clearances
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="bg-basalt-deep border border-alpine-bright/35 rounded-sm overflow-hidden">
            <div className="h-[3px] w-12 bg-alpine-bright" aria-hidden="true" />
            <div className="p-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-alpine-bright mb-2">
                03 // Composite Thermal &amp; Water Payoff
              </p>
              <p className="text-sm text-chalk/80 leading-relaxed">
                Eliminating curved steel ribs and thermal bridges delivers
                continuous foam-core insulation (R-15 on AEONrv, hydronic
                radiant floors on Baja &amp; Megatron),{" "}
                <strong className="text-chalk">
                  2&times;&ndash;5&times; the fresh water
                </strong>{" "}
                (40&ndash;120 gal vs. 18&ndash;37 gal in Class Bs), and{" "}
                <strong className="text-chalk">
                  50&ndash;93 cu. ft. heated pass-through garages
                </strong>{" "}
                for bikes and skis indoors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
