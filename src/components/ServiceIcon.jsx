export default function ServiceIcon({ type, size = 22 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
  };

  switch (type) {
    case "frontend":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3 8.5h18M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "backend":
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="4" y="11" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 6h.01M8 14h.01" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 20h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "wordpress":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M6.8 14.8l3.4-8.2h.9L14.5 15M8.6 12h3.4M15.2 8.2c1.7.6 2.8 2.1 2.8 4.1 0 2.7-1.8 4.7-4.2 4.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ecommerce":
      return (
        <svg {...props}>
          <path
            d="M3.5 5h2.2l1.6 10.2a1.8 1.8 0 0 0 1.8 1.5h8.2a1.8 1.8 0 0 0 1.8-1.5L20.5 8H7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="19.5" r="1.15" fill="currentColor" />
          <circle cx="17" cy="19.5" r="1.15" fill="currentColor" />
        </svg>
      );
    case "seo":
      return (
        <svg {...props}>
          <circle cx="10.5" cy="10.5" r="5.75" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15.2 15.2L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M8.2 12.2l1.6-3.2 1.2 2.2 1.4-2.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "design":
      return (
        <svg {...props}>
          <path
            d="M12 3.5l1.7 4.8h5.1l-4.1 3 1.6 4.9L12 13.8 7.7 16.2l1.6-4.9-4.1-3h5.1L12 3.5z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "software":
      return (
        <svg {...props}>
          <rect x="3.5" y="4" width="17" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M9 9.5L6.5 12 9 14.5M15 9.5l2.5 2.5L15 14.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path
            d="M8 8.5L5 12l3 3.5M16 8.5l3 3.5-3 3.5M13.2 6.5l-2.4 11"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
