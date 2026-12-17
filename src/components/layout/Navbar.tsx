"use client";

import Link from "next/link";
import { NAV_LINKS } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";

interface NavbarProps {
  transparentOnTop?: boolean;
}

export function Navbar({ transparentOnTop = false }: NavbarProps) {
  const isLightText = transparentOnTop;

  return (
    <header
      className={`relative z-40 ${
        isLightText
          ? "bg-black/25 text-ivory"
          : "bg-ivory border-b border-sand text-wood-dark"
      }`}
    >
      {/* Main Header Row: Center Logo, Right Book Now */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 grid grid-cols-3 items-center">
        <div className="justify-self-start" />

        <div className="justify-self-center">
          <Logo variant="full" light={isLightText} />
        </div>

        <div className="justify-self-end">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 bg-gold text-white text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium hover:bg-gold-hover transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* Navigation Row */}
      <nav
        aria-label="Primary Navigation"
        className={`flex flex-wrap items-center justify-center gap-4 sm:gap-8 py-2.5 sm:py-0 sm:h-11 border-t ${
          isLightText ? "border-white/15" : "border-sand/80"
        }`}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors hover:text-gold ${
              isLightText ? "text-ivory/90" : "text-wood-dark"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
