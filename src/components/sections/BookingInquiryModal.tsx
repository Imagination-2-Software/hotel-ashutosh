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
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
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
              Inquiry Received
            </h3>
            <p className="text-sm text-wood-medium leading-relaxed">
              Thank you for your interest in {HOTEL_BRAND.name}. This is a
              frontend UI preview — no backend reservation has been submitted.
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
                className="w-full bg-surface border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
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
                  htmlFor="modal-checkin"
                  className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
                >
                  Check-In
                </label>
                <input
                  id="modal-checkin"
                  type="date"
                  required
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
                  className="w-full bg-surface border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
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
  );
}
