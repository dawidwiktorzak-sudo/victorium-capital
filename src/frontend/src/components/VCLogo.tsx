interface VCLogoProps {
  size?: number;
  className?: string;
}

/**
 * Victorium Capital monogram — refined "VC" lettermark.
 * The V is formed by two bold diagonal strokes meeting at a point.
 * The C is a bold arc that wraps around the upper-right of the V,
 * creating a unified interlocked monogram. Warm gold on deep black.
 */
export function VCLogo({ size = 40, className = "" }: VCLogoProps) {
  // Gold values matching the branding image: warm, slightly desaturated gold
  const gold = "#C4A84A";
  const goldDim = "rgba(196,168,74,0.35)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Victorium Capital logo"
      role="img"
    >
      {/* Deep black background */}
      <rect width="80" height="80" rx="10" fill="#0D0C0A" />

      {/* Subtle gold border ring */}
      <rect
        x="1"
        y="1"
        width="78"
        height="78"
        rx="9.5"
        stroke={goldDim}
        strokeWidth="1"
      />

      {/*
        V shape: two bold diagonal arms meeting at the bottom center.
        Left arm: top-left (14, 18) → bottom center (40, 60)
        Right arm: top-right (66, 18) → bottom center (40, 60)
      */}
      <path
        d="M14 18 L40 60 L66 18"
        stroke={gold}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/*
        C shape: a bold open arc overlapping the upper-right of the V.
        It begins at the top-right area of the V and curves around,
        creating the interlocked VC monogram.
        Center of C: (52, 30), radius ~15
        Open gap faces right (standard C orientation)
      */}
      <path
        d="M64 21 C64 17.5 60.5 14.5 56 14.5 C47.5 14.5 41 21.5 41 30 C41 38.5 47.5 45.5 56 45.5 C60.5 45.5 64 42.5 64 39"
        stroke={gold}
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Small decorative dot at the V bottom point */}
      <circle cx="40" cy="60" r="2.5" fill={gold} />
    </svg>
  );
}
