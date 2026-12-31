export interface NavLink {
  label: string;
  href: string;
}

export interface RoomItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  pricePlaceholder: string;
  sizePlaceholder: string;
  occupancyPlaceholder: string;
  amenities: string[];
  imageUrl: string;
  imageAlt: string;
  galleryImages: {
    src: string;
    alt: string;
  }[];
}

export interface DiningHighlight {
  id: string;
  name: string;
  cuisine: string;
  timingPlaceholder: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  durationPlaceholder: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  originPlaceholder: string;
  stayTypePlaceholder: string;
  quote: string;
}
