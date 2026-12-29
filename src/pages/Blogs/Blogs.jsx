import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown, Clock, Code2, Database, KeyRound, Layers } from "lucide-react";
import useTitle from "../../hooks/useTitle";

const ARTICLES = [
  {
    id: 1,
    icon: KeyRound,
    tag: "Security",
    readTime: "3 min read",
    question:
      "What are access tokens and refresh tokens? How do they work, and where should you store them?",
    summary:
      "Short-lived access tokens authorize API requests, while long-lived refresh tokens silently renew expired sessions.",
    blocks: [
      {
        heading: "Access Token",
        text: "A short-lived credential (typically 5–15 minutes) attached to API requests to prove identity and authorization scope. Limiting its lifespan shrinks the blast radius if leaked.",
      },
      {
        heading: "Refresh Token",
        text: "A long-lived credential exchanged solely with the auth server to mint a new access token once the current one expires—keeping users signed in seamlessly without re-entering passwords.",
      },
      {
        heading: "Where to Store Them Safely on the Client",
        bullets: [
          "Best practice: Store the refresh token in an HttpOnly, Secure, SameSite cookie so JavaScript (and XSS attacks) cannot read it.",
          "Keep the access token in application memory (React state/context) rather than localStorage whenever possible.",
          "Avoid localStorage for sensitive long-lived tokens because any injected script can exfiltrate them.",
        ],
      },
    ],
  },
  {
    id: 2,
    icon: Database,
    tag: "Databases",
    readTime: "4 min read",
    question: "SQL vs. NoSQL Databases — How do they compare?",
    summary:
      "Choose SQL for strict relational integrity and complex joins; choose NoSQL for flexible schemas and horizontal scale.",
    blocks: [
      {
        heading: "SQL (Relational — e.g., PostgreSQL, MySQL)",
        bullets: [
          "Structured tables with strict schemas and ACID transactions.",
          "Powerful JOINs and declarative SQL querying.",
          "Typically scales vertically (stronger hardware) with read replicas.",
          "Ideal for banking, orders, inventory ledgers, and strongly relational data.",
        ],
      },
      {
        heading: "NoSQL (Document / Key-Value / Graph — e.g., MongoDB, Redis)",
        bullets: [
          "Flexible, schema-less documents or specialized data structures.",
          "Designed for effortless horizontal sharding across distributed nodes.",
          "Ideal for catalogs, event feeds, caching, and rapidly evolving product models.",
        ],
      },
    ],
  },
  {
    id: 3,
    icon: Code2,
    tag: "Backend",
    readTime: "3 min read",
    question: "What is Express.js, and how does it compare to NestJS?",
    summary:
      "Express gives you minimal, unopinionated speed; NestJS adds enterprise TypeScript structure and dependency injection.",
    blocks: [
      {
        heading: "Express.js",
        text: "A minimal, battle-tested Node.js web framework giving developers full freedom over routing, middleware pipelines, and folder architecture—ideal for lightweight APIs and rapid prototypes.",
      },
      {
        heading: "NestJS",
        text: "A progressive TypeScript framework built on top of Express or Fastify. It enforces modular architecture using decorators, dependency injection, guards, and pipes—making large multi-team codebases maintainable and easy to test.",
      },
    ],
  },
  {
    id: 4,
    icon: Layers,
    tag: "MongoDB",
    readTime: "3 min read",
    question: "What is MongoDB Aggregation and how does it work?",
    summary:
      "A composable multi-stage data pipeline executed directly inside the database engine for fast analytics.",
    blocks: [
      {
        heading: "How the Pipeline Works",
        text: "Documents pass sequentially through stages like $match (filter), $lookup (join across collections), $group (compute sums/averages), $sort, and $project (reshape fields).",
      },
      {
        heading: "Why It Matters at Scale",
        text: "Running transformations inside MongoDB avoids shipping huge raw payloads over the network to Node.js—drastically cutting latency and memory usage when building dashboards and reports.",
      },
    ],
  },
];

export default function Blogs() {
  useTitle("Engineering Blog & FAQ — Smart Toy Market");
  const [openId, setOpenId] = useState(1);

  return (
    <section className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
          <BookOpen className="h-3.5 w-3.5" />
          Engineering Notes
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
          Full-Stack Architecture Q&amp;A
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
          Concise breakdowns of authentication, database trade-offs, backend frameworks, and
          aggregation pipelines.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl space-y-4">
        {ARTICLES.map((article) => {
          const isOpen = openId === article.id;
          const Icon = article.icon;
          return (
            <div key={article.id} className="card-surface overflow-hidden p-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : article.id)}
                className="flex w-full items-start justify-between gap-4 p-6 text-left transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {article.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                      {article.question}
                    </h2>
                    {!isOpen && (
                      <p className="mt-1 line-clamp-1 text-sm text-slate-500 dark:text-slate-400">
                        {article.summary}
                      </p>
                    )}
                  </div>
                </div>
                <ChevronDown
                  className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-indigo-600 dark:text-indigo-400" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-5 border-t border-slate-100 px-6 pb-6 pt-5 dark:border-slate-800 sm:pl-[84px]">
                      {article.blocks.map((block) => (
                        <div key={block.heading}>
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                            {block.heading}
                          </h3>
                          {block.text && (
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {block.text}
                            </p>
                          )}
                          {block.bullets && (
                            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                              {block.bullets.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                                  <span className="leading-relaxed">{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}