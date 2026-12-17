export interface FacilityCandidate {
  id: string;
  name: string;
  iconName:
    | "clock"
    | "car"
    | "arrowUpDown"
    | "cctv"
    | "wifi"
    | "tv"
    | "wind"
    | "bell"
    | "utensils"
    | "snowflake";
}

// Candidate amenities for Hotel Ashutosh (8 items for 4x2 desktop grid).
// Confirm actual property availability before publishing live.
export const FACILITIES_DATA: FacilityCandidate[] = [
  { id: "wifi", name: "Free Wi-Fi", iconName: "wifi" },
  { id: "checkin", name: "24/7 Check-in", iconName: "clock" },
  { id: "parking", name: "Parking", iconName: "car" },
  { id: "ac", name: "Air Conditioning", iconName: "wind" },
  { id: "room-service", name: "Room Service", iconName: "bell" },
  { id: "tv", name: "LED TV", iconName: "tv" },
  { id: "lift", name: "Lift", iconName: "arrowUpDown" },
  { id: "cctv", name: "CCTV", iconName: "cctv" },
];
