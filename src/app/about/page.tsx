"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  BedDouble,
  Sparkles,
  Utensils,
  CalendarHeart,
  MapPin,
  HeartHandshake,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ROOMS_DATA } from "@/data/rooms";

gsap.registerPlugin(ScrollTrigger);

const HOTEL_HIGHLIGHTS = [
  {
    icon: BedDouble,
    title: "Comfortable Accommodation",
    description: "Well-appointed rooms designed for restful sleep.",
  },
  {
    icon: Sparkles,
    title: "Elegant Interiors",
    description: "Warm timber, soft ivory tones, and refined finishes.",
  },
  {
    icon: Utensils,
    title: "Restaurant & Dining",
    description: "Thoughtful dining experiences for every guest.",
  },
  {
    icon: CalendarHeart,
    title: "Banquet & Celebrations",
    description: "Dedicated spaces for intimate gatherings and events.",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description: "Situated in the heart of Varanasi, Uttar Pradesh.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    description: "Attentive personal care throughout your stay.",
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      gsap.utils.toArray<HTMLElement>(".about-reveal").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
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
        {/* Section 1: Welcome to Hotel Ashutosh */}
        <section className="py-20 md:py-28 bg-ivory text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 about-reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              OUR STORY
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-wood-dark leading-tight">
              A Thoughtful Stay in the Heart of Varanasi
            </h1>
            <div
              className="w-16 h-[1px] bg-gold mx-auto"
              aria-hidden="true"
            />
            <p className="text-base sm:text-lg text-wood-medium leading-relaxed">
              Welcome to Hotel Ashutosh, your comfortable stay in the heart of
              Varanasi. We believe a good hotel is not just about a beautiful
              room, but also about making guests feel at home. Whether
              you&apos;re here with family, visiting the city for work, or
              exploring the beauty of Kashi, we&apos;re here to make your stay
              pleasant, relaxing and memorable.
            </p>
          </div>
        </section>

        {/* Section 2: The Hotel Experience */}
        <section className="py-20 md:py-28 bg-beige">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 about-reveal">
                <div className="relative aspect-[16/11] overflow-hidden border border-sand">
                  <Image
                    src="/images/about-hotel-room.jpg"
                    alt="Clean, warmly lit hotel bedroom at Hotel Ashutosh"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5 about-reveal">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                  ABOUT OUR HOTEL
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-wood-dark leading-tight">
                  A Comfortable Place to Stay
                </h2>
                <p className="text-base text-wood-medium leading-relaxed">
                  At Hotel Ashutosh, we want our guests to feel comfortable from
                  the moment they arrive. Our rooms are kept clean and well
                  maintained, and our team is always happy to help whenever
                  needed. Whether you&apos;re visiting with family or
                  travelling for work, we try to make your stay easy and
                  pleasant.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Our Rooms & Interiors */}
        <section className="py-12 md:py-16 bg-ivory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 md:space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2 about-reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                ACCOMMODATIONS
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-wood-dark">
                Our Rooms &amp; Interiors
              </h2>
            </div>

            {ROOMS_DATA.slice(0, 1).map((room) => (
              <div
                key={room.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center about-reveal"
              >
                <div className="lg:col-span-7">
                  <div className="relative h-[280px] sm:h-[360px] lg:h-[56vh] max-h-[520px] w-full overflow-hidden border border-sand">
                    <Image
                      src={room.imageUrl}
                      alt={room.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                    {room.category}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-wood-dark">
                    {room.name}
                  </h3>
                  <p className="text-base text-wood-medium leading-relaxed">
                    {room.tagline}
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/rooms"
                      className="inline-block px-7 py-3 border border-gold text-wood-dark text-xs uppercase tracking-[0.22em] font-medium hover:bg-gold hover:text-white transition-colors"
                    >
                      View Rooms
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Our Hospitality */}
        <section className="py-20 md:py-28 bg-beige text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5 about-reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              OUR HOSPITALITY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-wood-dark">
              Hospitality That Feels Like Home
            </h2>
            <p className="text-base sm:text-lg text-wood-medium leading-relaxed">
              At Hotel Ashutosh, guest care is at the heart of everything we do.
              Our team is dedicated to attentive, discreet service—ensuring
              every arrival feels personal and every stay remains comfortable
              and memorable.
            </p>
          </div>
        </section>

        {/* Section 5: Hotel Highlights */}
        <section className="py-20 md:py-28 bg-ivory">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3 about-reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                AT A GLANCE
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-wood-dark">
                Hotel Highlights
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 about-reveal">
              {HOTEL_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-2"
                  >
                    <Icon
                      className="w-6 h-6 text-gold shrink-0 mt-1"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-xl font-medium text-wood-dark">
                        {item.title}
                      </h3>
                      <p className="text-sm text-wood-medium leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
