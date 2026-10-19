import { FiShield, FiZap } from "react-icons/fi";

const FEATURES = [
  {
    title: "Ultra-Fast Load Performance",
    text: "Optimized delivery pipelines that keep interfaces snappy and conversion-ready.",
    Icon: FiZap,
  },
  {
    title: "Enterprise Security Standards",
    text: "Hardened architecture, secure APIs, and best practices built into every release.",
    Icon: FiShield,
  },
];

export default function ServicesExcellence() {
  return (
    <section className="section-shell bg-bg-main" aria-label="Engineering excellence">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="left">
          <span className="inline-flex rounded-full border border-primary/25 bg-bg-cyan px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
            Engineered for Excellence
          </span>

          <h2 className="mt-5 text-3xl font-medium tracking-tight text-secondary sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
            Software Design That Drives Measurable ROI
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            We build digital ecosystems that don&apos;t just look premium — they
            perform. From architecture to launch, every layer is engineered for
            speed, security, and scalable growth.
          </p>

          <ul className="mt-8 space-y-5">
            {FEATURES.map(({ title, text, Icon }) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-cyan text-primary">
                  <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[15px] font-medium tracking-tight text-secondary">
                    {title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="services-excellence-preview" data-reveal="right">
          <div className="services-excellence-window overflow-hidden rounded-2xl border border-white/10 bg-secondary shadow-[0_24px_60px_rgba(39,55,62,0.28)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
              <span className="ml-3 truncate font-mono text-[11px] text-white/45">
                dashboard-preview.v2.js
              </span>
            </div>

            <div className="px-4 py-4 sm:px-5 sm:py-5">
              <pre className="overflow-x-auto rounded-xl bg-[#1a262c] p-4 font-mono text-[12px] leading-relaxed sm:text-[13px]">
                <code>
                  <span className="text-primary">{`// High Performance Architecture`}</span>
                  {"\n"}
                  <span className="text-[#9b8afb]">const</span>
                  <span className="text-white"> growthMetrics = </span>
                  <span className="text-[#9b8afb]">await</span>
                  <span className="text-white"> engine.</span>
                  <span className="text-mint">optimize</span>
                  <span className="text-white">({`{`}</span>
                  {"\n"}
                  <span className="text-white">  </span>
                  <span className="text-primary">speed</span>
                  <span className="text-white">: </span>
                  <span className="text-amber">&quot;instant&quot;</span>
                  <span className="text-white">,</span>
                  {"\n"}
                  <span className="text-white">  </span>
                  <span className="text-primary">security</span>
                  <span className="text-white">: </span>
                  <span className="text-amber">&quot;enterprise&quot;</span>
                  <span className="text-white">,</span>
                  {"\n"}
                  <span className="text-white">  </span>
                  <span className="text-primary">uptime</span>
                  <span className="text-white">: </span>
                  <span className="text-mint">99.99</span>
                  {"\n"}
                  <span className="text-white">{`});`}</span>
                </code>
              </pre>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3.5">
                  <p className="text-2xl font-medium tracking-tight text-primary">
                    +240%
                  </p>
                  <p className="mt-1 text-xs text-white/55">Average Growth</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3.5">
                  <p className="text-2xl font-medium tracking-tight text-primary">
                    &lt; 0.4s
                  </p>
                  <p className="mt-1 text-xs text-white/55">Server Latency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
