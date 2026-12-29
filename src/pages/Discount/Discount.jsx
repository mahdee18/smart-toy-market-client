import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const HIGHLIGHTS = [
  "Non-toxic, safety-certified materials verified for every age group",
  "Curated by educators to spark engineering, math & creative skills",
  "Transparent ratings, seller profiles, and responsive customer support",
];

export default function Discount() {
  return (
    <section className="container-page">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Balanced Image Collage */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative grid grid-cols-2 items-center gap-4 lg:col-span-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -right-4 -z-10 h-32 w-32 bg-[radial-gradient(#6366f1_1.5px,transparent_1.5px)] [background-size:14px_14px] opacity-40"
          />

          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1509676525236-7baa68632153?auto=format&fit=crop&w=900&q=85"
                alt="Toddler solving wooden puzzle on floor"
                loading="lazy"
                className="aspect-square w-full object-cover object-center transition duration-500 hover:scale-105"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1484820540004-14229fe36ca4?auto=format&fit=crop&w=900&q=85"
                alt="Child stacking colorful educational blocks"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top transition duration-500 hover:scale-105"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <img
              src="https://images.unsplash.com/photo-1557452765-5b57d100c1dc?auto=format&fit=crop&w=900&q=85"
              alt="Happy young child playing safely with educational toys"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-top transition duration-500 hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Why Choose Us
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Built for joyful play and complete peace of mind
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            We go beyond offering an enchanting catalog of smart toys. Every item on our
            marketplace is selected with durability, child safety, and real educational value
            at the center—helping kids learn naturally while they play.
          </p>

          <ul className="mt-6 space-y-3">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link to="/alltoys" className="btn-gradient px-6 py-3">
              Start Exploring
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}