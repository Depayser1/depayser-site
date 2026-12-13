// Ícones de traço (herdam a cor via currentColor).

type P = { className?: string };
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const IconCompass = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6Z" />
  </svg>
);

export const IconPeople = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="9" cy="8.5" r="3" />
    <path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
    <circle cx="16.5" cy="9.5" r="2.4" />
    <path d="M15.8 14.4c2.3.1 4 1.6 4.7 4.1" />
  </svg>
);

export const IconBook = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 6.5c-1.8-1.3-4.3-1.8-8-1.5v12.5c3.7-.3 6.2.2 8 1.5 1.8-1.3 4.3-1.8 8-1.5V5c-3.7-.3-6.2.2-8 1.5Z" />
    <path d="M12 6.5V19" />
  </svg>
);

export const IconSummit = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M3 19 9.5 9l3.5 5 2-3 6 8Z" />
    <path d="M14 7V3l3.5 1.2L14 5.4" />
  </svg>
);

export const IconHeart = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 19s-7-4.4-7-9.6A3.9 3.9 0 0 1 12 7.2a3.9 3.9 0 0 1 7 2.2C19 14.6 12 19 12 19Z" />
  </svg>
);

export const IconArrow = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
