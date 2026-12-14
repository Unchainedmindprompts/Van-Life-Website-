import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { MODEL_COUNT } from "@/lib/market";
import { posts } from "@/lib/posts";
import { steps } from "@/lib/quiz";
import { vans } from "@/lib/vans";

export default function NotFound() {
  return (
    <section className="relative z-10 min-h-[75vh] bg-basalt-deep text-chalk py-24 px-6 flex items-center">
      <div className="max-w-4xl mx-auto w-full bg-basalt border border-white/15 rounded-sm overflow-hidden shadow-2xl">
        <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
        <div className="p-8 sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne mb-3">
            404 // Route Not Found
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-6xl text-chalk leading-[0.95] tracking-tight mb-4">
            That Trailhead Moved—Or Doesn&apos;t Exist.
          </h1>
          <p className="text-chalk/80 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
            We couldn&apos;t find the page you requested on {BUSINESS.name}. Jump
            straight into our {vans.length} manufacturer-verified Class B &amp; 4x4
            rig dossiers, run side-by-side comparisons, or browse our machine-readable
            indexes below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
            <Link
              href="/compare"
              className="px-4 py-3.5 bg-signal hover:bg-signal-hover text-chalk font-display font-bold text-xs tracking-[0.16em] uppercase rounded-sm transition-colors text-center"
            >
              Compare {vans.length} Verified Rigs &rarr;
            </Link>
            <Link
              href="/find-my-van"
              className="px-4 py-3.5 bg-basalt-deep hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk font-display font-bold text-xs tracking-[0.16em] uppercase rounded-sm transition-colors text-center"
            >
              {steps.length}-Question Match Quiz &rarr;
            </Link>
            <Link
              href="/4x4-class-c-rvs"
              className="px-4 py-3.5 bg-basalt-deep hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk font-display font-bold text-xs tracking-[0.16em] uppercase rounded-sm transition-colors text-center"
            >
              4x4 Class C &amp; Super C Showroom
            </Link>
            <Link
              href="/for-sale"
              className="px-4 py-3.5 bg-basalt-deep hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk font-display font-bold text-xs tracking-[0.16em] uppercase rounded-sm transition-colors text-center"
            >
              Vans For Sale &amp; Spec Checker
            </Link>
            <Link
              href="/market"
              className="px-4 py-3.5 bg-basalt-deep hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk font-display font-bold text-xs tracking-[0.16em] uppercase rounded-sm transition-colors text-center"
            >
              {MODEL_COUNT}-Model Market Index
            </Link>
            <Link
              href="/blog"
              className="px-4 py-3.5 bg-basalt-deep hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk font-display font-bold text-xs tracking-[0.16em] uppercase rounded-sm transition-colors text-center"
            >
              Browse {posts.length} Field Guides
            </Link>
          </div>

          <div className="pt-6 border-t border-white/14 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-chalk/65">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-champagne uppercase tracking-wider">
                Discovery &amp; Index:
              </span>
              <a href="/llms.txt" className="underline hover:text-chalk">
                /llms.txt
              </a>
              <a href="/llms-full.txt" className="underline hover:text-chalk">
                /llms-full.txt
              </a>
              <a
                href="/.well-known/agent.json"
                className="underline hover:text-chalk"
              >
                /.well-known/agent.json
              </a>
              <a href="/sitemap.xml" className="underline hover:text-chalk">
                /sitemap.xml
              </a>
            </div>
            <Link href="/contact" className="underline hover:text-champagne">
              Report a broken link &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
