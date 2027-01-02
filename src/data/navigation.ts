import { NavLink } from "@/types/hotel";

export const HOTEL_BRAND = {
  name: "HOTEL AASHUTOSH",
  tagline: "Experience the Timeless Charm of Kashi.",
  location: "Varanasi, Uttar Pradesh, India",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  email: "hello@hotelashutosh.com",
  emailHref: "mailto:hello@hotelashutosh.com",
  checkIn: "2:00 PM",
  checkOut: "11:00 AM",
  timingsNote: "Please contact the hotel for check-in and check-out timings.",
};

export const NAV_LINKS: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Nearby Places", href: "/nearby-places" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];
