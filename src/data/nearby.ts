export interface NearbyPlace {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  mapsUrl: string;
}

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    id: "sankat-mochan",
    name: "Sankat Mochan Hanuman Temple",
    description:
      "A renowned Hanuman temple in Varanasi, visited by devotees seeking peace and blessings.",
    imageUrl: "/images/sankat-mochan-temple.jpg",
    imageAlt: "Sankat Mochan Hanuman Temple entrance in Varanasi",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sankat+Mochan+Hanuman+Temple+Varanasi",
  },
  {
    id: "durga-kund",
    name: "Durga Kund Temple",
    description:
      "A historic temple dedicated to Goddess Durga, known for its distinctive red architecture and sacred pond.",
    imageUrl: "/images/durga-kund-temple.jpg",
    imageAlt: "Durga Kund Temple and sacred pond illuminated in Varanasi",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Durga+Kund+Temple+Varanasi",
  },
  {
    id: "godowlia-chauraha",
    name: "Godowlia Chauraha",
    description:
      "One of Varanasi's lively central market areas, offering a glimpse of the city's local shopping streets and everyday life.",
    imageUrl: "/images/godowlia-chauraha.jpg",
    imageAlt: "Godowlia Chauraha street in Varanasi at dusk",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Godowlia+Chauraha+Varanasi",
  },
  {
    id: "kaal-bhairav",
    name: "Kaal Bhairav Temple",
    description:
      "An important temple dedicated to Kaal Bhairav, traditionally revered as the guardian deity of Kashi.",
    imageUrl: "/images/kaal-bhairav-temple.jpg",
    imageAlt: "Baba Shri Kaal Bhairav Nath Temple entrance in Varanasi",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kaal+Bhairav+Temple+Varanasi",
  },
  {
    id: "assi-ghat",
    name: "Assi Ghat",
    description:
      "One of Varanasi's most beloved riverfront spots, known for its peaceful sunrise atmosphere, Subah-e-Banaras and beautiful views of the Ganga.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Assi_Ghat_Varanasi_morning_Aarti.jpg?width=1200",
    imageAlt: "Assi Ghat morning sunrise and Subah-e-Banaras in Varanasi",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Assi+Ghat+Varanasi",
  },
  {
    id: "dashashwamedh-ghat",
    name: "Dashashwamedh Ghat",
    description:
      "Famous for its grand evening Ganga Aarti, this iconic ghat offers visitors a memorable glimpse into the spiritual traditions of Kashi.",
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Evening_Ganga_Aarti_at_Dashashwamedh_Ghat.JPG?width=1200",
    imageAlt: "Evening Ganga Aarti at Dashashwamedh Ghat in Varanasi",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Dashashwamedh+Ghat+Varanasi",
  },
  {
    id: "maa-annapurna-temple",
    name: "Maa Annapurna Temple",
    description:
      "A revered temple dedicated to Goddess Annapurna, symbolising nourishment and abundance, located near Kashi Vishwanath Temple.",
    imageUrl: "/images/maa-annapurna-temple.jpg",
    imageAlt: "Maa Annapurna Temple entrance in Varanasi",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Maa+Annapurna+Temple+Varanasi",
  },
];
