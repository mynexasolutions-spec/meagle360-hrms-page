import type { IndustryIconKey } from "../../lib/industries";

const PATHS: Record<IndustryIconKey, JSX.Element> = {
  factory: (
    <>
      <path d="M2 20h20" />
      <path d="M4 20V10l5 3V10l5 3V6h6v14" />
      <path d="M8 17h2M13 17h2M17 10v.01M17 14v.01" />
    </>
  ),
  hospital: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  store: (
    <>
      <path d="M3 9l1.5-5h15L21 9" />
      <path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0" />
      <path d="M5 12v8h14v-8M10 20v-5h4v5" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 19h20M9 9l-2 2 2 2M15 9l2 2-2 2" />
    </>
  ),
  truck: (
    <>
      <path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  hotel: (
    <>
      <path d="M3 18h18M5 18a7 7 0 0114 0" />
      <path d="M12 8V6M10 6h4" />
      <path d="M2 21h20" />
    </>
  ),
};

export function IndustryIcon({ name, size = 24 }: { name: IndustryIconKey; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
