"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { HOTEL_BRAND, NAV_LINKS } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const [contact, setContact] = useState({
    address: HOTEL_BRAND.location,
    phone: HOTEL_BRAND.phone,
    email: HOTEL_BRAND.email,
    maps_url: "https://maps.google.com/?q=Hotel+Ashutosh+Varanasi",
  });

  useEffect(() => {
    fetch("/api/contact-settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.settings) {
          setContact(data.settings);
        }
      })
      .catch(() => {});
  }, []);

  const phoneHref = `tel:${contact.phone.replace(/\s+/g, "")}`;
  const emailHref = `mailto:${contact.email}`;
  return (
    <footer
      id="contact"
      className="bg-beige text-wood-dark border-t border-sand"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Logo variant="full" />
            <p className="text-sm text-gold italic font-serif text-lg pt-1">
              &ldquo;{HOTEL_BRAND.tagline}&rdquo;
            </p>
            <p className="text-sm text-wood-medium leading-relaxed">
              A Warm Luxury sanctuary in {HOTEL_BRAND.location}, celebrating
              timeless Banarasi hospitality and serene riverfront heritage.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-wood-medium hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Contact &amp; Location
            </h3>
            <ul className="space-y-3 text-sm text-wood-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <a
                  href={contact.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  {contact.address}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={phoneHref}
                  className="hover:text-gold transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={emailHref}
                  className="hover:text-gold transition-colors"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Guest Timings
            </h3>
            <ul className="space-y-3 text-sm text-wood-medium">
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>Check-In: {HOTEL_BRAND.checkIn}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>Check-Out: {HOTEL_BRAND.checkOut}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-sand flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-wood-medium">
          <p>
            &copy; {new Date().getFullYear()} {HOTEL_BRAND.name}. All rights
            reserved.
          </p>
          <p>{contact.address}</p>
        </div>
      </div>
    </footer>
  );
}
