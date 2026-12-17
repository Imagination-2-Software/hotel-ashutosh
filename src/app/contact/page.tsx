import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HOTEL_BRAND } from "@/data/navigation";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-36 md:pt-44 pb-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-wood-dark">
              Contact {HOTEL_BRAND.name}
            </h1>
            <p className="text-sm text-wood-medium">
              {HOTEL_BRAND.location}
            </p>
          </div>

          <div className="bg-surface border border-sand p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs uppercase tracking-widest text-wood-dark font-semibold mb-1">
                  Address
                </h2>
                <p className="text-sm text-wood-medium">
                  {HOTEL_BRAND.addressPlaceholder}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs uppercase tracking-widest text-wood-dark font-semibold mb-1">
                  Phone
                </h2>
                <p className="text-sm text-wood-medium">
                  {HOTEL_BRAND.phonePlaceholder}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs uppercase tracking-widest text-wood-dark font-semibold mb-1">
                  Email
                </h2>
                <p className="text-sm text-wood-medium">
                  {HOTEL_BRAND.emailPlaceholder}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs uppercase tracking-widest text-wood-dark font-semibold mb-1">
                  Timings
                </h2>
                <p className="text-sm text-wood-medium">
                  Check-In: {HOTEL_BRAND.checkInPlaceholder} &bull; Check-Out:{" "}
                  {HOTEL_BRAND.checkOutPlaceholder}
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
