import { ExperienceItem, TestimonialItem } from "@/types/hotel";

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "dawn-ganga-boat",
    title: "Assi Ghat & Subah-e-Banaras",
    subtitle: "Sacred Riverfront",
    durationPlaceholder: "Morning • Sunrise",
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
    durationPlaceholder: "Evening • Dusk",
    description:
      "Witness the mesmerizing ritual of lamps, incense, and chants at Dashashwamedh Ghat.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Evening_Ganga_Aarti_at_Dashashwamedh_Ghat.JPG?width=1200",
    imageAlt: "Evening Ganga Aarti at Dashashwamedh Ghat, Varanasi",
  },
  {
    id: "banarasi-silk-walk",
    title: "Kashi Vishwanath & Heritage Walk",
    subtitle: "Old Kashi & Temples",
    durationPlaceholder: "Morning Walk",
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
    guestName: "Aarav Sharma",
    originPlaceholder: "Delhi",
    stayTypePlaceholder: "Ganga View Suite",
    quote:
      "A calm and welcoming stay in the heart of Varanasi. The rooms were spotless, and the peaceful atmosphere made our family visit truly memorable.",
  },
  {
    id: "review-2",
    guestName: "Eleanor Vance",
    originPlaceholder: "London",
    stayTypePlaceholder: "Kashi Heritage Room",
    quote:
      "Thoughtful hospitality and warm interiors. Returning to such a quiet, comfortable room after exploring the ghats was wonderful.",
  },
  {
    id: "review-3",
    guestName: "Meera Kulkarni",
    originPlaceholder: "Mumbai",
    stayTypePlaceholder: "Ganga View Suite",
    quote:
      "Clean rooms, courteous staff, and a very convenient location for visiting Kashi Vishwanath Temple and Dashashwamedh Ghat.",
  },
];
