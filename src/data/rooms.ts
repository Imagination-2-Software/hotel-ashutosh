import { RoomItem } from "@/types/hotel";

export const ROOMS_DATA: RoomItem[] = [
  {
    id: "kashi-heritage-room",
    name: "Kashi Heritage Room",
    category: "Signature Room",
    tagline: "Warm timber accents and serene courtyard views.",
    pricePlaceholder: "[Placeholder: ₹X,XXX / night]",
    sizePlaceholder: "[Placeholder: XXX sq. ft.]",
    occupancyPlaceholder: "[Placeholder: 2 Guests]",
    amenities: [
      "[Placeholder: Handcrafted Teak Furnishings]",
      "[Placeholder: Private Balcony / Courtyard View]",
      "[Placeholder: Curated Artisanal Bath Amenities]",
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
    pricePlaceholder: "[Placeholder: ₹XX,XXX / night]",
    sizePlaceholder: "[Placeholder: XXX sq. ft.]",
    occupancyPlaceholder: "[Placeholder: 2–3 Guests]",
    amenities: [
      "[Placeholder: Panoramic River / Ghat Vista]",
      "[Placeholder: Separate Living & Lounge Area]",
      "[Placeholder: Dedicated Butler Service]",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Spacious luxury suite with warm beige tones and antique gold details",
  },
];
