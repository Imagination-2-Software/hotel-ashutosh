"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NEARBY_PLACES } from "@/data/nearby";

gsap.registerPlugin(ScrollTrigger);

export default function NearbyPlacesPage() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      gsap.utils.toArray<HTMLElement>(".nearby-reveal").forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: pageRef }
  );

  return (
    <>
      <Navbar />
      <main ref={pageRef} className="flex-1 bg-ivory text-wood-dark">
        {/* Hero Section */}
        <section className="py-10 md:py-12 bg-ivory text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-3 nearby-reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              DISCOVER KASHI
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-wood-dark">
              Explore Varanasi
            </h1>
            <div
              className="w-16 h-px bg-gold mx-auto"
              aria-hidden="true"
            />
            <p className="text-sm sm:text-base text-wood-medium leading-relaxed">
              Discover the temples, sacred places and vibrant streets of Kashi,
              all within reach of Hotel Aashutosh.
            </p>
          </div>
        </section>

        {/* Nearby Locations Grid */}
        <section className="py-10 md:py-12 bg-beige">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {NEARBY_PLACES.map((place) => (
                <article
                  key={place.id}
                  className="nearby-reveal bg-surface border border-sand flex flex-col overflow-hidden"
                >
                  <div className="relative h-48 sm:h-52 lg:h-[220px] w-full overflow-hidden">
                    <Image
                      src={place.imageUrl}
                      alt={place.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <MapPin
                          className="w-4 h-4 text-gold shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <h2 className="font-serif text-xl sm:text-2xl font-medium text-wood-dark leading-snug">
                          {place.name}
                        </h2>
                      </div>
                      <p className="text-sm text-wood-medium leading-relaxed">
                        {place.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-sand">
                      <a
                        href={place.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-gold hover:text-gold-hover transition-colors"
                      >
                        <span>View on Map</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Map & Directions Section */}
        <section className="py-16 md:py-24 bg-ivory">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 nearby-reveal">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                DIRECTIONS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-wood-dark">
                Map &amp; Locations
              </h2>
              <p className="text-sm sm:text-base text-wood-medium">
                Open Google Maps directions for each destination in Varanasi.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {NEARBY_PLACES.map((place) => (
                <a
                  key={place.id}
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-4 sm:p-5 bg-surface border border-sand hover:border-gold transition-colors"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <MapPin
                      className="w-4 h-4 text-gold shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-wood-dark truncate">
                      {place.name}
                    </span>
                  </span>
                  <ExternalLink
                    className="w-4 h-4 text-gold shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
