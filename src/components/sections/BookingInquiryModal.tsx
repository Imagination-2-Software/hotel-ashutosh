"use client";

import { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { HOTEL_BRAND } from "@/data/navigation";
import { ROOMS_DATA } from "@/data/rooms";
import { Button } from "@/components/ui/Button";

interface BookingInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingInquiryModal({
  isOpen,
  onClose,
}: BookingInquiryModalProps) {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [preferredSuite, setPreferredSuite] = useState(
    ROOMS_DATA[0]?.name ?? ""
  );
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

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
        }),
      });

      const data = await res.json();
      console.info("[BookingInquiryModal] POST /api/enquiries status:", res.status);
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

  const handleClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-wood-dark/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="bg-ivory border border-sand w-full max-w-lg p-6 sm:p-8 relative shadow-xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close reservation inquiry"
          className="absolute top-4 right-4 p-2 text-wood-medium hover:text-wood-dark cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-gold mx-auto" />
            <h3
              id="booking-modal-title"
              className="font-serif text-3xl font-medium text-wood-dark"
            >
              Enquiry Received
            </h3>
            <p className="text-sm text-wood-medium leading-relaxed">
              Thank you for contacting {HOTEL_BRAND.name}. Our team has received
              your reservation enquiry and will reach out to you shortly.
            </p>
            <div className="pt-2">
              <Button onClick={handleClose}>Return to Page</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                {HOTEL_BRAND.name}
              </p>
              <h3
                id="booking-modal-title"
                className="font-serif text-2xl sm:text-3xl font-medium text-wood-dark"
              >
                Reservation Inquiry
              </h3>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 bg-red-50 border border-red-200 text-red-800 text-sm"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label
                  htmlFor="modal-name"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Full Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-surface border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="modal-phone"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Phone Number
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full bg-surface border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="modal-room"
                className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
              >
                Preferred Suite
              </label>
              <select
                id="modal-room"
                value={preferredSuite}
                onChange={(e) => setPreferredSuite(e.target.value)}
                className="w-full bg-surface border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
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
                  htmlFor="modal-checkin"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Check-In
                </label>
                <input
                  id="modal-checkin"
                  type="date"
                  required
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-surface border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="modal-checkout"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Check-Out
                </label>
                <input
                  id="modal-checkout"
                  type="date"
                  required
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-surface border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
                />
              </div>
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
  );
}
