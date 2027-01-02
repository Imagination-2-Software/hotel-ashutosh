import Link from "next/link";

interface LogoProps {
  variant?: "full" | "icon";
  light?: boolean;
  className?: string;
}

export function LogoIcon({
  light = false,
  className = "w-9 h-9",
}: {
  light?: boolean;
  className?: string;
}) {
  const strokeColor = light ? "#FAF7F2" : "#2C221E";
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Varanasi Heritage Arch */}
      <path
        d="M10 38V22C10 14.268 16.268 8 24 8C31.732 8 38 14.268 38 22V38"
        stroke="#B89550"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M15 38V23C15 18.0294 19.0294 14 24 14C28.9706 14 33 18.0294 33 23V38"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      {/* Subtle Ganga Wave Motif */}
      <path
        d="M8 38C12 35.5 16 35.5 20 38C24 40.5 28 40.5 32 38C36 35.5 38 35.5 40 37"
        stroke="#B89550"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Kalash / Spire Dot */}
      <circle cx="24" cy="4.5" r="1.75" fill="#B89550" />
    </svg>
  );
}

export function Logo({
  variant = "full",
  light = false,
  className = "",
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Hotel Aashutosh Home"
      className={`inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${className}`}
    >
      <LogoIcon light={light} className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
      {variant === "full" && (
        <span className="flex flex-col items-center leading-none text-center">
          <span
            className={`font-serif text-lg sm:text-xl font-semibold tracking-[0.22em] transition-colors ${
              light ? "text-ivory" : "text-wood-dark"
            }`}
          >
            HOTEL AASHUTOSH
          </span>
          <span className="text-[9px] uppercase tracking-[0.32em] text-gold mt-1.5">
            Varanasi
          </span>
        </span>
      )}
    </Link>
  );
}
