import { Link } from "react-router-dom";
import { ArrowUpRight, Headset, Mail, UserPlus } from "lucide-react";

const ACTIONS = [
  {
    to: "/alltoys",
    icon: Mail,
    title: "Explore Pricing",
    desc: "Compare curated listings and find the ideal toy for your budget.",
  },
  {
    to: "/blogs",
    icon: Headset,
    title: "Read Learning Guides",
    desc: "Not sure what fits best? Explore tips from our toy advisors.",
  },
  {
    to: "/register",
    icon: UserPlus,
    title: "Become a Seller",
    desc: "Sign up free and list your first smart toys in just minutes.",
  },
];

export default function CallToAction() {
  return (
    <section className="container-page">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {ACTIONS.map(({ to, icon: Icon, title, desc }) => (
          <Link
            key={title}
            to={to}
            className="group relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-600 to-violet-700 p-7 text-white shadow-lg shadow-indigo-500/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/25"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Icon className="h-6 w-6" />
              </div>
              <ArrowUpRight className="h-5 w-5 text-indigo-200 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </div>
            <h3 className="font-display text-xl font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-indigo-100">{desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}