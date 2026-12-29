import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";

const GALLERY_ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=85",
    title: "Modular Brick Studio",
    tag: "Building",
    span: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1575364289437-fb1479d52732?auto=format&fit=crop&w=900&q=85",
    title: "Natural Wood Blocks",
    tag: "Early Play",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1524086496832-aa348741b7b9?auto=format&fit=crop&w=900&q=85",
    title: "3×3 Speed Cube Lab",
    tag: "Logic",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1703668873708-3aca77ad2444?auto=format&fit=crop&w=900&q=85",
    title: "Classic Wood Flyer",
    tag: "Craft",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1695977722751-c2e0e5605614?auto=format&fit=crop&w=900&q=85",
    title: "Scale Jet Assembly",
    tag: "Engineering",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1644175897056-50f4d3a9a827?auto=format&fit=crop&w=1200&q=85",
    title: "Spectrum Tower Set",
    tag: "Creative",
    span: "md:col-span-2",
  },
];

export default function GallerySection() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section className="container-page">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Showcase
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Toy Gallery
        </h2>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
          A closer look at the creations, kits, and building sets inspiring kids every day.
        </p>
      </div>

      {/* Perfectly aligned bento rows */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.button
            key={item.title}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            onClick={() => setSelected(item)}
            className={`group relative h-64 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 text-left focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900 sm:h-72 ${item.span}`}
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  {item.tag}
                </span>
                <p className="font-display text-sm font-bold text-white">{item.title}</p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/60 text-white backdrop-blur-md transition hover:bg-slate-950"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[75vh] w-full bg-slate-950 object-contain"
              />
              <div className="px-6 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  {selected.tag}
                </p>
                <h3 className="font-display text-lg font-bold text-white">{selected.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}