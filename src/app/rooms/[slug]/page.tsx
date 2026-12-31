import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  Check,
  Fan,
  Sparkles,
  Tv,
  Users,
  Wifi,
  Wind,
  Bath,
  Droplets,
  Shirt,
  BellRing,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RoomGallery } from "@/components/sections/RoomGallery";
import { ROOMS_DATA } from "@/data/rooms";

export function generateStaticParams() {
  return ROOMS_DATA.map((room) => ({ slug: room.slug }));
}

function getAmenityIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes("air") || lower.includes("ac")) return Wind;
  if (lower.includes("wi-fi") || lower.includes("wifi")) return Wifi;
  if (lower.includes("bed")) return BedDouble;
  if (lower.includes("bath")) return Bath;
  if (lower.includes("tv") || lower.includes("television")) return Tv;
  if (lower.includes("wardrobe")) return Shirt;
  if (lower.includes("fan")) return Fan;
  if (lower.includes("geyser") || lower.includes("water")) return Droplets;
  if (lower.includes("mirror")) return Sparkles;
  if (lower.includes("service")) return BellRing;
  return Check;
}

export default async function RoomDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = ROOMS_DATA.find((item) => item.slug === slug);

  if (!room) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 md:pt-40 pb-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-wood-medium hover:text-gold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Rooms &amp; Suites</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <RoomGallery images={room.galleryImages} roomName={room.name} />
            </div>

            <div className="lg:col-span-5 space-y-6 bg-surface border border-sand p-6 sm:p-8">
              <div className="space-y-2 border-b border-sand pb-5">
                <p className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
                  {room.category}
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium text-wood-dark">
                  {room.name}
                </h1>
                <p className="text-sm text-wood-medium leading-relaxed pt-1">
                  {room.tagline}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm border-b border-sand pb-5">
                <div>
                  <p className="text-xs uppercase tracking-widest text-wood-medium">
                    Occupancy
                  </p>
                  <p className="font-medium text-wood-dark flex items-center gap-1.5 mt-1">
                    <Users className="w-4 h-4 text-gold" />
                    <span>{room.occupancyPlaceholder}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-wood-medium">
                    Availability
                  </p>
                  <p className="font-medium text-wood-dark mt-1">
                    {room.pricePlaceholder}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">
                  Room Amenities
                </h2>
                <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {room.amenities.map((amenity) => {
                    const Icon = getAmenityIcon(amenity);
                    return (
                      <li
                        key={amenity}
                        className="flex flex-col items-center justify-center gap-2 p-3 bg-ivory border border-sand text-center"
                      >
                        <Icon className="w-5 h-5 text-gold shrink-0" />
                        <span className="text-xs text-wood-dark leading-snug">
                          {amenity}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-2">
                <Link
                  href={`/booking?room=${encodeURIComponent(room.name)}`}
                  className="block w-full text-center px-6 py-3.5 bg-gold text-white text-xs uppercase tracking-[0.22em] font-medium hover:bg-gold-hover transition-colors"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
