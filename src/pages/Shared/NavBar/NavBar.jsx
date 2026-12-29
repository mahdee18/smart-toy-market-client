import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Package,
  PlusCircle,
  Sun,
  User,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../../../Providers/AuthProvider";
import { useTheme } from "../../../context/ThemeContext";

const LOGO_URL =
  "https://cdn11.bigcommerce.com/s-sl6fnsa/product_images/uploaded_images/stm-logo.png";

const PUBLIC_LINKS = [
  { to: "/", label: "Home" },
  { to: "/alltoys", label: "All Toys" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact" },
];

const SELLER_LINKS = [
  { to: "/myToys", label: "My Toys", icon: Package },
  { to: "/addAtoy", label: "Add a Toy", icon: PlusCircle },
];

export default function NavBar() {
  const { user, logOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const dropdownRef = useRef(null);

  // Elevate header slightly after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  // Reset avatar fallback if user changes
  useEffect(() => {
    setAvatarError(false);
  }, [user?.photoURL]);

  // Close account dropdown on outside click or Escape
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleLogOut = async () => {
    try {
      await logOut();
      toast.success("Signed out successfully.");
      navigate("/");
    } catch (error) {
      toast.error(error?.message || "Could not sign out. Please try again.");
    }
  };

  const allDesktopLinks = user
    ? [...PUBLIC_LINKS, ...SELLER_LINKS.map(({ to, label }) => ({ to, label }))]
    : PUBLIC_LINKS;

  const isActivePath = (to) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.toLowerCase().startsWith(to.toLowerCase());
  };

  const initials = (user?.displayName || user?.email || "U")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/80"
          : "border-b border-transparent bg-white/60 backdrop-blur-md dark:bg-slate-950/60"
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label="Smart Toy Market Home"
        >
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 p-1 ring-1 ring-slate-200/80 transition group-hover:scale-105 dark:from-indigo-500/10 dark:to-violet-500/10 dark:ring-slate-700/80">
            <img
              src={LOGO_URL}
              alt="Smart Toy Market"
              className="h-full w-full object-contain"
              loading="eager"
            />
          </div>
          <div className="hidden leading-tight sm:block">
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              Smart<span className="text-indigo-600 dark:text-indigo-400">Toy</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              Market
            </span>
          </div>
        </Link>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-slate-100/70 p-1 dark:border-slate-800 dark:bg-slate-900/70 lg:flex"
        >
          {allDesktopLinks.map(({ to, label }) => {
            const active = isActivePath(to);
            return (
              <NavLink
                key={to}
                to={to}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-white shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-800 dark:ring-slate-700"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-amber-400"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? "moon" : "sun"}
                initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.16 }}
              >
                {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* Auth Controls */}
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white p-1 pr-2.5 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                {user.photoURL && !avatarError ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "User avatar"}
                    onError={() => setAvatarError(true)}
                    referrerPolicy="no-referrer"
                    className="h-8 w-8 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                  />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
                    {initials}
                  </span>
                )}
                <span className="hidden max-w-[110px] truncate text-sm font-medium text-slate-700 dark:text-slate-200 sm:block">
                  {user.displayName || "Account"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40"
                  >
                    <div className="mb-1 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {user.displayName || "Marketplace Seller"}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {user.email}
                      </p>
                    </div>

                    {SELLER_LINKS.map(({ to, label, icon: Icon }) => (
                      <Link
                        key={to}
                        to={to}
                        role="menuitem"
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Icon className="h-4 w-4 text-indigo-500" />
                        {label}
                      </Link>
                    ))}

                    <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogOut}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/login" className="btn-subtle py-2">
                Sign in
              </Link>
              <Link to="/register" className="btn-gradient py-2">
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 lg:hidden"
          >
            <nav className="container-page space-y-1 py-4" aria-label="Mobile">
              {allDesktopLinks.map(({ to, label }) => {
                const active = isActivePath(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}

              {!user && (
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <Link to="/login" className="btn-subtle">
                    <User className="h-4 w-4" />
                    Sign in
                  </Link>
                  <Link to="/register" className="btn-gradient">
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}