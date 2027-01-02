import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Heart,
  ImageOff,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Store,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import useTitle from "../../../Hook/useTitle";
import { useToy, useToys } from "../../../hooks/useToys";
import { getToyFallbackImage } from "../../../lib/toyImages";
import StarRating from "../../../components/ui/StarRating";
import Card9 from "../../Home/Category/Card9";

export default function ProductDetails() {
  const { id } = useParams();
  const { data: toy, isLoading, isError, refetch } = useToy(id);
  const { data: allToys = [] } = useToys();

  const [imgError, setImgError] = useState(false);
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useTitle(toy?.name ? `${toy.name} — Smart Toy Market` : "Product Details");

  const price = Number(toy?.price);
  const formattedPrice = Number.isFinite(price) ? price.toFixed(2) : toy?.price ?? "—";
  const stock = Number(toy?.quantity ?? 0);
  const inStock = stock > 0;
  const sellerDisplay = toy?.seller || toy?.sellerName || "Verified Seller";
  const imageSrc = !imgError && toy?.picture ? toy.picture : getToyFallbackImage(toy?.category);

  const relatedToys = useMemo(() => {
    if (!Array.isArray(allToys) || !toy) return [];
    return allToys
      .filter((item) => item._id !== toy._id && item.category === toy.category)
      .slice(0, 3);
  }, [allToys, toy]);

  if (isLoading) {
    return (
      <section className="container-page py-12">
        <div className="card-surface p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="skeleton aspect-square w-full rounded-2xl lg:col-span-6" />
            <div className="space-y-4 lg:col-span-6">
              <div className="skeleton h-6 w-32 rounded-full" />
              <div className="skeleton h-10 w-3/4" />
              <div className="skeleton h-8 w-28" />
              <div className="skeleton h-28 w-full" />
              <div className="skeleton h-12 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (isError || !toy) {
    return (
      <section className="container-page py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          {isError ? "Could not load toy details" : "Toy not found"}
        </h1>
        <div className="mt-6 flex items-center justify-center gap-3">
          {isError && (
            <button type="button" onClick={() => refetch()} className="btn-gradient">
              <RotateCcw className="h-4 w-4" />
              Retry
            </button>
          )}
          <Link to="/alltoys" className="btn-subtle">
            <ArrowLeft className="h-4 w-4" />
            Back to All Toys
          </Link>
        </div>
      </section>
    );
  }

  const handleAddToCart = () => {
    if (!inStock) return;
    toast.success(`Added ${qty} × "${toy.name}" to your cart!`);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Product link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  const handleSave = () => {
    setSaved((prev) => {
      const next = !prev;
      toast[next ? "success" : "info"](
        next ? "Saved to your wishlist." : "Removed from wishlist."
      );
      return next;
    });
  };

  return (
    <section className="container-page py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm">
        <Link
          to="/"
          className="text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          Home
        </Link>
        <ChevronRight className="h-4 w-4 text-slate-400" />
        <Link
          to="/alltoys"
          className="text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          All Toys
        </Link>
        {toy.category && (
          <>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <Link
              to={`/alltoys?cat=${encodeURIComponent(toy.category)}`}
              className="text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              {toy.category}
            </Link>
          </>
        )}
        <ChevronRight className="h-4 w-4 text-slate-400" />
        <span className="truncate font-medium text-slate-900 dark:text-white">{toy.name}</span>
      </nav>

      <div className="card-surface overflow-hidden p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 lg:aspect-square">
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={toy.name}
                  onError={() => {
                    if (!imgError) setImgError(true);
                  }}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
                  <ImageOff className="h-10 w-10" />
                  <span className="text-sm font-medium">Image unavailable</span>
                </div>
              )}

              <div className="absolute right-4 top-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleSave}
                  aria-label="Save to wishlist"
                  className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition ${
                    saved
                      ? "border-rose-200 bg-rose-500 text-white"
                      : "border-white/40 bg-white/90 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Copy product link"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/90 text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Share2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {toy.category && (
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                    {toy.category}
                  </span>
                )}
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    inStock
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                      : "bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                  }`}
                >
                  {inStock ? `${stock} in stock` : "Currently sold out"}
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {toy.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4">
                <StarRating value={toy.rating} size="md" />
                <span className="text-xs font-medium text-slate-400">•</span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  SKU:{" "}
                  <span className="font-mono">{String(toy._id || "").slice(-6).toUpperCase()}</span>
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-2 border-y border-slate-100 py-5 dark:border-slate-800">
                <span className="font-display text-4xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                  ${formattedPrice}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  USD · Taxes calculated at checkout
                </span>
              </div>

              <div className="mt-6">
                <h2 className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  About this toy
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {toy.description ||
                    "A thoughtfully crafted smart toy designed to encourage hands-on curiosity, problem-solving, and screen-free play."}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                  <Store className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Sold by</p>
                  <p className="truncate font-semibold text-slate-900 dark:text-white">
                    {sellerDisplay}
                  </p>
                  {toy.sellerEmail && (
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {toy.sellerEmail}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="inline-flex h-12 items-center justify-between rounded-xl border border-slate-200 bg-white px-2 dark:border-slate-700 dark:bg-slate-900 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={!inStock || qty <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                    {inStock ? qty : 0}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(stock, q + 1))}
                    disabled={!inStock || qty >= stock}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!inStock}
                  className="btn-gradient h-12 flex-1 text-base"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {inStock ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/50">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                  Safety-certified materials
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/50">
                  <Truck className="h-4 w-4 shrink-0 text-indigo-500" />
                  Dispatches within 24 hours
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedToys.length > 0 && (
        <div className="mt-16">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                You May Also Like
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                More in {toy.category}
              </h2>
            </div>
            <Link
              to={`/alltoys?cat=${encodeURIComponent(toy.category)}`}
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedToys.map((item) => (
              <Card9 key={item._id} toy={item} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}