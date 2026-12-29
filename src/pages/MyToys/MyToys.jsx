import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Boxes,
  DollarSign,
  ExternalLink,
  ImageOff,
  Package,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import useTitle from "../../hooks/useTitle";
import { useAuth } from "../../Providers/AuthProvider";
import { apiFetch } from "../../lib/apiClient";
import { toyKeys } from "../../hooks/useToys";
import StarRating from "../../components/ui/StarRating";

export default function MyToys() {
  useTitle("My Listings — Seller Studio");
  const { user } = useAuth();
  const qc = useQueryClient();

  const [searchTerm, setSearchTerm] = useState("");
  const [limit, setLimit] = useState(20);
  const [pendingDelete, setPendingDelete] = useState(null);

  const { data: myToysRaw, isLoading, isError } = useQuery({
    queryKey: toyKeys.mine(user?.email),
    queryFn: ({ signal }) =>
      apiFetch(`/mytoys?email=${encodeURIComponent(user.email)}`, { signal }),
    enabled: Boolean(user?.email),
  });

  const allToys = useMemo(
    () => (Array.isArray(myToysRaw) ? myToysRaw : []),
    [myToysRaw]
  );

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/myToys/${id}`, { method: "DELETE" }),
    onSuccess: (data, deletedId) => {
      if (data?.deletedCount > 0 || data?.acknowledged) {
        qc.setQueryData(toyKeys.mine(user?.email), (old = []) =>
          Array.isArray(old) ? old.filter((t) => t._id !== deletedId) : []
        );
        qc.invalidateQueries({ queryKey: toyKeys.all });
        toast.success("Listing deleted successfully.");
      } else {
        toast.error("Could not delete this listing.");
      }
      setPendingDelete(null);
    },
    onError: (err) => {
      toast.error(err?.message || "Failed to delete listing.");
      setPendingDelete(null);
    },
  });

  const filteredToys = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return allToys;
    return allToys.filter(
      (toy) =>
        (toy.name || "").toLowerCase().includes(q) ||
        (toy.category || "").toLowerCase().includes(q)
    );
  }, [allToys, searchTerm]);

  const displayedToys = filteredToys.slice(0, limit);

  // Executive Seller KPIs
  const stats = useMemo(() => {
    const totalListings = allToys.length;
    const totalUnits = allToys.reduce((acc, t) => acc + (Number(t.quantity) || 0), 0);
    const inventoryValue = allToys.reduce(
      (acc, t) => acc + (Number(t.price) || 0) * (Number(t.quantity) || 0),
      0
    );
    const avgRating = totalListings
      ? allToys.reduce((acc, t) => acc + (Number(t.rating) || 0), 0) / totalListings
      : 0;
    return { totalListings, totalUnits, inventoryValue, avgRating };
  }, [allToys]);

  return (
    <section className="container-page py-10 sm:py-12">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Seller Studio
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            My Listings
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Manage pricing, stock levels, and details for toys published under{" "}
            <span className="font-medium text-slate-700 dark:text-slate-300">{user?.email}</span>
          </p>
        </div>

        <Link to="/addAtoy" className="btn-gradient self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Add New Toy
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Active Listings",
            value: stats.totalListings,
            icon: Package,
            tint: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
          },
          {
            label: "Total Stock Units",
            value: stats.totalUnits,
            icon: Boxes,
            tint: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
          },
          {
            label: "Inventory Value",
            value: `$${stats.inventoryValue.toLocaleString(undefined, {
              maximumFractionDigits: 0,
            })}`,
            icon: DollarSign,
            tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
          },
          {
            label: "Average Rating",
            value: stats.avgRating ? stats.avgRating.toFixed(1) : "—",
            icon: Star,
            tint: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
          },
        ].map(({ label, value, icon: Icon, tint }) => (
          <div key={label} className="card-surface flex items-center gap-4 p-5">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tint}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <p className="font-display text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="card-surface mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search your toys…"
            className="input-modern pl-10 pr-9"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="mytoys-limit" className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Show
          </label>
          <select
            id="mytoys-limit"
            value={limit}
            onChange={(e) => setLimit(parseInt(e.target.value, 10))}
            className="input-modern w-24 py-2"
          >
            {[5, 10, 20, 30, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Data Table */}
      {isLoading ? (
        <div className="card-surface space-y-3 p-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton h-14 w-full rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="card-surface p-12 text-center">
          <p className="font-semibold text-rose-600 dark:text-rose-400">
            Failed to load your listings. Please refresh and try again.
          </p>
        </div>
      ) : displayedToys.length === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
            <Package className="h-7 w-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {searchTerm ? "No matching listings" : "You haven’t listed any toys yet"}
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            {searchTerm
              ? "Try a different keyword or clear your search filter."
              : "Publish your first smart toy to start reaching parents and educators."}
          </p>
          {!searchTerm && (
            <Link to="/addAtoy" className="btn-gradient mt-6">
              <Plus className="h-4 w-4" />
              Add Your First Toy
            </Link>
          )}
        </div>
      ) : (
        <div className="card-surface overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                  <th className="px-5 py-3.5">Product</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5 text-right">Price</th>
                  <th className="px-4 py-3.5 text-center">Stock</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedToys.map((toy) => {
                  const price = Number(toy.price);
                  const qty = Number(toy.quantity ?? 0);
                  return (
                    <tr
                      key={toy._id}
                      className="border-b border-slate-100 transition-colors last:border-0 hover:bg-indigo-50/40 dark:border-slate-800/80 dark:hover:bg-indigo-500/5"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3.5">
                          <div className="h-12 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
                            {toy.picture ? (
                              <img
                                src={toy.picture}
                                alt={toy.name}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-slate-400">
                                <ImageOff className="h-4 w-4" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="line-clamp-1 font-semibold text-slate-900 dark:text-white">
                              {toy.name}
                            </p>
                            <div className="mt-0.5">
                              <StarRating value={toy.rating} />
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {toy.category || "General"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right font-display text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                        ${Number.isFinite(price) ? price.toFixed(2) : toy.price ?? "—"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-center">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${
                            qty > 0
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                              : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400"
                          }`}
                        >
                          {qty}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/alltoys/${toy._id}`}
                            title="View public page"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <Link
                            to={`/update/${toy._id}`}
                            title="Edit listing"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-500/20"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setPendingDelete(toy)}
                            title="Delete listing"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      <AnimatePresence>
        {pendingDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !deleteMutation.isPending && setPendingDelete(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="card-surface w-full max-w-md p-6 text-center shadow-2xl"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Delete this listing?
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                You’re about to permanently remove{" "}
                <strong className="text-slate-800 dark:text-slate-200">
                  {pendingDelete.name}
                </strong>
                . This action cannot be undone.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={deleteMutation.isPending}
                  onClick={() => setPendingDelete(null)}
                  className="btn-subtle flex-1"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleteMutation.isPending}
                  onClick={() => deleteMutation.mutate(pendingDelete._id)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:opacity-60"
                >
                  {deleteMutation.isPending ? "Deleting…" : "Yes, Delete"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}