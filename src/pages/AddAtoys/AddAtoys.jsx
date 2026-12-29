import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, ImageOff, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import useTitle from "../../hooks/useTitle";
import { useAuth } from "../../Providers/AuthProvider";
import { apiFetch } from "../../lib/apiClient";
import { useInvalidateToys } from "../../hooks/useToys";
import StarRating from "../../components/ui/StarRating";

const SUGGESTED_CATEGORIES = [
  "Engineering Toys",
  "Language Toys",
  "Math Toys",
  "Robotics Kits",
  "Science Toys",
  "Building Blocks",
];

export default function AddAtoys() {
  useTitle("Add a Toy — Seller Studio");
  const { user } = useAuth();
  const navigate = useNavigate();
  const invalidateToys = useInvalidateToys();

  const [form, setForm] = useState({
    name: "",
    picture: "",
    seller: user?.displayName || "",
    email: user?.email || "",
    category: "",
    price: "",
    rating: "4.8",
    quantity: "",
    description: "",
  });
  const [previewError, setPreviewError] = useState(false);

  const updateField = (key) => (e) => {
    if (key === "picture") setPreviewError(false);
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const addMutation = useMutation({
    mutationFn: (payload) => apiFetch("/alltoys", { method: "POST", body: payload }),
    onSuccess: (data) => {
      if (data?.acknowledged || data?.insertedId) {
        invalidateToys();
        toast.success("Your toy is now live on the marketplace!");
        navigate("/myToys");
      } else {
        toast.error("Unexpected response while adding toy.");
      }
    },
    onError: (err) => toast.error(err?.message || "Failed to add toy."),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const price = Number(form.price);
    const rating = Number(form.rating);
    const quantity = Number(form.quantity);

    if (!form.name.trim() || !form.picture.trim() || !form.category.trim()) {
      toast.error("Please fill in the toy name, image URL, and category.");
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
      toast.error("Quantity must be a whole number (0 or higher).");
      return;
    }

    addMutation.mutate({
      name: form.name.trim(),
      picture: form.picture.trim(),
      seller: form.seller.trim() || user?.displayName || "Verified Seller",
      email: form.email.trim() || user?.email || "",
      category: form.category.trim(),
      price,
      rating,
      quantity,
      description: form.description.trim(),
    });
  };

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
          Seller Studio
        </span>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Publish a New Toy
        </h1>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          Fill in the product details on the left and preview how your card looks live.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Form Column */}
        <form onSubmit={handleSubmit} className="card-surface space-y-6 p-6 sm:p-8 lg:col-span-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="toy-name" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Toy Name *
              </label>
              <input
                id="toy-name"
                type="text"
                required
                value={form.name}
                onChange={updateField("name")}
                placeholder="e.g. Solar Robotics Starter Kit"
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="toy-picture" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Picture URL *
              </label>
              <input
                id="toy-picture"
                type="url"
                required
                value={form.picture}
                onChange={updateField("picture")}
                placeholder="https://example.com/toy.jpg"
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="toy-seller" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Seller Name
              </label>
              <input
                id="toy-seller"
                type="text"
                value={form.seller}
                onChange={updateField("seller")}
                placeholder="Your store or name"
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="toy-email" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Seller Email
              </label>
              <input
                id="toy-email"
                type="email"
                value={form.email}
                onChange={updateField("email")}
                placeholder="seller@example.com"
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="toy-category" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Sub-Category *
              </label>
              <input
                id="toy-category"
                list="category-suggestions"
                required
                value={form.category}
                onChange={updateField("category")}
                placeholder="Select or type category"
                className="input-modern"
              />
              <datalist id="category-suggestions">
                {SUGGESTED_CATEGORIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="toy-price" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Price (USD) *
              </label>
              <input
                id="toy-price"
                type="number"
                step="0.01"
                min="0.01"
                required
                value={form.price}
                onChange={updateField("price")}
                placeholder="29.99"
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="toy-rating" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Rating (0 – 5) *
              </label>
              <input
                id="toy-rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                required
                value={form.rating}
                onChange={updateField("rating")}
                placeholder="4.8"
                className="input-modern"
              />
            </div>

            <div>
              <label htmlFor="toy-qty" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Available Quantity *
              </label>
              <input
                id="toy-qty"
                type="number"
                step="1"
                min="0"
                required
                value={form.quantity}
                onChange={updateField("quantity")}
                placeholder="15"
                className="input-modern"
              />
            </div>
          </div>

          <div>
            <label htmlFor="toy-desc" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Product Description
            </label>
            <textarea
              id="toy-desc"
              rows={4}
              value={form.description}
              onChange={updateField("description")}
              placeholder="Highlight age range, materials, educational benefits, and what's included in the box…"
              className="input-modern resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <Link to="/myToys" className="btn-subtle">
              Cancel
            </Link>
            <button
              type="submit"
              disabled={addMutation.isPending}
              className="btn-gradient px-6 py-3"
            >
              {addMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Publishing…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Publish Toy
                </>
              )}
            </button>
          </div>
        </form>

        {/* Live Card Preview */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">
            Live Marketplace Preview
          </p>
          <div className="card-surface overflow-hidden p-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              {form.picture && !previewError ? (
                <img
                  src={form.picture}
                  alt="Toy preview"
                  onError={() => setPreviewError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
                  <ImageOff className="h-8 w-8" />
                  <span className="text-xs font-medium">Paste a valid image URL</span>
                </div>
              )}
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900/85 dark:text-slate-200">
                  {form.category || "Category"}
                </span>
                <span className="rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {form.quantity ? `${form.quantity} left` : "Stock"}
                </span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="line-clamp-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                {form.name || "Your Toy Title"}
              </h3>
              <div className="mt-2 flex items-center justify-between">
                <StarRating value={form.rating} />
                <span className="truncate text-xs text-slate-400">
                  by {form.seller || "Seller"}
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <p className="font-display text-xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                  ${form.price ? Number(form.price).toFixed(2) : "0.00"}
                </p>
                <span className="btn-gradient pointer-events-none px-4 py-2 text-xs">
                  Details
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}