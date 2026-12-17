import { NavLink } from "@/types/hotel";

export const HOTEL_BRAND = {
  name: "HOTEL ASHUTOSH",
  tagline: "Experience the Timeless Charm of Kashi.",
  location: "Varanasi, Uttar Pradesh",
  addressPlaceholder: "[Placeholder: Street Address, Near Dashashwamedh / Assi Ghat, Varanasi, UP 221001]",
  phonePlaceholder: "[Placeholder: +91 542 XXX XXXX]",
  emailPlaceholder: "[Placeholder: reservations@hotelashutosh.com]",
  checkInPlaceholder: "[Placeholder: 2:00 PM]",
  checkOutPlaceholder: "[Placeholder: 11:00 AM]",
};

export const NAV_LINKS: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];
