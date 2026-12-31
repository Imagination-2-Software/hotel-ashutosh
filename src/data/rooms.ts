import { RoomItem } from "@/types/hotel";

export const ROOMS_DATA: RoomItem[] = [
  {
    id: "kashi-heritage-room",
    name: "Classic Room",
    category: "CLASSIC ROOM",
    tagline:
      "A comfortable retreat featuring elegant interiors, soft ambient lighting, and cozy bedding.",
    pricePlaceholder: "Available on inquiry",
    sizePlaceholder: "Signature",
    occupancyPlaceholder: "2 Guests",
    amenities: [
      "Handcrafted Timber Furnishings",
      "Serene Courtyard View",
      "Thoughtful Comforts",
    ],
    imageUrl: "/images/ashutosh-room.webp",
    imageAlt: "Elegant bedroom at Hotel Ashutosh",
  },
  {
    id: "ganga-view-suite",
    name: "Deluxe Room",
    category: "DELUXE ROOM",
    tagline:
      "Experience refined comfort with elegant interiors, warm ambient lighting, and plush bedding.",
    pricePlaceholder: "Available on inquiry",
    sizePlaceholder: "Suite",
    occupancyPlaceholder: "2–3 Guests",
    amenities: [
      "Spacious Living & Lounge Area",
      "Warm Ivory & Gold Interiors",
      "Attentive Guest Care",
    ],
    imageUrl: "/images/ashutosh-deluxe-room.webp",
    imageAlt: "Deluxe Room at Hotel Ashutosh",
  },
];
