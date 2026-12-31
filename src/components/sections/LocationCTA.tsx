"use client";

import { useEffect, useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { HOTEL_BRAND } from "@/data/navigation";
import { Button } from "@/components/ui/Button";

interface LocationCTAProps {
  onOpenBooking: () => void;
}

export function LocationCTA({ onOpenBooking }: LocationCTAProps) {
  const [address, setAddress] = useState(HOTEL_BRAND.location);
  const [mapsUrl, setMapsUrl] = useState(
    "https://maps.google.com/?q=Hotel+Ashutosh+Varanasi"
  );

  useEffect(() => {
    fetch("/api/contact-settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.settings?.address) setAddress(data.settings.address);
        if (data?.settings?.maps_url) setMapsUrl(data.settings.maps_url);
      })
      .catch(() => {});
  }, []);
  return (
    <section className="py-20 md:py-24 bg-ivory border-t border-sand">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          Begin Your Journey
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-wood-dark leading-tight">
          Your Sanctuary in Varanasi Awaits
        </h2>
        <p className="text-base text-wood-medium max-w-2xl mx-auto leading-relaxed">
          Whether you are visiting for spiritual reflection, cultural
          discovery, or a quiet retreat, our team at {HOTEL_BRAND.name} is
          honored to welcome you.
        </p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-wood-medium bg-beige/70 border border-sand px-4 py-2.5 hover:border-gold hover:text-gold transition-colors"
        >
          <MapPin className="w-4 h-4 text-gold shrink-0" />
          <span>{address}</span>
        </a>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" onClick={onOpenBooking}>
            Reserve Your Stay
          </Button>
          <a
            href="#rooms"
            className="inline-flex items-center gap-2 px-6 py-4 text-sm uppercase tracking-widest text-wood-dark border border-sand hover:border-gold hover:text-gold transition-colors"
          >
            View Suites <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
