"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Clock,
  Car,
  ArrowUpDown,
  Cctv,
  Wifi,
  Tv,
  Wind,
  Bell,
  Utensils,
  Snowflake,
} from "lucide-react";
import { FACILITIES_DATA, FacilityCandidate } from "@/data/facilities";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<FacilityCandidate["iconName"], React.ElementType> = {
  clock: Clock,
  car: Car,
  arrowUpDown: ArrowUpDown,
  cctv: Cctv,
  wifi: Wifi,
  tv: Tv,
  wind: Wind,
  bell: Bell,
  utensils: Utensils,
  snowflake: Snowflake,
};

export function HotelAmenities() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from(".amenities-panel", {
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        clearProps: "opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".amenity-item", {
        opacity: 0,
        y: 12,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="facilities"
      ref={sectionRef}
      className="py-20 md:py-28 bg-ivory px-4 sm:px-6 lg:px-8"
    >
      <div className="amenities-panel max-w-5xl mx-auto bg-[#F5F2ED] rounded-[24px] px-6 py-14 sm:px-14 sm:py-20">
        <h2 className="text-center text-xs uppercase tracking-[0.35em] text-[#8B7058] font-medium mb-14 sm:mb-16">
          AMENITIES
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {FACILITIES_DATA.map((item) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <div
                key={item.id}
                className="amenity-item flex flex-col items-center text-center gap-4"
              >
                <Icon
                  className="w-12 h-12 text-[#8B7058]"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm text-[#8B7058] font-normal leading-snug">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
