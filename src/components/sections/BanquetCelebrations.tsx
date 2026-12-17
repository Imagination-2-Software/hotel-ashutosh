"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function BanquetCelebrations() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from(".ghat-reveal", {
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
      id="dashashwamedh-ghat"
      ref={sectionRef}
      className="py-20 md:py-28 bg-beige"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-center">
          <div className="lg:col-span-5 min-w-0 space-y-6 order-2 lg:order-1 ghat-reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              SACRED KASHI
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.35rem] xl:text-[2.75rem] font-medium tracking-[0.04em] text-wood-dark leading-tight break-words">
              DASHASHWAMEDH GHAT
            </h2>

            <div className="inline-flex items-center gap-2.5 bg-gold/10 border border-gold/30 px-4 py-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.22em] font-semibold text-wood-dark">
                <span className="text-gold font-bold">500 METERS</span> FROM THE
                HOTEL
              </span>
            </div>

            <p className="text-base text-wood-medium leading-relaxed">
              Experience the spiritual charm of Varanasi at its iconic
              Dashashwamedh Ghat. Witness the mesmerizing Ganga Aarti and
              timeless traditions of Kashi.
            </p>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 ghat-reveal">
            <div className="relative aspect-[16/10] overflow-hidden border border-sand">
              <Image
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Evening_Ganga_Aarti_at_Dashashwamedh_Ghat.JPG?width=1400"
                alt="Dashashwamedh Ghat and Evening Ganga Aarti in Varanasi"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
