import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ROOMS_DATA } from "@/data/rooms";

export default function RoomsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-36 md:pt-44 pb-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
              Accommodations
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-wood-dark">
              Rooms &amp; Suites
            </h1>
            <p className="text-sm text-wood-medium">
              Editable placeholder room showcase for Hotel Aashutosh, Varanasi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {ROOMS_DATA.map((room) => (
              <article
                key={room.id}
                className="bg-surface border border-sand flex flex-col"
              >
                <Link
                  href={`/rooms/${room.slug}`}
                  className="relative aspect-16/10 overflow-hidden block group"
                >
                  <Image
                    src={room.imageUrl}
                    alt={room.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-widest text-gold font-semibold">
                      {room.category}
                    </p>
                    <h2 className="font-serif text-2xl font-medium text-wood-dark">
                      <Link
                        href={`/rooms/${room.slug}`}
                        className="hover:text-gold transition-colors"
                      >
                        {room.name}
                      </Link>
                    </h2>
                    <p className="text-sm text-wood-medium">{room.tagline}</p>
                  </div>
                  <div className="pt-4 border-t border-sand flex flex-wrap items-center justify-between gap-3">
                    <span className="font-serif text-base text-wood-dark">
                      {room.pricePlaceholder}
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/rooms/${room.slug}`}
                        className="px-4 py-2 border border-gold text-wood-dark text-xs uppercase tracking-widest hover:bg-gold hover:text-white transition-colors"
                      >
                        View Room Details
                      </Link>
                      <Link
                        href={`/booking?room=${encodeURIComponent(room.name)}`}
                        className="px-4 py-2 bg-gold text-white text-xs uppercase tracking-widest hover:bg-gold-hover transition-colors"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
