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
      className="bg-charcoal-950 border-y border-earth-700/60 py-7 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-5">
          <div>
            <p className="font-display text-[11px] font-bold tracking-[0.26em] uppercase text-earth-400">
              4x4 Crossover &amp; Expedition Truck Reality Check
            </p>
            <h2 className="font-display font-black text-xl md:text-2xl text-sand-100 mt-0.5">
              {context === "model" && modelName
                ? `3 Real-World Trade-Offs: ${modelName} vs. Steel-Body Class B Vans`
                : "3 Real-World Trade-Offs: Composite Crossovers & Expedition Trucks vs. Class B Vans"}
            </h2>
          </div>
          <Link
            href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
            className="text-xs font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 underline shrink-0"
          >
            Garage Door &amp; Shop Clearance Guide &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-4">
            <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-1.5">
              1. Wider 84&Prime;&ndash;96&Prime; Body Width
            </p>
            <p className="text-sm text-sand-300 leading-relaxed">
              Square composite boxes (84&Prime; AEONrv &amp; Open Trail, 86.5&Prime;
              EKKO, 85&Prime;&ndash;94&Prime; Baja, 96&Prime; HILT vs. ~79&Prime;&ndash;81&Prime;
              steel cargo vans) unlock full-width sleeping and elbow room, but
              catch branches on narrow forest two-tracks and overhang urban
              parking lines.
            </p>
          </div>

          <div
            className={`bg-charcoal-900 border rounded-xl p-4 ${
              requires14FtDoor
                ? "border-amber-500/70 bg-amber-950/20"
                : "border-charcoal-700"
            }`}
          >
            <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-1.5">
              2. 10&prime; 0&Prime;&ndash;12&prime; 7&Prime; Height &amp; Shop Doors
            </p>
            <p className="text-sm text-sand-300 leading-relaxed">
              Unlike 9&prime; 4&Prime;&ndash;9&prime; 6&Prime; ProMasters that
              squeeze under some 10-ft doors, AWD crossovers (10&prime; 6&Prime;
              EKKO 22A, 10&prime; 11&Prime; EKKO 23B, 11&prime; 2&Prime; Open
              Trail) strictly require a{" "}
              <strong className="text-sand-100">12-ft RV shop door</strong>
              &mdash;and the 12&prime; 7&Prime; Storyteller GXV HILT requires a{" "}
              <strong className="text-sand-100">
                14-ft commercial bay door
              </strong>
              .{" "}
              <Link
                href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
                className="text-earth-400 underline hover:text-earth-300"
              >
                Check door clearances
              </Link>
              .
            </p>
          </div>

          <div className="bg-charcoal-900 border border-forest-800/70 rounded-xl p-4">
            <p className="font-display text-[11px] font-bold tracking-widest uppercase text-forest-400 mb-1.5">
              3. Composite Thermal, Water &amp; Garage Payoff
            </p>
            <p className="text-sm text-sand-300 leading-relaxed">
              Eliminating curved steel ribs and thermal bridges delivers
              continuous foam-core insulation (R-15 on AEONrv, hydronic radiant
              floors on Baja &amp; Megatron),{" "}
              <strong className="text-sand-100">
                2&times;&ndash;5&times; the fresh water
              </strong>{" "}
              (40&ndash;120 gal vs. 18&ndash;37 gal in Class Bs), and{" "}
              <strong className="text-sand-100">
                50&ndash;93 cu. ft. heated pass-through garages
              </strong>{" "}
              for bikes and skis indoors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
