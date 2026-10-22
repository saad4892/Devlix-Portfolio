import { FiClock, FiHeadphones, FiShield, FiZap } from "react-icons/fi";

const POINTS = [
  {
    title: "On-Time Delivery",
    text: "Clear timelines and milestones so your launch stays on schedule.",
    Icon: FiClock,
    tone: "bg-primary/15 text-primary",
  },
  {
    title: "Secure & Reliable",
    text: "Clean architecture, best practices, and production-ready quality.",
    Icon: FiShield,
    tone: "bg-mint/20 text-mint",
  },
  {
    title: "Fast Performance",
    text: "Optimized builds that load quickly and convert better.",
    Icon: FiZap,
    tone: "bg-blue/15 text-blue",
  },
  {
    title: "Dedicated Support",
    text: "Real humans when you need help — before and after launch.",
    Icon: FiHeadphones,
    tone: "bg-amber/20 text-amber",
  },
];

const ICON_MAP = {
  clock: FiClock,
  shield: FiShield,
  zap: FiZap,
  headphones: FiHeadphones,
};

export default function TrustPoints({ content }) {
  const items = content?.items?.length
    ? content.items.map((item) => ({
        ...item,
        Icon: ICON_MAP[item.icon] || FiClock,
        tone:
          item.icon === "shield"
            ? "bg-mint/20 text-mint"
            : item.icon === "zap"
              ? "bg-blue/15 text-blue"
              : item.icon === "headphones"
                ? "bg-amber/20 text-amber"
                : "bg-primary/15 text-primary",
      }))
    : POINTS;

  return (
    <section id="trust" className="section-shell bg-bg-main" aria-label="Why clients trust Devlix">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            {content?.eyebrow || "Why Trust Us"}
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            {content?.title || "Built on Results You Can Rely On"}
          </h2>
        </div>

        <div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          data-reveal-stagger="up"
        >
          {items.map(({ title, text, Icon, tone }, index) => (
            <article
              key={title}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 90}ms` }}
              className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-bg-main p-6 sm:p-7"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full ${tone}`}
              >
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-medium tracking-tight text-secondary">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
