"use client";

import { useState } from "react";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeritageStory } from "@/components/sections/HeritageStory";
import { RoomsShowcase } from "@/components/sections/RoomsShowcase";
import { DiningPreview } from "@/components/sections/DiningPreview";
import { BanquetCelebrations } from "@/components/sections/BanquetCelebrations";
import { HotelAmenities } from "@/components/sections/HotelAmenities";
import { VaranasiExperiences } from "@/components/sections/VaranasiExperiences";
import { GallerySection } from "@/components/sections/GallerySection";
import { Testimonials } from "@/components/sections/Testimonials";
import { LocationCTA } from "@/components/sections/LocationCTA";
import { BookingInquiryModal } from "@/components/sections/BookingInquiryModal";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <SmoothScroll>
      <Navbar transparentOnTop />
      <main className="flex-1">
        <HeroSection />
        <HeritageStory />
        <RoomsShowcase />
        <DiningPreview />
        <BanquetCelebrations />
        <HotelAmenities />
        <VaranasiExperiences />
        <GallerySection mode="home" />
        <Testimonials />
        <LocationCTA onOpenBooking={() => setBookingOpen(true)} />
      </main>
      <Footer />
      <BookingInquiryModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </SmoothScroll>
  );
}
