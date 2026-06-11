import { useId } from "react";

/**
 * Ghanaian cultural design motifs — reusable decorative elements.
 *
 *  - Adinkra symbols: traditional Akan visual symbols (cultural heritage). Drawn
 *    as simple line/geometry interpretations so they read at any size.
 *  - AdinkraPattern: a faint tiling watermark for section/hero backgrounds.
 *  - KenteStripe: a woven-cloth inspired colour band for dividers and accents.
 */

export type AdinkraName =
  | "adinkrahene" // authority, greatness, charisma — concentric circles
  | "nsoromma" // child of the heavens — a star
  | "sankofa" // learn from the past — heart with a curl
  | "dwennimmen" // ram's horns — humility and strength
  | "nyamedua" // altar of God — presence of the divine
  | "eban"; // fence — love, safety, security

export const GHANA_FLAG_BORDER =
  "bg-[conic-gradient(from_135deg,#006B3F,#CE1126,#FCD116,#006B3F)]";

interface GhanaFlagMarkProps {
  className?: string;
  title?: string;
}

/** Round Ghana flag mark used anywhere the product needs a compact brand signal. */
export function GhanaFlagMark({ className = "", title = "Ghana flag" }: GhanaFlagMarkProps) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={`overflow-hidden rounded-full ${className}`}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect width="60" height="20" y="0" fill="#CE1126" />
      <rect width="60" height="20" y="20" fill="#FCD116" />
      <rect width="60" height="20" y="40" fill="#006B3F" />
      <polygon
        points="30,19 32.6,26.4 40.5,26.6 34.2,31.4 36.5,38.9 30,34.4 23.5,38.9 25.8,31.4 19.5,26.6 27.4,26.4"
        fill="#000000"
      />
    </svg>
  );
}

interface GhanaTopStripProps {
  className?: string;
  fixed?: boolean;
}

/** Ghana flag tricolor accent strip for the top edge of app shells. */
export function GhanaTopStrip({ className = "", fixed = false }: GhanaTopStripProps) {
  return (
    <div
      className={`${fixed ? "fixed" : "absolute"} inset-x-0 top-0 z-[60] flex h-1.5 ${className}`}
      aria-hidden="true"
    >
      <span className="h-full w-[28%] bg-[#006B3F]" />
      <span className="h-full w-[9%] bg-[#CE1126]" />
      <span className="h-full flex-1 bg-[#FCD116]" />
    </div>
  );
}

interface AdinkraSymbolProps {
  name?: AdinkraName;
  className?: string;
  /** Stroke colour. Defaults to currentColor so it inherits text colour. */
  color?: string;
  strokeWidth?: number;
  title?: string;
}

function symbolPaths(name: AdinkraName) {
  switch (name) {
    case "adinkrahene":
      return (
        <>
          <circle cx="50" cy="50" r="34" />
          <circle cx="50" cy="50" r="22" />
          <circle cx="50" cy="50" r="9" />
        </>
      );
    case "nsoromma":
      return (
        <>
          <circle cx="50" cy="50" r="36" />
          <path d="M50 16 L59 41 L86 41 L64 57 L73 83 L50 67 L27 83 L36 57 L14 41 L41 41 Z" />
        </>
      );
    case "sankofa":
      return (
        <>
          <path d="M50 84 C20 64 22 36 38 30 C50 25 58 33 54 44 C51 52 42 50 43 43" />
          <path d="M50 84 C80 64 78 36 62 30" />
          <circle cx="43" cy="40" r="2.5" />
        </>
      );
    case "dwennimmen":
      return (
        <>
          <path d="M50 50 C50 26 30 22 24 36 C20 46 30 54 38 48" />
          <path d="M50 50 C50 26 70 22 76 36 C80 46 70 54 62 48" />
          <path d="M50 50 C50 74 30 78 24 64 C20 54 30 46 38 52" />
          <path d="M50 50 C50 74 70 78 76 64 C80 54 70 46 62 52" />
        </>
      );
    case "nyamedua":
      return (
        <>
          <path d="M50 12 L50 88 M12 50 L88 50" />
          <circle cx="50" cy="22" r="8" />
          <circle cx="50" cy="78" r="8" />
          <circle cx="22" cy="50" r="8" />
          <circle cx="78" cy="50" r="8" />
          <circle cx="50" cy="50" r="6" />
        </>
      );
    case "eban":
    default:
      return (
        <>
          <rect x="18" y="18" width="64" height="64" rx="6" />
          <path d="M50 18 L50 82 M18 50 L82 50" />
          <rect x="34" y="34" width="32" height="32" rx="4" />
        </>
      );
  }
}

export function AdinkraSymbol({
  name = "adinkrahene",
  className,
  color = "currentColor",
  strokeWidth = 4,
  title,
}: AdinkraSymbolProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title && <title>{title}</title>}
      {symbolPaths(name)}
    </svg>
  );
}

interface AdinkraPatternProps {
  className?: string;
  color?: string;
  /** Opacity of the whole pattern layer. */
  opacity?: number;
}

/**
 * A faint, full-bleed tiling watermark of Adinkra-inspired motifs. Drop into a
 * `relative` container as an absolutely-positioned, pointer-events-none layer.
 */
export function AdinkraPattern({
  className = "",
  color = "currentColor",
  opacity = 0.06,
}: AdinkraPatternProps) {
  const patternId = `adinkra-tile-${useId().replace(/:/g, "")}`;

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(0)"
        >
          <g fill="none" stroke={color} strokeWidth="2.5">
            {/* Adinkrahene — concentric circles */}
            <circle cx="30" cy="30" r="18" />
            <circle cx="30" cy="30" r="11" />
            <circle cx="30" cy="30" r="4" />
            {/* Nyame Dua — cross with loops */}
            <path d="M90 72 L90 108 M72 90 L108 90" />
            <circle cx="90" cy="78" r="5" />
            <circle cx="90" cy="102" r="5" />
            <circle cx="78" cy="90" r="5" />
            <circle cx="102" cy="90" r="5" />
            {/* small diamonds — kente weave accent */}
            <path d="M90 18 L100 30 L90 42 L80 30 Z" />
            <path d="M30 90 L40 102 L30 114 L20 102 Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

interface KenteStripeProps {
  className?: string;
  /** Height utility classes, e.g. "h-2". */
  heightClass?: string;
}

/** Kente-cloth inspired woven colour band. */
export function KenteStripe({ className = "", heightClass = "h-2" }: KenteStripeProps) {
  return (
    <div
      className={`flex w-full overflow-hidden ${heightClass} ${className}`}
      aria-hidden="true"
    >
      <span className="h-full flex-[3] bg-[#006B3F]" />
      <span className="h-full flex-[1] bg-[#0b1220]" />
      <span className="h-full flex-[2] bg-[#FCD116]" />
      <span className="h-full flex-[1] bg-[#CE1126]" />
      <span className="h-full flex-[2] bg-[#FCD116]" />
      <span className="h-full flex-[1] bg-[#0b1220]" />
      <span className="h-full flex-[3] bg-[#006B3F]" />
      <span className="h-full flex-[1] bg-[#CE1126]" />
      <span className="h-full flex-[2] bg-[#FCD116]" />
      <span className="h-full flex-[1] bg-[#0b1220]" />
      <span className="h-full flex-[3] bg-[#CE1126]" />
    </div>
  );
}
