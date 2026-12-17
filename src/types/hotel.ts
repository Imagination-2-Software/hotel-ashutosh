export interface NavLink {
  label: string;
  href: string;
}

export interface RoomItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  pricePlaceholder: string;
  sizePlaceholder: string;
  occupancyPlaceholder: string;
  amenities: string[];
  imageUrl: string;
  imageAlt: string;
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
