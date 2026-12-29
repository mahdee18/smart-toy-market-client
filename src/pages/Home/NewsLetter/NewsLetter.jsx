import { useState } from "react";
import { Link } from "react-router-dom";
import { MailCheck, Send } from "lucide-react";
import { toast } from "sonner";

export default function NewsLetter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    setEmail("");
    toast.success("Welcome aboard! You're subscribed to Smart Toy Market.");
  };

  return (
    <section className="container-page">
      <div className="card-surface overflow-hidden border-indigo-200/60 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-8 dark:border-indigo-500/20 dark:from-indigo-950/50 dark:via-slate-900 dark:to-violet-950/40 sm:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Get fresh STEM toy drops first
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Be the first to know about new releases, educator picks, and seasonal promotions.
              No spam—unsubscribe anytime.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                <MailCheck className="h-5 w-5 shrink-0" />
                You’re on the list! Keep an eye on your inbox for our next drop.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="input-modern flex-1 py-3"
                />
                <button type="submit" className="btn-gradient shrink-0 px-6 py-3">
                  Subscribe
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              By subscribing, you agree to receive updates from Smart Toy Market. Explore our{" "}
              <Link to="/blogs" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                Learning Blog
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}