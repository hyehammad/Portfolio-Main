/**
 * HA monogram: the H's crossbar runs into the A's left leg, so the two
 * letters share one stroke. Framed in a thin gold square with cut corners.
 */
export function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Hammad Akram logo"
    >
      {/* frame with cut corners */}
      <path
        d="M8 1.5H40L46.5 8V40L40 46.5H8L1.5 40V8Z"
        stroke="#c5a059"
        strokeWidth="1.5"
        className="transition-[stroke-dashoffset] duration-700"
      />
      {/* H */}
      <path d="M12.5 13V35" stroke="#f2f2f2" strokeWidth="2.6" strokeLinecap="square" />
      <path d="M12.5 24H24.4" stroke="#f2f2f2" strokeWidth="2.6" strokeLinecap="square" />
      {/* A (left leg doubles as the end of the H crossbar) */}
      <path d="M20 35L28.5 13L37 35" stroke="#c5a059" strokeWidth="2.6" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M23.3 28.5H33.7" stroke="#c5a059" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}
