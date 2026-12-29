// src/components/ui/RouteErrorBoundary.jsx
import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

export default function RouteErrorBoundary() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : error?.status || 500;
  const message = isRouteErrorResponse(error)
    ? error.statusText
    : error?.message || "Something went wrong while loading this view.";

  return (
    <section className="container-page flex min-h-[65vh] items-center justify-center py-16">
      <div className="card-surface w-full max-w-md p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-rose-500">
          Error {status}
        </p>
        <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
          Unable to load page
        </h2>
        <p className="mb-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {message}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button onClick={() => window.location.reload()} className="btn-gradient">
            <RotateCcw className="h-4 w-4" />
            Try Again
          </button>
          <Link to="/" className="btn-subtle">
            <Home className="h-4 w-4" />
            Back Home
          </Link>
        </div>
      </div>
    </section>
  );
}