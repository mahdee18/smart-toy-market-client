import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ChevronDown, PackageOpen, RotateCcw } from "lucide-react";
import { useToys } from "../../../hooks/useToys";
import Card9 from "./Card9";

export default function Category() {
  const { data: queryToys, isLoading, isError, refetch, isFetching } = useToys();

  const toys = useMemo(
    () => (Array.isArray(queryToys) ? queryToys : []),
    [queryToys]
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [displayedCount, setDisplayedCount] = useState(6);

  const categories = useMemo(() => {
    const unique = new Set(toys.map((toy) => toy.category).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [toys]);

  const filteredToys = useMemo(() => {
    if (activeCategory === "All") return toys;
    return toys.filter((toy) => toy.category === activeCategory);
  }, [toys, activeCategory]);

  const visibleToys = filteredToys.slice(0, displayedCount);
  const remaining = filteredToys.length - visibleToys.length;

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    setDisplayedCount(6);
  };

  return (
    <section id="categories" className="container-page">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Curated Catalog
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Shop by Category
        </h2>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
          Browse educational favorites across engineering, logic, language, and creative play.
        </p>
      </div>

      {/* Animated Pill Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleSelectCategory(category)}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="category-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/25"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Content States */}
      {isLoading && toys.length === 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card-surface overflow-hidden p-0">
              <div className="skeleton aspect-[4/3] w-full rounded-none" />
              <div className="space-y-3 p-5">
                <div className="skeleton h-5 w-2/3" />
                <div className="skeleton h-4 w-1/3" />
                <div className="skeleton h-10 w-full rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : isError && toys.length === 0 ? (
        <div className="card-surface mt-10 flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Connection timed out
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Our server took too long to wake up or your network connection dropped. Click retry to
            reconnect.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="btn-gradient mt-5"
          >
            <RotateCcw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
            {isFetching ? "Retrying…" : "Retry Loading Toys"}
          </button>
        </div>
      ) : visibleToys.length === 0 ? (
        <div className="card-surface mt-10 flex flex-col items-center justify-center py-16 text-center">
          <PackageOpen className="mb-3 h-10 w-10 text-slate-400" />
          <p className="font-semibold text-slate-800 dark:text-slate-200">
            No toys found in this category
          </p>
        </div>
      ) : (
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleToys.map((toy) => (
            <Card9 key={toy._id || toy.name} toy={toy} />
          ))}
        </motion.div>
      )}

      {remaining > 0 && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setDisplayedCount((prev) => prev + 6)}
            className="btn-subtle px-6 py-3"
          >
            Show More ({remaining} left)
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}