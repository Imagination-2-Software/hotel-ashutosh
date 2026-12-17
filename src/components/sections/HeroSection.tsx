"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HOTEL_IMAGES } from "@/data/images";

gsap.registerPlugin(ScrollTrigger);

const ROTATING_PHRASES = [
  { text: "A Beautiful Stay", colorClass: "text-[#F3D9A4]" },
  { text: "Your Luxury Escape", colorClass: "text-gold" },
  { text: "A Peaceful Retreat", colorClass: "text-[#E8D5B5]" },
  { text: "An Elegant Stay", colorClass: "text-gold" },
];

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const phraseRef = useRef<HTMLSpanElement>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      if (!phraseRef.current) return;
      gsap.to(phraseRef.current, {
        y: -14,
        opacity: 0,
        duration: 0.45,
        ease: "power2.in",
        onComplete: () => {
          setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
        },
      });
    }, 3600);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !phraseRef.current) return;

    gsap.fromTo(
      phraseRef.current,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: "power2.out", clearProps: "transform,opacity" }
    );
  }, [phraseIndex]);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      // Slow cinematic zoom on page load (1.05 -> 1.0)
      gsap.fromTo(
        bgRef.current,
        { scale: 1.05 },
        { scale: 1.0, duration: 2.4, ease: "power2.out" }
      );

      // Subtle scroll-based parallax
      gsap.to(bgRef.current, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Smooth text entrance
      gsap.from(".hero-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100svh+4rem)] sm:min-h-[calc(100svh+5rem)] md:min-h-[calc(100svh+116px)] lg:min-h-[calc(100svh+160px)] -mt-16 sm:-mt-20 md:-mt-[116px] lg:-mt-[160px] flex items-center justify-center overflow-hidden bg-ivory"
    >
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src={HOTEL_IMAGES.hero.src}
          alt={HOTEL_IMAGES.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle dark gradient for readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/45 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6 pt-28">
        <p className="hero-reveal text-xs sm:text-sm uppercase tracking-[0.38em] text-gold font-medium">
          EXPERIENCE
        </p>

        <h1 className="hero-reveal font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-wide text-ivory leading-[1.15]">
          <span
            ref={phraseRef}
            className={`inline-block ${ROTATING_PHRASES[phraseIndex].colorClass}`}
          >
            {ROTATING_PHRASES[phraseIndex].text}
          </span>{" "}
          <span className="text-ivory">in Varanasi</span>
        </h1>

        <p className="hero-reveal font-serif text-lg sm:text-xl text-ivory/90 max-w-2xl mx-auto leading-relaxed">
          Discover the timeless beauty of Kashi and experience thoughtful
          hospitality at Hotel Ashutosh.
        </p>

        <div className="hero-reveal pt-3">
          <a
            href="#welcome"
            className="inline-block px-8 py-3.5 bg-gold text-white text-xs uppercase tracking-[0.24em] font-medium hover:bg-gold-hover transition-colors"
          >
            EXPLORE HOTEL
          </a>
        </div>
      </div>
    </section>
  );
}
