import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HOTEL_BRAND } from "@/data/navigation";
import { getContactSettings } from "@/lib/contact-settings";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getContactSettings();
  const phoneHref = `tel:${settings.phone.replace(/\s+/g, "")}`;
  const emailHref = `mailto:${settings.email}`;

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 md:pt-28 pb-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-wood-dark">
              Contact {HOTEL_BRAND.name}
            </h1>
            <p className="text-sm text-wood-medium">{settings.address}</p>
          </div>

          <div className="bg-surface border border-sand p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-xs uppercase tracking-widest text-wood-dark font-semibold">
                  Location
                </h2>
                <p className="text-sm text-wood-medium">{settings.address}</p>
                <a
                  href={settings.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold hover:underline pt-1"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs uppercase tracking-widest text-wood-dark font-semibold mb-1">
                  Phone
                </h2>
                <a
                  href={phoneHref}
                  className="text-sm text-wood-medium hover:text-gold transition-colors"
                >
                  {settings.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs uppercase tracking-widest text-wood-dark font-semibold mb-1">
                  Email
                </h2>
                <a
                  href={emailHref}
                  className="text-sm text-wood-medium hover:text-gold transition-colors"
                >
                  {settings.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs uppercase tracking-widest text-wood-dark font-semibold mb-1">
                  Check-In &amp; Check-Out
                </h2>
                <p className="text-sm text-wood-medium">
                  {HOTEL_BRAND.timingsNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
