import { useId } from "react";

/** The MoonCrest mark: a crescent rising above an orange horizon. */
export function BrandMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="8 11 48 39" className={className} aria-hidden>
      <mask id={`${id}m`}>
        <rect width="64" height="64" fill="#fff" />
        <circle cx="38.5" cy="25" r="16" fill="#000" />
      </mask>
      <clipPath id={`${id}c`}>
        <rect width="64" height="44" />
      </clipPath>
      <g clipPath={`url(#${id}c)`}>
        <circle cx="32" cy="32" r="19" className="fill-ink" mask={`url(#${id}m)`} />
      </g>
      <rect x="10" y="45.5" width="44" height="2.5" rx="1.25" className="fill-accent" />
    </svg>
  );
}
