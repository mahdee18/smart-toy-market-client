import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Compass, Home } from "lucide-react";
import useTitle from "../../hooks/useTitle";

export default function NotFoundPage() {
  useTitle("404 — Page Not Found | Smart Toy Market");

  return (
    <section className="container-page flex min-h-[75vh] items-center justify-center py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-lg text-center"
      >
        <p className="font-display bg-gradient-to-br from-indigo-600 via-violet-500 to-fuchsia-500 bg-clip-text text-[7rem] font-extrabold leading-none tracking-tight text-transparent sm:text-[9rem]">
          404
        </p>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Looks like this toy wandered off
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
          The page you’re looking for doesn’t exist or may have been moved. Let’s get you back
          to exploring.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-gradient">
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link to="/alltoys" className="btn-subtle">
            <Compass className="h-4 w-4" />
            Browse Toys
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </button>
        </div>
      </motion.div>
    </section>
  );
}