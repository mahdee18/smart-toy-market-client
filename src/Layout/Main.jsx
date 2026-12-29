import { Outlet, ScrollRestoration, useNavigation } from "react-router-dom";
import NavBar from "../pages/Shared/NavBar/NavBar";
import Footer from "../pages/Shared/Footer/Footer";

export default function Main() {
  const navigation = useNavigation();
  const isNavigating = navigation.state === "loading";

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Subtle Ambient Background Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/10 via-violet-500/10 to-sky-400/10 blur-3xl dark:from-indigo-500/15 dark:via-violet-500/10 dark:to-cyan-500/10" />
      </div>

      {/* Slim Top Route Transition Progress Bar */}
      <div
        aria-hidden="true"
        className={`fixed inset-x-0 top-0 z-[100] h-0.5 origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 transition-all duration-300 ${
          isNavigating ? "scale-x-90 opacity-100" : "scale-x-100 opacity-0"
        }`}
      />

      <NavBar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <ScrollRestoration />
    </div>
  );
}