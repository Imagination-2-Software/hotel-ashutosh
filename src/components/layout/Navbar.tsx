"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { HOTEL_BRAND, NAV_LINKS } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";

interface NavbarProps {
  transparentOnTop?: boolean;
}

export function Navbar({ transparentOnTop = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLightText = transparentOnTop;

  return (
    <>
      <header
        className={`relative z-40 ${
          isLightText
            ? "bg-black/25 text-ivory"
            : "bg-ivory border-b border-sand text-wood-dark"
        }`}
      >
        {/* Main Header Row: Mobile Hamburger Left, Centered Logo, Book Now Right */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="justify-self-start">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`md:hidden p-2 -ml-2 transition-colors hover:text-gold cursor-pointer ${
                isLightText ? "text-ivory" : "text-wood-dark"
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <div className="justify-self-center min-w-0">
            <Logo variant="full" light={isLightText} />
          </div>

          <div className="justify-self-end">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center px-3 sm:px-6 py-2 sm:py-2.5 bg-gold text-white text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] font-medium hover:bg-gold-hover transition-colors whitespace-nowrap"
            >
              Book Now
            </Link>
          </div>
        </div>

        {/* Desktop Navigation Row */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center justify-center gap-8 h-11 border-t ${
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

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-wood-dark/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] bg-ivory text-wood-dark h-full p-6 flex flex-col justify-between border-r border-sand shadow-2xl">
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <Logo variant="icon" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 text-wood-medium hover:text-wood-dark cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-5">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm uppercase tracking-[0.2em] font-medium hover:text-gold transition-colors"
                >
                  Home
                </Link>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm uppercase tracking-[0.2em] font-medium hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-sand">
              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-3 bg-gold text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-gold-hover transition-colors"
              >
                Book Now
              </Link>
              <p className="text-xs text-wood-medium">{HOTEL_BRAND.location}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
