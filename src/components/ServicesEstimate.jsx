"use client";

import { useMemo, useState } from "react";
import {
  FiCheck,
  FiCloud,
  FiCode,
  FiCpu,
  FiGlobe,
  FiLayout,
  FiSearch,
  FiShoppingCart,
  FiSmartphone,
} from "react-icons/fi";

const SERVICE_OPTIONS = [
  { id: "web", label: "Web App", Icon: FiCode },
  { id: "mobile", label: "Mobile App", Icon: FiSmartphone },
  { id: "uiux", label: "UI/UX Design", Icon: FiLayout },
  { id: "ecommerce", label: "E-Commerce", Icon: FiShoppingCart },
  { id: "cloud", label: "Cloud / DevOps", Icon: FiCloud },
  { id: "seo", label: "SEO / Ads", Icon: FiSearch },
  { id: "wordpress", label: "WordPress", Icon: FiGlobe },
  { id: "custom", label: "Custom Software", Icon: FiCpu },
];

const BUDGETS = [
  { value: 0, label: "$1,000 – $3,000" },
  { value: 1, label: "$3,000 – $5,000" },
  { value: 2, label: "$5,000 – $10,000" },
  { value: 3, label: "$10,000 – $25,000" },
  { value: 4, label: "$25,000+" },
];

export default function ServicesEstimate() {
  const [selected, setSelected] = useState(["web"]);
  const [budget, setBudget] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const budgetLabel = useMemo(
    () => BUDGETS.find((b) => b.value === budget)?.label ?? BUDGETS[2].label,
    [budget]
  );

  const toggleService = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const serviceLabels = SERVICE_OPTIONS.filter((s) =>
        selected.includes(s.id)
      ).map((s) => s.label);
      const res = await fetch("/api/leads/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          details,
          budget: budgetLabel,
          services: serviceLabels,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Failed to submit");
      }
      setSent(true);
      setName("");
      setEmail("");
      setDetails("");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="estimate"
      className="section-shell bg-bg-main"
      aria-label="Project estimate form"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <span className="inline-flex rounded-full border border-primary/25 bg-bg-cyan px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
            Instant Proposal
          </span>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Request A Free Project Estimate
          </h2>
          <p className="mt-3 text-base leading-relaxed text-text-secondary sm:text-lg">
            Fill out the quick details below and our solution architects will
            send a tailored estimate within 24 hours.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="services-estimate-card mt-10 rounded-[1.75rem] border border-border bg-white p-6 shadow-[0_16px_48px_rgba(39,55,62,0.06)] sm:p-8 lg:p-10"
          data-reveal="up"
        >
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Left — services + budget */}
            <div>
              <p className="text-sm font-medium text-secondary">
                Select Required Services
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SERVICE_OPTIONS.map(({ id, label, Icon }) => {
                  const active = selected.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleService(id)}
                      className={`flex items-center gap-3 rounded-xl border px-3.5 py-3.5 text-left transition-all duration-300 ${
                        active
                          ? "border-primary bg-bg-cyan shadow-[0_8px_24px_rgba(54,178,204,0.12)]"
                          : "border-border bg-bg-main hover:border-primary/35"
                      }`}
                      aria-pressed={active}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          active
                            ? "bg-primary text-white"
                            : "bg-bg-cyan text-primary"
                        }`}
                      >
                        <Icon size={18} strokeWidth={2.1} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1 text-sm font-medium text-secondary">
                        {label}
                      </span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          active
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-white text-transparent"
                        }`}
                        aria-hidden="true"
                      >
                        <FiCheck size={12} strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-secondary">
                    Estimated Budget Range
                  </p>
                  <span className="rounded-full bg-bg-cyan px-3 py-1 text-xs font-medium text-primary">
                    {budgetLabel}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="services-estimate-range mt-4 w-full"
                  style={{ "--budget-pct": `${(budget / 4) * 100}%` }}
                  aria-label="Estimated budget range"
                />
                <div className="mt-2 flex justify-between text-[11px] text-text-secondary/80">
                  <span>$1k</span>
                  <span>$25k+</span>
                </div>
              </div>
            </div>

            {/* Right — contact details */}
            <div className="flex flex-col">
              <div className="grid gap-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-secondary">
                    Your Full Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-border bg-bg-main px-4 py-3.5 text-sm text-secondary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-primary"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-secondary">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@company.com"
                    className="w-full rounded-xl border border-border bg-bg-main px-4 py-3.5 text-sm text-secondary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-primary"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-secondary">
                    Project Details / Goals
                  </span>
                  <textarea
                    rows={6}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe your key requirements or features..."
                    className="w-full resize-y rounded-xl border border-border bg-bg-main px-4 py-3.5 text-sm text-secondary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-primary"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-scale-fill btn-scale-fill--primary mt-auto flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium tracking-wide uppercase disabled:opacity-70 lg:mt-6"
              >
                {loading ? "Sending..." : "Get Free Proposal"}
              </button>

              {sent ? (
                <p className="mt-4 text-center text-sm text-primary" role="status">
                  Thanks! We&apos;ll review your details and reply within 24 hours.
                </p>
              ) : null}
              {error ? (
                <p className="mt-4 text-center text-sm text-red-500" role="alert">
                  {error}
                </p>
              ) : null}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
