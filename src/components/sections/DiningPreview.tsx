"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function DiningPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from(".kashi-temple-reveal", {
        y: 22,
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
      id="kashi-vishwanath"
      ref={sectionRef}
      className="py-20 md:py-28 bg-ivory"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 order-1 kashi-temple-reveal">
            <div className="relative aspect-[16/10] overflow-hidden border border-sand">
              <Image
                src="/images/kashi-vishwanath-temple.jpg"
                alt="Shri Kashi Vishwanath Temple golden shikhara and architecture in Varanasi"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 order-2 kashi-temple-reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              SACRED LANDMARK
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-[0.06em] text-wood-dark leading-tight">
              KASHI VISHWANATH TEMPLE
            </h2>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>250 METERS FROM THE HOTEL</span>
            </p>
            <p className="text-base text-wood-medium leading-relaxed">
              Visit the sacred abode of Lord Shiva, one of India&apos;s most
              revered spiritual destinations. Experience the divine atmosphere
              and timeless heritage of Kashi, just a short walk from Hotel
              Ashutosh.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
