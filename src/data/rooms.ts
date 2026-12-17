import { RoomItem } from "@/types/hotel";

export const ROOMS_DATA: RoomItem[] = [
  {
    id: "kashi-heritage-room",
    name: "Kashi Heritage Room",
    category: "Signature Room",
    tagline: "Warm timber accents and serene courtyard views.",
    pricePlaceholder: "Available on inquiry",
    sizePlaceholder: "Signature",
    occupancyPlaceholder: "2 Guests",
    amenities: [
      "Handcrafted Timber Furnishings",
      "Serene Courtyard View",
      "Thoughtful Comforts",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Warm luxury hotel room with timber accents and soft lighting",
  },
  {
    id: "ganga-view-suite",
    name: "Ganga View Suite",
    category: "Luxury Suite",
    tagline: "Expansive living space overlooking the sacred riverfront.",
    pricePlaceholder: "Available on inquiry",
    sizePlaceholder: "Suite",
    occupancyPlaceholder: "2–3 Guests",
    amenities: [
      "Spacious Living & Lounge Area",
      "Warm Ivory & Gold Interiors",
      "Attentive Guest Care",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Spacious luxury suite with warm beige tones and antique gold details",
  },
];
