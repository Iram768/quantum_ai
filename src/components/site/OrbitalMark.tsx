/** The site's small orbital symbol. */
export function OrbitalMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <ellipse cx="16" cy="16" rx="13.5" ry="5.2" transform="rotate(-35 16 16)" style={{ stroke: "var(--aqua)" }} strokeWidth="1.6" />
      <ellipse cx="16" cy="16" rx="13.5" ry="5.2" transform="rotate(35 16 16)" style={{ stroke: "var(--primary)" }} strokeWidth="1.6" />
      <circle cx="16" cy="16" r="3" fill="currentColor" />
    </svg>
  );
}
