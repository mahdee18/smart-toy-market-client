import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Headphones,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import useTitle from "../../hooks/useTitle";
import { useAuth } from "../../Providers/AuthProvider";

const TOPICS = [
  "General Inquiry",
  "Order & Shipping",
  "Seller Partnership",
  "Bulk / School Orders",
];

const QUICK_FAQS = [
  {
    q: "How fast do you respond to support inquiries?",
    a: "Our support team replies within 2 business hours Monday through Friday, and within 12 hours on weekends.",
  },
  {
    q: "Do you offer discounts for schools and STEM clubs?",
    a: "Yes! Select 'Bulk / School Orders' in the form and share your quantity requirements for custom educator pricing.",
  },
  {
    q: "How can I become a verified toy seller?",
    a: "Create a free account and publish your first listing from Seller Studio. All listings undergo safety and quality review.",
  },
];

export default function Contact() {
  useTitle("Contact Us");
  const { user } = useAuth();

  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const handleCopy = async (key, text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`${label} copied to clipboard!`);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      toast.error("Could not copy to clipboard.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 15) {
      toast.error("Please provide at least a short description (15+ characters).");
      return;
    }

    setSubmitting(true);
    // Simulate API submission (swap with apiFetch('/contact', { method: 'POST', body: ... }) anytime)
    await new Promise((r) => setTimeout(r, 850));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Message received! Our team will get back to you shortly.");
  };

  const handleReset = () => {
    setSubject("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section className="container-page py-12 sm:py-16">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          Avg. response time: under 2 hours
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Let’s start a conversation
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
          Questions about an educational toy, bulk classroom orders, or selling on Smart Toy
          Market? Our advisors are here to help.
        </p>
      </motion.div>

      {/* Top Contact Channels */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Email Card */}
        <div className="card-surface flex flex-col justify-between p-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                <Mail className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", "info@smarttoymarket.com", "Email")}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {copiedKey === "email" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Email Support
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              For orders, partnerships &amp; general help
            </p>
          </div>
          <a
            href="mailto:info@smarttoymarket.com"
            className="mt-4 truncate text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            info@smarttoymarket.com
          </a>
        </div>

        {/* Phone Card */}
        <div className="card-surface flex flex-col justify-between p-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                <Phone className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", "+1 (555) 123-4567", "Phone number")}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {copiedKey === "phone" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Call Us Directly
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Speak with a toy advisor live
            </p>
          </div>
          <a
            href="tel:+15551234567"
            className="mt-4 text-sm font-semibold text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
          >
            +1 (555) 123-4567
          </a>
        </div>

        {/* Location Card */}
        <div className="card-surface flex flex-col justify-between p-5">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Showroom &amp; Office
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              123 Main Street, Astoria Springs, NY
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=123+Main+Street+New+York"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Get directions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Hours Card */}
        <div className="card-surface flex flex-col justify-between p-5">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Support Hours
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Mon – Fri: 9:00 AM – 6:00 PM EST
            </p>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Support team online
          </p>
        </div>
      </div>

      {/* Main Split Section */}
      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Interactive Contact Form */}
        <div className="card-surface p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-12 text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                Thanks, {name.split(" ")[0]}!
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                We received your <strong className="text-slate-700 dark:text-slate-200">{topic}</strong>{" "}
                inquiry and sent a confirmation to{" "}
                <strong className="text-slate-700 dark:text-slate-200">{email}</strong>. Expect
                a reply within 2 business hours.
              </p>
              <button type="button" onClick={handleReset} className="btn-gradient mt-7">
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Send us a message
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Choose a topic below so we route your message to the right specialist.
                </p>
              </div>

              {/* Topic Selector Pills */}
              <div>
                <span className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Topic
                </span>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
                            : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Full name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="input-modern"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Email address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input-modern"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we help?"
                  className="input-modern"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Message *
                  </label>
                  <span className="text-[11px] tabular-nums text-slate-400">
                    {message.length} / 1000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={5}
                  maxLength={1000}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your order, question, or classroom inquiry…"
                  className="input-modern resize-y"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800 sm:flex-row sm:items-center">
                <p className="flex items-center gap-1.5 text-xs text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  Your information stays private and is never shared.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gradient w-full px-6 py-3 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right: Concierge SLA & Quick FAQ */}
        <div className="space-y-6 lg:col-span-5">
          {/* Concierge Highlight */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-slate-900 p-6 text-white shadow-lg sm:p-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
              <Headphones className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold">Dedicated Parent &amp; Educator Desk</h3>
            <p className="mt-2 text-sm leading-relaxed text-indigo-100">
              Not sure which STEM kit fits your child’s age or curriculum? Tell us their age and
              interests—we’ll recommend a curated shortlist at zero cost.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-indigo-200">
              <MessageSquare className="h-4 w-4 text-amber-300" />
              Real human advisors · Zero automated bots
            </div>
          </div>

          {/* Mini FAQ Accordion */}
          <div className="card-surface p-6">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Quick Answers
            </h3>
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {QUICK_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-slate-800 transition hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? "rotate-180 text-indigo-500" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden pt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400"
                        >
                          {item.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}