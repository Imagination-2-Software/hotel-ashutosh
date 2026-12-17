import Image from "next/image";
import Link from "next/link";
import { ROOMS_DATA } from "@/data/rooms";

export function RoomsShowcase() {
  const featuredRoom = ROOMS_DATA[0];

  return (
    <section id="rooms" className="py-20 md:py-28 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Accommodations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-[0.06em] text-wood-dark">
              ROOMS
            </h2>
            <p className="text-base text-wood-medium leading-relaxed">
              Thoughtfully appointed sanctuaries designed with warm timber,
              soft ivory tones, and serene comfort for a restful stay in
              Varanasi.
            </p>
            <div className="pt-2">
              <Link
                href="/rooms"
                className="inline-block px-7 py-3.5 border border-gold text-wood-dark text-xs uppercase tracking-[0.22em] font-medium hover:bg-gold hover:text-white transition-colors"
              >
                View Rooms
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden border border-sand">
              <Image
                src={featuredRoom.imageUrl}
                alt={featuredRoom.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
