export interface FacilityCandidate {
  id: string;
  name: string;
  iconName:
    | "clock"
    | "compass"
    | "flame"
    | "cctv"
    | "wifi"
    | "tv"
    | "wind"
    | "bell";
}

// Candidate amenities for Hotel Aashutosh (8 items for 4x2 desktop grid).
// Confirm actual property availability before publishing live.
export const FACILITIES_DATA: FacilityCandidate[] = [
  { id: "wifi", name: "Free Wi-Fi", iconName: "wifi" },
  { id: "checkin", name: "24/7 Check-in", iconName: "clock" },
  { id: "geyser", name: "Geyser", iconName: "flame" },
  { id: "ac", name: "Air Conditioning", iconName: "wind" },
  { id: "room-service", name: "Room Service", iconName: "bell" },
  { id: "tv", name: "LED TV", iconName: "tv" },
  { id: "travel", name: "Travel Consultancy", iconName: "compass" },
  { id: "cctv", name: "CCTV", iconName: "cctv" },
];
