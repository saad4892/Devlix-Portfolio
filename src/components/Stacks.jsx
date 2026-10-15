import {
  SiDotnet,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiWordpress,
} from "react-icons/si";

const STACKS = [
  { name: "WordPress", Icon: SiWordpress },
  { name: ".NET", Icon: SiDotnet },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "MongoDB", Icon: SiMongodb },
];

export default function Stacks() {
  return (
    <section id="stacks" className="section-shell bg-bg-main">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center" data-reveal="up">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            Trusted Platforms
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Technologies & Tools We Work With
          </h2>
          <div className="mx-auto mt-4 flex h-[3px] w-20 overflow-hidden rounded-full" aria-hidden="true">
            <span className="w-1/2 bg-primary" />
            <span className="w-1/2 bg-blue" />
          </div>
        </div>

        <div
          className="stacks-grid mt-12 rounded-2xl border border-border"
          data-reveal-stagger="up"
        >
          {STACKS.map(({ name, Icon }, index) => (
            <div
              key={name}
              className="stack-cell card-scale-fill group flex min-h-[140px] flex-col items-center justify-center gap-3 px-4 py-8 sm:min-h-[160px]"
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 90}ms` }}
            >
              <span className="relative z-10 text-primary transition-colors duration-300 group-hover:text-white">
                <Icon size={42} aria-hidden="true" />
              </span>
              <p className="relative z-10 text-xs font-medium tracking-[0.14em] text-text-secondary uppercase transition-colors duration-300 group-hover:text-white">
                {name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
