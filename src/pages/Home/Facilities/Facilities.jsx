import { motion } from "framer-motion";
import { Headphones, Layers, ShoppingBag, Truck } from "lucide-react";

const FACILITIES = [
  {
    icon: Layers,
    title: "Curated Selection",
    desc: "Hand-picked STEM, robotics, math & language kits across every age group.",
    tint: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
  },
  {
    icon: ShoppingBag,
    title: "Seamless Storefront",
    desc: "Instant search, transparent seller info, and smooth checkout flows.",
    tint: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Carefully packaged orders shipped quickly with full tracking updates.",
    tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    desc: "Real toy advisors ready to help you pick the right gift anytime.",
    tint: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  },
];

export default function Facilities() {
  return (
    <section className="container-page">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FACILITIES.map(({ icon: Icon, title, desc, tint }, idx) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="card-surface group p-6 hover:-translate-y-1 hover:border-indigo-200 dark:hover:border-indigo-500/40"
          >
            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${tint}`}
            >
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}