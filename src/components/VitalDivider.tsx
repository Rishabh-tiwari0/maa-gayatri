export function VitalDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`vital-divider ${className}`}
      viewBox="0 0 600 32"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 16 H220 L235 4 L250 28 L265 10 L278 22 L292 16 H600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
