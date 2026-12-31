"use client";

import { useState } from "react";
import { CheckCircle2, Users, Minus, Plus } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HOTEL_BRAND } from "@/data/navigation";
import { ROOMS_DATA } from "@/data/rooms";
import { Button } from "@/components/ui/Button";

export default function BookingPage() {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [preferredSuite, setPreferredSuite] = useState(() => {
    if (typeof window !== "undefined") {
      const roomParam = new URLSearchParams(window.location.search).get("room");
      if (roomParam && ROOMS_DATA.some((r) => r.name === roomParam)) {
        return roomParam;
      }
    }
    return ROOMS_DATA[0]?.name ?? "";
  });
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          phone_number: phoneNumber,
          preferred_suite: preferredSuite,
          check_in: checkIn,
          check_out: checkOut,
          guest_count: guestCount,
          additional_requirements: additionalRequirements,
        }),
      });

      const data = await res.json();
      console.info("[BookingPage] POST /api/enquiries status:", res.status);
      if (!res.ok) {
        setError(data.error ?? "Unable to submit your enquiry.");
        return;
      }

      setSubmitted(true);
      setFullName("");
      setPhoneNumber("");
      setCheckIn("");
      setCheckOut("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16 md:pt-24 pb-20 bg-ivory">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <div className="bg-surface border border-sand p-8 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-gold mx-auto" />
                <h1 className="font-serif text-3xl font-medium text-wood-dark">
                  Enquiry Received
                </h1>
                <p className="text-sm text-wood-medium leading-relaxed">
                  Thank you for contacting {HOTEL_BRAND.name}. Our team has
                  received your reservation enquiry and will reach out to you
                  shortly.
                </p>
                <Button onClick={() => setSubmitted(false)}>
                  New Enquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
                    {HOTEL_BRAND.name}
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-medium text-wood-dark">
                    Reservation Inquiry
                  </h1>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 bg-red-50 border border-red-200 text-red-800 text-sm"
                  >
                    {error}
                  </div>
                )}

                <div className="space-y-1">
                  <label
                    htmlFor="book-name"
                    className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                  >
                    Full Name
                  </label>
                  <input
                    id="book-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="book-phone"
                    className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                  >
                    Phone Number
                  </label>
                  <input
                    id="book-phone"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="book-room"
                    className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                  >
                    Preferred Suite
                  </label>
                  <select
                    id="book-room"
                    value={preferredSuite}
                    onChange={(e) => setPreferredSuite(e.target.value)}
                    className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                  >
                    {ROOMS_DATA.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label
                      htmlFor="book-checkin"
                      className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                    >
                      Check-In
                    </label>
                    <input
                      id="book-checkin"
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="book-checkout"
                      className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                    >
                      Check-Out
                    </label>
                    <input
                      id="book-checkout"
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="book-guests"
                    className="text-xs uppercase tracking-widest text-wood-medium font-semibold flex items-center gap-1.5"
                  >
                    <Users className="w-3.5 h-3.5 text-gold" />
                    <span>Number of Guests</span>
                  </label>
                  <div className="flex items-center justify-between bg-ivory border border-sand px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                      disabled={guestCount <= 1}
                      aria-label="Decrease number of guests"
                      className="p-1.5 text-wood-dark hover:text-gold disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span
                      id="book-guests"
                      className="text-sm font-medium text-wood-dark"
                    >
                      {guestCount} {guestCount === 1 ? "Guest" : "Guests"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.min(20, c + 1))}
                      disabled={guestCount >= 20}
                      aria-label="Increase number of guests"
                      className="p-1.5 text-wood-dark hover:text-gold disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="book-requirements"
                    className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                  >
                    Additional Requirements (Optional)
                  </label>
                  <textarea
                    id="book-requirements"
                    rows={3}
                    maxLength={500}
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                    placeholder="Extra bedding, early check-in, special requests, etc."
                    className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold resize-y"
                  />
                </div>

                <Button
                  type="submit"
                  size="md"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
