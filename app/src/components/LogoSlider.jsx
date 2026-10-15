const LOGOS = [
  { name: "Slack", mark: SlackMark },
  { name: "Google", mark: GoogleMark },
  { name: "Airbnb", mark: AirbnbMark },
  { name: "HubSpot", mark: HubSpotMark },
  { name: "Microsoft", mark: MicrosoftMark },
];

export default function LogoSlider() {
  const track = [...LOGOS, ...LOGOS];

  return (
    <section
      className="section-shell border-b border-border bg-bg-main"
      aria-label="Trusted partners"
    >
      <div
        className="logo-marquee relative mx-auto max-w-7xl overflow-hidden"
        data-reveal="fade"
      >
        <div className="logo-marquee-track flex w-max items-center gap-8 sm:gap-10">
          {track.map((logo, index) => {
            const Mark = logo.mark;
            return (
              <div
                key={`${logo.name}-${index}`}
                className="flex h-12 shrink-0 scale-125 items-center opacity-80 grayscale transition-[filter,opacity] hover:opacity-100 hover:grayscale-0 sm:h-14 sm:scale-[1.35]"
                title={logo.name}
              >
                <Mark />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SlackMark() {
  return (
    <svg width="110" height="28" viewBox="0 0 110 28" fill="none" aria-hidden="true">
      <path d="M11.2 17.4a2.2 2.2 0 1 1-2.2-2.2h2.2v2.2Zm1.1 0a2.2 2.2 0 1 1 4.4 0v5.5a2.2 2.2 0 1 1-4.4 0v-5.5Z" fill="#E01E5A" />
      <path d="M10.1 11.2a2.2 2.2 0 1 1 2.2-2.2v2.2H10.1Zm0 1.1a2.2 2.2 0 1 1 0 4.4H4.6a2.2 2.2 0 1 1 0-4.4h5.5Z" fill="#36C5F0" />
      <path d="M16.3 10.1a2.2 2.2 0 1 1 2.2 2.2h-2.2V10.1Zm-1.1 0a2.2 2.2 0 1 1-4.4 0V4.6a2.2 2.2 0 1 1 4.4 0v5.5Z" fill="#2EB67D" />
      <path d="M17.4 16.3a2.2 2.2 0 1 1-2.2 2.2v-2.2h2.2Zm0-1.1a2.2 2.2 0 1 1 0-4.4h5.5a2.2 2.2 0 1 1 0 4.4h-5.5Z" fill="#ECB22E" />
      <text x="32" y="19" fill="#1D1C1D" fontSize="14" fontFamily="var(--font-sans-flex), sans-serif" fontWeight="600">
        slack
      </text>
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg width="100" height="28" viewBox="0 0 100 28" fill="none" aria-hidden="true">
      <text x="0" y="20" fontSize="18" fontFamily="var(--font-sans-flex), sans-serif" fontWeight="500">
        <tspan fill="#4285F4">G</tspan>
        <tspan fill="#EA4335">o</tspan>
        <tspan fill="#FBBC05">o</tspan>
        <tspan fill="#4285F4">g</tspan>
        <tspan fill="#34A853">l</tspan>
        <tspan fill="#EA4335">e</tspan>
      </text>
    </svg>
  );
}

function AirbnbMark() {
  return (
    <svg width="108" height="28" viewBox="0 0 108 28" fill="none" aria-hidden="true">
      <path
        d="M14 22.5c-1.4 1.8-2.9 2.7-4.7 2.7-2.4 0-3.7-1.7-3.7-4.1 0-3.4 2.6-7.6 5.1-11.1.7-1 1.5-1.9 2.1-2.6.7.8 1.5 1.7 2.2 2.7 2.5 3.5 5.1 7.7 5.1 11.1 0 2.4-1.3 4.1-3.7 4.1-1.8 0-3.3-.9-4.7-2.8h.3Zm0-3.2c1 1.4 1.9 2.1 2.9 2.1.9 0 1.4-.6 1.4-1.6 0-2-1.5-5-4.3-8.7-2.8 3.7-4.3 6.7-4.3 8.7 0 1 .5 1.6 1.4 1.6 1 0 1.9-.7 2.9-2.1Z"
        fill="#FF5A5F"
      />
      <text x="24" y="19" fill="#484848" fontSize="14" fontFamily="var(--font-sans-flex), sans-serif" fontWeight="600">
        airbnb
      </text>
    </svg>
  );
}

function HubSpotMark() {
  return (
    <svg width="118" height="28" viewBox="0 0 118 28" fill="none" aria-hidden="true">
      <circle cx="9" cy="14" r="4.5" fill="#FF7A59" />
      <circle cx="18.5" cy="9" r="2.2" fill="#FF7A59" />
      <path d="M13.2 12.2l3.8-2.2" stroke="#FF7A59" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13.5 15.8l4.2 3.2" stroke="#FF7A59" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="19" cy="20" r="2.4" fill="#FF7A59" />
      <text x="28" y="19" fill="#2D3E50" fontSize="14" fontFamily="var(--font-sans-flex), sans-serif" fontWeight="600">
        HubSpot
      </text>
    </svg>
  );
}

function MicrosoftMark() {
  return (
    <svg width="128" height="28" viewBox="0 0 128 28" fill="none" aria-hidden="true">
      <rect x="0" y="6" width="7.5" height="7.5" fill="#F25022" />
      <rect x="8.5" y="6" width="7.5" height="7.5" fill="#7FBA00" />
      <rect x="0" y="14.5" width="7.5" height="7.5" fill="#00A4EF" />
      <rect x="8.5" y="14.5" width="7.5" height="7.5" fill="#FFB900" />
      <text x="22" y="19" fill="#737373" fontSize="14" fontFamily="var(--font-sans-flex), sans-serif" fontWeight="600">
        Microsoft
      </text>
    </svg>
  );
}
