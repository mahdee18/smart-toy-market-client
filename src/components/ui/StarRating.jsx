import { Star } from "lucide-react";

export default function StarRating({ value = 0, showValue = true, size = "sm" }) {
  const rating = Math.max(0, Math.min(5, Number(value) || 0));
  const iconClass = size === "md" ? "h-4.5 w-4.5" : "h-3.5 w-3.5";

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const fillPercent = Math.max(0, Math.min(1, rating - i)) * 100;
          return (
            <span key={i} className={`relative inline-block ${iconClass}`}>
              <Star
                className={`${iconClass} text-slate-300 dark:text-slate-700`}
                strokeWidth={2}
              />
              {fillPercent > 0 && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fillPercent}%` }}
                >
                  <Star
                    className={`${iconClass} fill-amber-400 text-amber-400`}
                    strokeWidth={2}
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className="ml-0.5 text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-400">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}