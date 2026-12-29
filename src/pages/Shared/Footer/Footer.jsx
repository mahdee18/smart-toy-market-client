import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Github, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { toast } from "sonner";

const LOGO_URL =
  "https://cdn11.bigcommerce.com/s-sl6fnsa/product_images/uploaded_images/stm-logo.png";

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
  { href: "https://twitter.com", label: "Twitter", icon: Twitter },
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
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