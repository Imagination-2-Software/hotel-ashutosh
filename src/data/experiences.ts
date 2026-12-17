import { ExperienceItem, TestimonialItem } from "@/types/hotel";

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "dawn-ganga-boat",
    title: "Assi Ghat & Subah-e-Banaras",
    subtitle: "Sacred Riverfront",
    durationPlaceholder: "[Placeholder: 2 Hours • Sunrise]",
    description:
      "Experience the serene morning Aarti and classical ragas at Assi Ghat as golden sunlight awakens the Ganga.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Assi_Ghat_Varanasi_morning_Aarti.jpg?width=1200",
    imageAlt: "Morning Aarti at Assi Ghat in Varanasi",
  },
  {
    id: "sandhya-ganga-aarti",
    title: "Evening Ganga Aarti",
    subtitle: "Dashashwamedh Ghat",
    durationPlaceholder: "[Placeholder: 1.5 Hours • Dusk]",
    description:
      "Witness the mesmerizing ritual of lamps, incense, and chants at Dashashwamedh Ghat with concierge-arranged seating.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Evening_Ganga_Aarti_at_Dashashwamedh_Ghat.JPG?width=1200",
    imageAlt: "Evening Ganga Aarti at Dashashwamedh Ghat, Varanasi",
  },
  {
    id: "banarasi-silk-walk",
    title: "Kashi Vishwanath & Heritage Walk",
    subtitle: "Old Kashi & Temples",
    durationPlaceholder: "[Placeholder: 3 Hours • Morning]",
    description:
      "Explore the sacred Kashi Vishwanath corridor, centuries-old lanes, and master Banarasi handloom ateliers.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Kashi_Vishwanath_temple.jpg?width=1200",
    imageAlt: "Kashi Vishwanath Temple in Varanasi",
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "review-1",
    guestName: "[Placeholder: Guest Name 1]",
    originPlaceholder: "[Placeholder: New Delhi, India]",
    stayTypePlaceholder: "[Placeholder: Ganga View Suite]",
    quote:
      "[Placeholder: Verified guest review highlighting the tranquil ambiance, attentive hospitality, and proximity to the ghats of Varanasi.]",
  },
  {
    id: "review-2",
    guestName: "[Placeholder: Guest Name 2]",
    originPlaceholder: "[Placeholder: London, UK]",
    stayTypePlaceholder: "[Placeholder: Kashi Heritage Room]",
    quote:
      "[Placeholder: Verified guest review sharing their experience of the dawn boat ride, Sattvic dining, and warm luxury interiors.]",
  },
  {
    id: "review-3",
    guestName: "[Placeholder: Guest Name 3]",
    originPlaceholder: "[Placeholder: Mumbai, India]",
    stayTypePlaceholder: "[Placeholder: Banaras Royal Pavilion]",
    quote:
      "[Placeholder: Verified guest review praising the bespoke concierge service and timeless Kashi charm at Hotel Ashutosh.]",
  },
];
