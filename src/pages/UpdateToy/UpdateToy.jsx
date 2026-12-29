import { useEffect, useState } from "react";
import { Link, useLoaderData, useNavigate, useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, ImageOff, Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import useTitle from "../../hooks/useTitle";
import { apiFetch } from "../../lib/apiClient";
import { useInvalidateToys, useToyForEdit } from "../../hooks/useToys";
import StarRating from "../../components/ui/StarRating";

export default function UpdateToy() {
  useTitle("Update Toy — Seller Studio");
  const { id } = useParams();
  const navigate = useNavigate();
  const loaderToy = useLoaderData();
  const { data: queryToy } = useToyForEdit(id);
  const invalidateToys = useInvalidateToys();

  const source = queryToy ?? loaderToy ?? {};

  const [form, setForm] = useState({
    name: source.name || "",
    price: source.price ?? "",
    quantity: source.quantity ?? "",
    rating: source.rating ?? "",
    description: source.description || "",
  });

  useEffect(() => {
    if (source?._id) {
      setForm({
        name: source.name || "",
        price: source.price ?? "",
        quantity: source.quantity ?? "",
        rating: source.rating ?? "",
        description: source.description || "",
      });
    }
  }, [source?._id, source?.name, source?.price, source?.quantity, source?.rating, source?.description]);

  const updateMutation = useMutation({
    mutationFn: (payload) => apiFetch(`/update/${id}`, { method: "PUT", body: payload }),
    onSuccess: (data) => {
      if (data?.acknowledged || data?.modifiedCount > 0) {
        invalidateToys();
        toast.success("Toy updated successfully!");
        navigate("/myToys");
      } else {
        toast.info("No changes were saved.");
      }
    },
    onError: (err) => toast.error(err?.message || "Failed to update toy."),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const price = Number(form.price);
    const quantity = Number(form.quantity);
    const rating = Number(form.rating);

    if (!form.name.trim()) {
      toast.error("Toy name cannot be empty.");
      return;
    }
    if (!Number.isFinite(price) || price <= 0) {
      toast.error("Please enter a valid price greater than 0.");
      return;
    }
    if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
      toast.error("Rating must be between 0 and 5.");
      return;
    }
    if (!Number.isInteger(quantity) || quantity < 0) {
      toast.error("Quantity must be a whole number.");
      return;
    }

    updateMutation.mutate({
      name: form.name.trim(),
      price,
      quantity,
      rating,
      description: form.description.trim(),
    });
  };

  const onChange = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <section className="container-page py-10 sm:py-12">
      <Link
        to="/myToys"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Listings
      </Link>

      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Edit Listing
        </span>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Update Toy Details
        </h1>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="card-surface space-y-6 p-6 sm:p-8 lg:col-span-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="upd-name" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Toy Name *
              </label>
              <input
                id="upd-name"
                type="text"
                required
                value={form.name}
                onChange={onChange("name")}
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="upd-qty" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Available Quantity *
              </label>
              <input
                id="upd-qty"
                type="number"
                min="0"
                step="1"
                required
                value={form.quantity}
                onChange={onChange("quantity")}
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="upd-price" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Price (USD) *
              </label>
              <input
                id="upd-price"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={form.price}
                onChange={onChange("price")}
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="upd-rating" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Rating (0 – 5) *
              </label>
              <input
                id="upd-rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                required
                value={form.rating}
                onChange={onChange("rating")}
                className="input-modern"
              />
            </div>
          </div>

          <div>
            <label htmlFor="upd-desc" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Description
            </label>
            <textarea
              id="upd-desc"
              rows={4}
              value={form.description}
              onChange={onChange("description")}
              className="input-modern resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <Link to="/myToys" className="btn-subtle">
              Cancel
            </Link>
            <button type="submit" disabled={updateMutation.isPending} className="btn-gradient px-6 py-3">
              {updateMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>

        {/* Live Snapshot Card */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="card-surface overflow-hidden p-0">
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              {source.picture ? (
                <img src={source.picture} alt={form.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-slate-400">
                  <ImageOff className="h-8 w-8" />
                </div>
              )}
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {source.category || "Listing"}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                {form.name || "Untitled Toy"}
              </h3>
              <div className="mt-2 flex items-center justify-between">
                <StarRating value={form.rating} />
                <span className="text-xs font-medium text-slate-500">
                  {form.quantity || 0} in stock
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                ${form.price ? Number(form.price).toFixed(2) : "0.00"}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}