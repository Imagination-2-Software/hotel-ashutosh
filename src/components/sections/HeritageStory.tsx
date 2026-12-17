"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HOTEL_BRAND } from "@/data/navigation";

gsap.registerPlugin(ScrollTrigger);

export function HeritageStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from(".welcome-item", {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="welcome"
      ref={sectionRef}
      className="py-24 md:py-36 bg-ivory text-center"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5">
        <p className="welcome-item text-xs uppercase tracking-[0.35em] text-gold font-semibold">
          WELCOME TO
        </p>
        <h2 className="welcome-item font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-[0.14em] text-wood-dark">
          {HOTEL_BRAND.name}
        </h2>
        <div
          className="welcome-item w-16 h-[1px] bg-gold mx-auto my-2"
          aria-hidden="true"
        />
        <p className="welcome-item font-serif italic text-xl sm:text-2xl text-wood-medium">
          {HOTEL_BRAND.tagline}
        </p>
      </div>
    </section>
  );
}
