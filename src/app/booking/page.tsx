"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HOTEL_BRAND } from "@/data/navigation";
import { ROOMS_DATA } from "@/data/rooms";
import { Button } from "@/components/ui/Button";

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-36 md:pt-44 pb-20 bg-ivory">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <div className="bg-surface border border-sand p-8 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-gold mx-auto" />
                <h1 className="font-serif text-3xl font-medium text-wood-dark">
                  Inquiry Received
                </h1>
                <p className="text-sm text-wood-medium">
                  Thank you for your interest in {HOTEL_BRAND.name}. This is a
                  frontend UI preview — no backend reservation has been
                  submitted.
                </p>
                <Button onClick={() => setSubmitted(false)}>
                  New Inquiry
                </Button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
                    {HOTEL_BRAND.name}
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-medium text-wood-dark">
                    Reservation Inquiry
                  </h1>
                </div>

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
                    className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                  >
                    {ROOMS_DATA.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} ({room.pricePlaceholder})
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
                      className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <Button type="submit" size="md" className="w-full">
                  Submit Inquiry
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
