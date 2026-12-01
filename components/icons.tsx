import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

export const Arrow = ({ size = 18 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={2}><path d="M7 17 17 7M9 7h8v8" /></svg>
);
export const Check = ({ size = 22 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={2.2}><path d="M4 12.5 9 17.5 20 6.5" /></svg>
);
export const Cross = ({ size = 22 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={2}><path d="M6 6 18 18M18 6 6 18" /></svg>
);
export const IconDrop = ({ size = 22 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={1.8}><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" /></svg>
);
export const IconTag = ({ size = 22 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={1.8}>
    <path d="M20.5 13.4 13.4 20.5a2 2 0 0 1-2.8 0l-7-7A2 2 0 0 1 3 12.1V4a1 1 0 0 1 1-1h8.1a2 2 0 0 1 1.4.6l7 7a2 2 0 0 1 0 2.8Z" />
    <circle cx="7.5" cy="7.5" r="1.3" />
  </svg>
);
export const IconChat = ({ size = 22 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={1.8}>
    <path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9 9 0 0 1-3.3-.6L3 21l1.7-5.1A8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z" />
    <path d="M8.5 11h7M8.5 14h4" />
  </svg>
);
export const IconGauge = ({ size = 22 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={1.8}>
    <path d="M12 14 16 9" />
    <path d="M4 18a9 9 0 1 1 16 0" />
  </svg>
);
