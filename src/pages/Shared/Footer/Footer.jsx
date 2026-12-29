import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

const LOGO_URL =
  "https://cdn11.bigcommerce.com/s-sl6fnsa/product_images/uploaded_images/stm-logo.png";

function XIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

const MARKETPLACE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/alltoys", label: "Explore All Toys" },
  { to: "/blogs", label: "Learning Blog" },
  { to: "/addAtoy", label: "Sell a Toy" },
];

const ACCOUNT_LINKS = [
  { to: "/myToys", label: "My Listings" },
  { to: "/login", label: "Sign In" },
  { to: "/register", label: "Create Account" },
];

const SOCIAL_LINKS = [
  { href: "https://x.com", label: "X (Twitter)", icon: XIcon },
  { href: "https://github.com", label: "GitHub", icon: GitHubIcon },
  { href: "https://linkedin.com", label: "LinkedIn", icon: LinkedInIcon },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thanks for subscribing to Smart Toy Market updates!");
    setEmail("");
  };

  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-950">
      <div className="container-page py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="mb-4 inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 p-1 ring-1 ring-slate-200 dark:bg-indigo-500/10 dark:ring-slate-800">
                <img src={LOGO_URL} alt="Smart Toy Market" className="h-full w-full object-contain" />
              </div>
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Smart<span className="text-indigo-600 dark:text-indigo-400">Toy</span> Market
              </span>
            </Link>

            <p className="mb-5 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              A curated full-stack marketplace connecting curious minds with STEM kits,
              educational games, and timeless collectible toys.
            </p>

            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-indigo-500" />
                123 Main Street, Astoria Springs, NY, USA
              </p>
              <a
                href="tel:+15551234567"
                className="flex items-center gap-2.5 transition hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <Phone className="h-4 w-4 shrink-0 text-indigo-500" />
                +1 (555) 123-4567
              </a>
              <a
                href="mailto:info@smarttoymarket.com"
                className="flex items-center gap-2.5 transition hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-indigo-500" />
                info@smarttoymarket.com
              </a>
            </div>
          </div>

          {/* Marketplace Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
              Marketplace
            </h3>
            <ul className="space-y-2.5 text-sm">
              {MARKETPLACE_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
              Seller Hub
            </h3>
            <ul className="space-y-2.5 text-sm">
              {ACCOUNT_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
              Stay in the loop
            </h3>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
              Get curated STEM releases, learning guides, and exclusive drops delivered monthly.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-modern flex-1"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="btn-gradient shrink-0 px-4"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-8 dark:border-slate-800/80 sm:flex-row">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {currentYear} Smart Toy Market. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}