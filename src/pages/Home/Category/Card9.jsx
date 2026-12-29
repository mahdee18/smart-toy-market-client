import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../../../Providers/AuthProvider";
import { usePrefetchToy } from "../../../hooks/useToys";
import { getToyFallbackImage } from "../../../lib/toyImages";
import StarRating from "../../../components/ui/StarRating";

export default function Card9({ toy }) {
  const { user } = useAuth();
  const prefetchToy = usePrefetchToy();
  const [imgError, setImgError] = useState(false);

  const fallbackSrc = getToyFallbackImage(toy?.category);
  const imageSrc = !imgError && toy?.picture ? toy.picture : fallbackSrc;

  const price = Number(toy?.price);
  const formattedPrice = Number.isFinite(price) ? price.toFixed(2) : toy?.price ?? "—";
  const quantity = Number(toy?.quantity ?? 0);
  const inStock = quantity > 0;
  const detailPath = `/alltoys/${toy?._id}`;

  const handleGuestClick = () => {
    if (!user) {
      toast.info("Please sign in to view full product details.");
    }
  };

  return (
    <article
      onMouseEnter={() => prefetchToy(toy?._id)}
      className="card-surface group flex h-full flex-col overflow-hidden p-0 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:border-indigo-500/40"
    >
      {/* Perfectly Framed 4:3 Image Container */}
      <Link
        to={detailPath}
        onClick={handleGuestClick}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800/70"
      >
        <img
          src={imageSrc}
          alt={toy?.name || "Smart toy"}
          loading="lazy"
          onError={() => {
            if (!imgError) setImgError(true);
          }}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          {toy?.category && (
            <span className="truncate rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur-md dark:bg-slate-900/90 dark:text-slate-200">
              {toy.category}
            </span>
          )}
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
              inStock ? "bg-emerald-500/90 text-white" : "bg-rose-500/90 text-white"
            }`}
          >
            {inStock ? `${quantity} left` : "Sold out"}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <Link to={detailPath} onClick={handleGuestClick}>
            <h3 className="line-clamp-1 font-display text-base font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 sm:text-lg">
              {toy?.name || "Untitled Toy"}
            </h3>
          </Link>

          <div className="mt-2 flex items-center justify-between gap-2">
            <StarRating value={toy?.rating} />
            {(toy?.seller || toy?.sellerName) && (
              <span className="truncate text-xs text-slate-400 dark:text-slate-500">
                by {toy.seller || toy.sellerName}
              </span>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Price
            </p>
            <p className="font-display text-xl font-extrabold tabular-nums text-slate-900 dark:text-white">
              ${formattedPrice}
            </p>
          </div>

          <Link
            to={detailPath}
            onClick={handleGuestClick}
            className="btn-gradient px-4 py-2 text-xs sm:text-sm"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}