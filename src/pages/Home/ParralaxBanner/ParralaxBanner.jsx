import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function ParralaxBanner() {
  return (
    <section className="container-page">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-950 shadow-xl dark:border-slate-800">
        <img
          src="https://images.unsplash.com/photo-1613602144332-f084fbe2429a?auto=format&fit=crop&w=1600&q=80"
          alt="Colorful smart toy building blocks"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/90 via-slate-950/80 to-violet-950/90" />

        <div className="relative z-10 flex flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-20">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-200 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Curated Collection
          </span>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Discover the best smart toys for curious young minds
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            From beginner building blocks to advanced engineering kits—browse verified listings
            and find their next favorite adventure today.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/alltoys" className="btn-gradient px-6 py-3 text-base">
              Browse All Toys
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              Join as a Seller
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}