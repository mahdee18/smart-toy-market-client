import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Sparkles, Star } from "lucide-react";

const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1563207153-f403bf289096?auto=format&fit=crop&w=1400&q=85",
    position: "object-center",
    tag: "STEM Robotics",
    title: "Build, code & learn hands-on",
  },
  {
    img: "https://images.unsplash.com/photo-1527689638836-411945a2b57c?auto=format&fit=crop&w=1400&q=85",
    position: "object-center",
    tag: "Engineering",
    title: "Creative construction sets",
  },
  {
    img: "https://images.unsplash.com/photo-1548690596-f1722c190938?auto=format&fit=crop&w=1400&q=85",
    position: "object-center",
    tag: "Math & Logic",
    title: "Problem-solving made joyful",
  },
  {
    img: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1400&q=85",
    position: "object-center",
    tag: "Early Learning",
    title: "Safe, colorful playroom classics",
  },
  {
    img: "https://images.unsplash.com/photo-1676955597397-26afdbdeb94f?auto=format&fit=crop&w=1400&q=85",
    position: "object-center",
    tag: "Collectibles",
    title: "Curated models for every age",
  },
];

export const CarouselMain = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = () => setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const active = SLIDES[index];

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Main Featured Frame */}
      <div className="relative aspect-[4/3] w-full max-h-[470px] overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-900 shadow-2xl shadow-indigo-500/10 dark:border-slate-800 dark:shadow-black/50 sm:aspect-[16/10] lg:aspect-[16/11]">
        <AnimatePresence mode="wait">
          <motion.img
            key={active.img}
            src={active.img}
            alt={active.title}
            initial={{ opacity: 0.25, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25, scale: 0.99 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={`h-full w-full object-cover ${active.position}`}
          />
        </AnimatePresence>

        {/* Bottom Scrim & Caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-6 pt-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-amber-300" />
            {active.tag}
          </span>
          <p className="mt-2 font-display text-lg font-bold text-white sm:text-xl">
            {active.title}
          </p>
        </div>

        {/* Navigation Arrows */}
        <div className="absolute right-4 top-4 flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-slate-950/40 text-white backdrop-blur-md transition hover:bg-slate-950/70"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-slate-950/40 text-white backdrop-blur-md transition hover:bg-slate-950/70"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom Controls Row: Trust Badge + Dots (zero overlap, zero clipping) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
            <Star className="h-4 w-4 fill-current" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
              4.9 / 5.0 Rated
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Trusted by 2,400+ parents
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.img}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === index
                  ? "w-7 bg-indigo-600 dark:bg-indigo-400"
                  : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-600"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const Carousel2 = () => {
  return (
    <section className="relative py-8 sm:py-12 lg:py-14">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Safety-Certified Educational Marketplace
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Play smarter with{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400">
                curated STEM toys
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              Explore innovative, hands-on toys built for engineering, math, and language
              discovery—carefully vetted by educators and loved by young builders.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/alltoys" className="btn-gradient px-6 py-3 text-base">
                Explore Marketplace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/addAtoy" className="btn-subtle px-6 py-3 text-base">
                List a Toy
              </Link>
            </div>

            {/* Crisp Stats Row */}
            <div className="mt-8 grid max-w-md grid-cols-3 gap-6 border-t border-slate-200/80 pt-6 dark:border-slate-800">
              {[
                { value: "1,200+", label: "Smart Toys" },
                { value: "100%", label: "Kid-Safe" },
                { value: "24h", label: "Fast Dispatch" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <CarouselMain />
          </motion.div>
        </div>
      </div>
    </section>
  );
};