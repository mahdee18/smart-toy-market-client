import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpDown,
  ImageOff,
  LayoutGrid,
  List,
  PackageOpen,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { toast } from "sonner";
import useTitle from "../../Hook/useTitle";
import { usePrefetchToy, useToys } from "../../hooks/useToys";
import { useAuth } from "../../Providers/AuthProvider";
import StarRating from "../../components/ui/StarRating";
import Card9 from "../Home/Category/Card9";

function ToyTableRow({ toy, onGuestClick, onHover }) {
  const [imgError, setImgError] = useState(false);
  const price = Number(toy?.price);
  const qty = Number(toy?.quantity ?? 0);

  return (
    <tr
      onMouseEnter={() => onHover(toy?._id)}
      className="group border-b border-slate-100 transition-colors last:border-0 hover:bg-indigo-50/40 dark:border-slate-800/80 dark:hover:bg-indigo-500/5"
    >
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
            {toy?.picture && !imgError ? (
              <img
                src={toy.picture}
                alt={toy.name}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-400">
                <ImageOff className="h-4 w-4" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <Link
              to={`/alltoys/${toy?._id}`}
              onClick={onGuestClick}
              className="line-clamp-1 font-semibold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400"
            >
              {toy?.name || "Untitled Toy"}
            </Link>
            <div className="mt-0.5">
              <StarRating value={toy?.rating} />
            </div>
          </div>
        </div>
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 text-sm text-slate-600 dark:text-slate-400">
        {toy?.seller || toy?.sellerName || "Verified Seller"}
      </td>
      <td className="whitespace-nowrap px-4 py-3.5">
        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {toy?.category || "General"}
        </span>
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 text-right font-display text-sm font-bold tabular-nums text-slate-900 dark:text-white">
        ${Number.isFinite(price) ? price.toFixed(2) : toy?.price ?? "—"}
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 text-center">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${
            qty > 0
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
              : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400"
          }`}
        >
          {qty > 0 ? `${qty} in stock` : "Out"}
        </span>
      </td>
      <td className="whitespace-nowrap px-5 py-3.5 text-right">
        <Link
          to={`/alltoys/${toy?._id}`}
          onClick={onGuestClick}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
        >
          View
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </td>
    </tr>
  );
}

export default function AllToys() {
  useTitle("All Toys — Smart Toy Market");

  const { data: queryToys, isLoading, isError, refetch, isFetching } = useToys();
  const { user } = useAuth();
  const prefetchToy = usePrefetchToy();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get("q") || "";
  const activeCategory = searchParams.get("cat") || "All";
  const sortBy = searchParams.get("sort") || "featured";
  const limitParam = parseInt(searchParams.get("limit") || "12", 10);
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 12;

  const [searchInput, setSearchInput] = useState(initialQuery);
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = new URLSearchParams(searchParams);
      if (searchInput.trim()) next.set("q", searchInput.trim());
      else next.delete("q");
      if (next.toString() !== searchParams.toString()) {
        setSearchParams(next, { replace: true });
      }
    }, 220);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const updateParam = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) next.delete(key);
    else next.set(key, String(value));
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchInput("");
    setSearchParams({}, { replace: true });
  };

  const allToys = useMemo(
    () => (Array.isArray(queryToys) ? queryToys : []),
    [queryToys]
  );

  const categories = useMemo(() => {
    const set = new Set(allToys.map((t) => t.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [allToys]);

  const filteredToys = useMemo(() => {
    const q = (searchParams.get("q") || "").toLowerCase();
    const list = allToys.filter((toy) => {
      const matchCat = activeCategory === "All" || toy.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        (toy.name || "").toLowerCase().includes(q) ||
        (toy.category || "").toLowerCase().includes(q) ||
        (toy.seller || toy.sellerName || "").toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === "price_asc") sorted.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    else if (sortBy === "price_desc") sorted.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    else if (sortBy === "rating_desc") sorted.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    else if (sortBy === "name_asc") sorted.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    return sorted;
  }, [allToys, searchParams, activeCategory, sortBy]);

  const displayedToys = filteredToys.slice(0, limit);
  const hasFilters = Boolean(searchInput.trim() || activeCategory !== "All" || sortBy !== "featured");

  const handleGuestClick = () => {
    if (!user) toast.info("Please sign in to view full product details.");
  };

  return (
    <section className="container-page py-10 sm:py-12">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Marketplace Directory
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Explore All Toys
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Showing{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {displayedToys.length}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {filteredToys.length}
            </strong>{" "}
            matching items
          </p>
        </div>

        {/* Grid / Table Switcher */}
        <div className="inline-flex self-start rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900 sm:self-auto">
          {[
            { id: "grid", label: "Grid", icon: LayoutGrid },
            { id: "table", label: "Table", icon: List },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewMode(id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                viewMode === id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="card-surface mb-8 p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search toys, categories, or sellers…"
              aria-label="Search toys"
              className="input-modern pl-10 pr-9"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by category"
              value={activeCategory}
              onChange={(e) => updateParam("cat", e.target.value, "All")}
              className="input-modern"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="relative md:col-span-2">
            <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <select
              aria-label="Sort toys"
              value={sortBy}
              onChange={(e) => updateParam("sort", e.target.value, "featured")}
              className="input-modern pl-8"
            >
              <option value="featured">Featured</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="rating_desc">Top Rated</option>
              <option value="name_asc">Name: A → Z</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Items to display"
              value={limit}
              onChange={(e) => updateParam("limit", parseInt(e.target.value, 10), 12)}
              className="input-modern"
            >
              {[12, 20, 30, 50].map((n) => (
                <option key={n} value={n}>
                  Show {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasFilters && (
          <div className="mt-3 flex items-center justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {/* Results Area */}
      {isLoading && allToys.length === 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card-surface overflow-hidden p-0">
              <div className="skeleton aspect-[4/3] w-full rounded-none" />
              <div className="space-y-3 p-5">
                <div className="skeleton h-5 w-2/3" />
                <div className="skeleton h-4 w-1/3" />
                <div className="skeleton h-9 w-full rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : isError && allToys.length === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
            <AlertCircle className="h-7 w-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Unable to reach the catalog server
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            The request timed out or your network connection was interrupted. Try reloading the
            catalog below.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="btn-gradient mt-6"
          >
            <RotateCcw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
            {isFetching ? "Retrying…" : "Retry Connection"}
          </button>
        </div>
      ) : displayedToys.length === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
            <PackageOpen className="h-7 w-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            No matching toys found
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            Try adjusting your search keywords or clearing your category filters.
          </p>
          {hasFilters && (
            <button onClick={resetFilters} className="btn-gradient mt-6">
              Clear Filters
            </button>
          )}
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedToys.map((toy) => (
            <Card9 key={toy._id} toy={toy} />
          ))}
        </div>
      ) : (
        <div className="card-surface overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                  <th className="px-5 py-3.5">Toy</th>
                  <th className="px-4 py-3.5">Seller</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5 text-right">Price</th>
                  <th className="px-4 py-3.5 text-center">Stock</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {displayedToys.map((toy) => (
                  <ToyTableRow
                    key={toy._id}
                    toy={toy}
                    onGuestClick={handleGuestClick}
                    onHover={prefetchToy}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredToys.length > displayedToys.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => updateParam("limit", limit + 12, 12)}
            className="btn-subtle px-6 py-3"
          >
            Load More ({filteredToys.length - displayedToys.length} remaining)
          </button>
        </div>
      )}
    </section>
  );
}