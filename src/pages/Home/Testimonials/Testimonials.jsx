import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const REVIEWS = [
  {
    name: "John Doe",
    role: "Parent • Language Kits",
    avatar: "https://i.pravatar.cc/100?img=1",
    quote:
      "Unlocking language skills! These toys are a fantastic resource for language learning. My kids are genuinely excited about words and reading.",
  },
  {
    name: "Mike Johnson",
    role: "Educator • Math Toys",
    avatar: "https://i.pravatar.cc/100?img=3",
    quote:
      "Educational play at its best. These math toys are a game-changer—my child not only learned faster but loved every moment of the process.",
  },
  {
    name: "Nevada Herbertson",
    role: "Parent • Engineering",
    avatar: "https://i.pravatar.cc/100?img=5",
    quote:
      "Engineer in the making! These kits ignited my child's creativity and problem-solving. A rare blend of durable quality and real fun.",
  },
  {
    name: "Jane Smith",
    role: "STEM Coach",
    avatar: "https://i.pravatar.cc/100?img=2",
    quote:
      "Future innovator alert! The engineering toys captivated my students' interest in science and technology. Exceptional variety and craftsmanship.",
  },
  {
    name: "Emily Thompson",
    role: "Parent • Early Play",
    avatar: "https://i.pravatar.cc/100?img=4",
    quote:
      "Language made fun! These toys transformed daily learning into a playful routine. My kids eagerly reach for them after school.",
  },
  {
    name: "Alexandra Johnson",
    role: "Parent • Math Magic",
    avatar: "https://i.pravatar.cc/100?img=6",
    quote:
      "My child's confidence in math has soared. The hands-on design makes abstract concepts click effortlessly.",
  },
];

export default function Testimonials() {
  return (
    <section className="container-page">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Community Stories
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Loved by parents & educators
        </h2>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
          Real feedback from families turning screen-free playtime into meaningful growth.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((review, idx) => (
          <motion.article
            key={review.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="card-surface flex h-full flex-col justify-between p-6"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-slate-300 dark:text-slate-700" />
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                “{review.quote}”
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <img
                src={review.avatar}
                alt={review.name}
                loading="lazy"
                className="h-10 w-10 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800"
              />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {review.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{review.role}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}