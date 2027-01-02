import { RoomItem } from "@/types/hotel";

export const ROOMS_DATA: RoomItem[] = [
  {
    id: "kashi-heritage-room",
    slug: "classic-room",
    name: "Classic Room",
    category: "CLASSIC ROOM",
    tagline:
      "A comfortable retreat featuring elegant interiors, soft ambient lighting, and cozy bedding.",
    pricePlaceholder: "Available on inquiry",
    sizePlaceholder: "Signature",
    occupancyPlaceholder: "2 Guests",
    amenities: [
      "Free Wi-Fi",
      "Wardrobe (Almirah)",
      "Dressing Mirror",
      "Geyser",
      "Air Conditioning",
      "Room Service",
      "Double Bed",
    ],
    imageUrl: "/images/ashutosh-room.webp",
    imageAlt: "Elegant bedroom at Hotel Aashutosh",
    galleryImages: [
      {
        src: "/images/ashutosh-room.webp",
        alt: "Classic Room bedroom at Hotel Aashutosh",
      },
      {
        src: "/images/ashutosh-classic-room-3.webp",
        alt: "Classic Room ambient lighting and attached bath entrance at Hotel Aashutosh",
      },
    ],
  },
  {
    id: "ganga-view-suite",
    slug: "deluxe-room",
    name: "Deluxe Room",
    category: "DELUXE ROOM",
    tagline:
      "Experience refined comfort with elegant interiors, warm ambient lighting, and plush bedding.",
    pricePlaceholder: "Available on inquiry",
    sizePlaceholder: "Suite",
    occupancyPlaceholder: "2–3 Guests",
    amenities: [
      "Free Wi-Fi",
      "Wardrobe (Almirah)",
      "Dressing Mirror",
      "Geyser",
      "Air Conditioning",
      "Room Service",
      "Double Bed",
    ],
    imageUrl: "/images/ashutosh-deluxe-room.webp",
    imageAlt: "Deluxe Room at Hotel Aashutosh",
    galleryImages: [
      {
        src: "/images/ashutosh-deluxe-room.webp",
        alt: "Deluxe Room bedroom at Hotel Aashutosh",
      },
      {
        src: "/images/ashutosh-classic-room-2.webp",
        alt: "Deluxe Room interior and wardrobe view at Hotel Aashutosh",
      },
    ],
  },
];
