export const ZONES = [
  { id: "Z01", name: "Padang Atrium", floor: 1, type: "entrance", capacity: 200, wing: "link" },
  { id: "Z02", name: "B1 Concourse & Ticketing", floor: 0, type: "service", capacity: 80, wing: "cityhall" },
  { id: "Z03", name: "DBS Singapore Gallery", floor: 2, type: "exhibition", capacity: 120, wing: "cityhall" },
  { id: "Z04", name: "UOB SEA Gallery", floor: 3, type: "exhibition", capacity: 100, wing: "supremecourt" },
  { id: "Z05", name: "Gallery Store by ABRY", floor: 0, type: "retail", capacity: 40, wing: "cityhall" },
  { id: "Z06", name: "National Kitchen", floor: 2, type: "food", capacity: 60, wing: "cityhall" },
  { id: "Z07", name: "Keppel Centre (Kids)", floor: 1, type: "exhibition", capacity: 150, wing: "cityhall" },
  { id: "Z08", name: "Wu Guanzhong Gallery", floor: 5, type: "exhibition", capacity: 80, wing: "cityhall" },
  { id: "Z09", name: "SingTel Special Exhibition", floor: 3, type: "exhibition", capacity: 100, wing: "cityhall" },
  { id: "Z10", name: "City Hall Chamber", floor: 3, type: "exhibition", capacity: 90, wing: "cityhall" },
  { id: "Z11", name: "Rotunda Dome", floor: 4, type: "exhibition", capacity: 70, wing: "supremecourt" },
  { id: "Z12", name: "Ng Teng Fong Roof Garden", floor: 6, type: "leisure", capacity: 50, wing: "supremecourt" },
  { id: "Z13", name: "Padang Deck", floor: 6, type: "event", capacity: 200, wing: "cityhall" },
  { id: "Z14", name: "City Hall ↔ Supreme Court Link", floor: 3, type: "corridor", capacity: 50, wing: "link" },
  { id: "Z15", name: "Supreme Court Foyer", floor: 1, type: "corridor", capacity: 50, wing: "supremecourt" },
];

export const ZONE_STATS = [
  { id: "Z01", name: "Padang Atrium", type: "entrance", floor: 1, avgDaily: 1369, avgDwell: 1.3, avgPeak: 58 },
  { id: "Z07", name: "Keppel Centre (Kids)", type: "exhibition", floor: 1, avgDaily: 703, avgDwell: 12.4, avgPeak: 31 },
  { id: "Z03", name: "DBS Singapore Gallery", type: "exhibition", floor: 2, avgDaily: 562, avgDwell: 12.6, avgPeak: 26 },
  { id: "Z04", name: "UOB SEA Gallery", type: "exhibition", floor: 3, avgDaily: 472, avgDwell: 12.5, avgPeak: 22 },
  { id: "Z09", name: "SingTel Special Exhibition", type: "exhibition", floor: 3, avgDaily: 470, avgDwell: 12.6, avgPeak: 22 },
  { id: "Z10", name: "City Hall Chamber", type: "exhibition", floor: 3, avgDaily: 412, avgDwell: 12.4, avgPeak: 20 },
  { id: "Z08", name: "Wu Guanzhong Gallery", type: "exhibition", floor: 5, avgDaily: 366, avgDwell: 12.4, avgPeak: 18 },
  { id: "Z11", name: "Rotunda Dome", type: "exhibition", floor: 4, avgDaily: 322, avgDwell: 12.6, avgPeak: 16 },
  { id: "Z02", name: "B1 Concourse & Ticketing", type: "service", floor: 0, avgDaily: 318, avgDwell: 3.0, avgPeak: 16 },
  { id: "Z14", name: "City Hall ↔ Supreme Court Link", type: "corridor", floor: 3, avgDaily: 271, avgDwell: 0.6, avgPeak: 14 },
  { id: "Z15", name: "Supreme Court Foyer", type: "corridor", floor: 1, avgDaily: 269, avgDwell: 0.6, avgPeak: 14 },
  { id: "Z13", name: "Padang Deck", type: "event", floor: 6, avgDaily: 262, avgDwell: 44.9, avgPeak: 14 },
  { id: "Z06", name: "National Kitchen", type: "food", floor: 2, avgDaily: 197, avgDwell: 19.8, avgPeak: 11 },
  { id: "Z05", name: "Gallery Store by ABRY", type: "retail", floor: 0, avgDaily: 109, avgDwell: 6.5, avgPeak: 8 },
  { id: "Z12", name: "Ng Teng Fong Roof Garden", type: "leisure", floor: 6, avgDaily: 99, avgDwell: 10.0, avgPeak: 7 },
];

export const DAILY_TRENDS = [
  { date: "Mar 1", visitors: 7934, dwell: 11.8, weekend: true, dow: "Sun" },
  { date: "Mar 2", visitors: 5562, dwell: 11.7, weekend: false, dow: "Mon" },
  { date: "Mar 3", visitors: 5538, dwell: 11.4, weekend: false, dow: "Tue" },
  { date: "Mar 4", visitors: 5685, dwell: 11.5, weekend: false, dow: "Wed" },
  { date: "Mar 5", visitors: 5415, dwell: 11.3, weekend: false, dow: "Thu" },
  { date: "Mar 6", visitors: 5538, dwell: 11.5, weekend: false, dow: "Fri" },
  { date: "Mar 7", visitors: 7839, dwell: 11.6, weekend: true, dow: "Sat" },
  { date: "Mar 8", visitors: 7903, dwell: 11.5, weekend: true, dow: "Sun" },
  { date: "Mar 9", visitors: 5359, dwell: 11.9, weekend: false, dow: "Mon" },
  { date: "Mar 10", visitors: 5611, dwell: 11.7, weekend: false, dow: "Tue" },
  { date: "Mar 11", visitors: 5422, dwell: 11.5, weekend: false, dow: "Wed" },
  { date: "Mar 12", visitors: 5511, dwell: 11.8, weekend: false, dow: "Thu" },
  { date: "Mar 13", visitors: 5542, dwell: 11.4, weekend: false, dow: "Fri" },
  { date: "Mar 14", visitors: 7846, dwell: 11.4, weekend: true, dow: "Sat" },
  { date: "Mar 15", visitors: 7745, dwell: 11.9, weekend: true, dow: "Sun" },
  { date: "Mar 16", visitors: 5476, dwell: 12.0, weekend: false, dow: "Mon" },
  { date: "Mar 17", visitors: 5533, dwell: 11.6, weekend: false, dow: "Tue" },
  { date: "Mar 18", visitors: 5468, dwell: 11.3, weekend: false, dow: "Wed" },
  { date: "Mar 19", visitors: 5546, dwell: 11.7, weekend: false, dow: "Thu" },
  { date: "Mar 20", visitors: 5484, dwell: 11.3, weekend: false, dow: "Fri" },
  { date: "Mar 21", visitors: 7716, dwell: 11.7, weekend: true, dow: "Sat" },
  { date: "Mar 22", visitors: 7801, dwell: 11.8, weekend: true, dow: "Sun" },
  { date: "Mar 23", visitors: 5629, dwell: 11.9, weekend: false, dow: "Mon" },
  { date: "Mar 24", visitors: 5591, dwell: 11.4, weekend: false, dow: "Tue" },
  { date: "Mar 25", visitors: 5700, dwell: 11.4, weekend: false, dow: "Wed" },
  { date: "Mar 26", visitors: 5539, dwell: 11.4, weekend: false, dow: "Thu" },
  { date: "Mar 27", visitors: 5559, dwell: 11.8, weekend: false, dow: "Fri" },
  { date: "Mar 28", visitors: 7942, dwell: 11.7, weekend: true, dow: "Sat" },
  { date: "Mar 29", visitors: 7706, dwell: 11.5, weekend: true, dow: "Sun" },
  { date: "Mar 30", visitors: 5560, dwell: 11.9, weekend: false, dow: "Mon" },
  { date: "Mar 31", visitors: 5554, dwell: 11.5, weekend: false, dow: "Tue" },
];

export const HOURLY_PATTERN = [
  { hour: "9am", visitors: 19, dwell: 11.6 },
  { hour: "10am", visitors: 39, dwell: 11.7 },
  { hour: "11am", visitors: 60, dwell: 11.7 },
  { hour: "12pm", visitors: 67, dwell: 11.8 },
  { hour: "1pm", visitors: 64, dwell: 11.5 },
  { hour: "2pm", visitors: 57, dwell: 11.5 },
  { hour: "3pm", visitors: 46, dwell: 11.5 },
  { hour: "4pm", visitors: 33, dwell: 11.7 },
  { hour: "5pm", visitors: 19, dwell: 11.6 },
  { hour: "6pm", visitors: 8, dwell: 11.6 },
];

export const FLOOR_SUMMARY = [
  { floor: 0, visitors: 430, avgDwell: 4.5, peakOccupancy: 18, zones: 2, weekend: false, label: "B1" },
  { floor: 1, visitors: 2340, avgDwell: 5.0, peakOccupancy: 42, zones: 3, weekend: false, label: "L1" },
  { floor: 2, visitors: 760, avgDwell: 14.0, peakOccupancy: 22, zones: 2, weekend: false, label: "L2" },
  { floor: 3, visitors: 1160, avgDwell: 10.0, peakOccupancy: 28, zones: 4, weekend: false, label: "L3" },
  { floor: 4, visitors: 322, avgDwell: 12.6, peakOccupancy: 16, zones: 1, weekend: false, label: "L4" },
  { floor: 5, visitors: 366, avgDwell: 12.4, peakOccupancy: 18, zones: 1, weekend: false, label: "L5" },
  { floor: 6, visitors: 361, avgDwell: 27.5, peakOccupancy: 18, zones: 2, weekend: false, label: "L6" },
  { floor: 0, visitors: 600, avgDwell: 4.5, peakOccupancy: 24, zones: 2, weekend: true, label: "B1" },
  { floor: 1, visitors: 3280, avgDwell: 5.1, peakOccupancy: 56, zones: 3, weekend: true, label: "L1" },
  { floor: 2, visitors: 1060, avgDwell: 14.2, peakOccupancy: 30, zones: 2, weekend: true, label: "L2" },
  { floor: 3, visitors: 1630, avgDwell: 10.1, peakOccupancy: 36, zones: 4, weekend: true, label: "L3" },
  { floor: 4, visitors: 450, avgDwell: 12.7, peakOccupancy: 22, zones: 1, weekend: true, label: "L4" },
  { floor: 5, visitors: 510, avgDwell: 12.5, peakOccupancy: 24, zones: 1, weekend: true, label: "L5" },
  { floor: 6, visitors: 500, avgDwell: 27.5, peakOccupancy: 24, zones: 2, weekend: true, label: "L6" },
];

export const TOP_TRANSITIONS = [
  { from: "Padang Atrium", to: "B1 Concourse & Ticketing", count: 4067, dwell: 75 },
  { from: "Padang Atrium", to: "Supreme Court Foyer", count: 3990, dwell: 75 },
  { from: "Supreme Court Foyer", to: "Padang Atrium", count: 2143, dwell: 37 },
  { from: "Gallery Store by ABRY", to: "Padang Atrium", count: 1579, dwell: 540 },
  { from: "B1 Concourse & Ticketing", to: "DBS Singapore Gallery", count: 1552, dwell: 181 },
  { from: "B1 Concourse & Ticketing", to: "Keppel Centre (Kids)", count: 1531, dwell: 182 },
  { from: "B1 Concourse & Ticketing", to: "UOB SEA Gallery", count: 1487, dwell: 181 },
  { from: "DBS Singapore Gallery", to: "National Kitchen", count: 1103, dwell: 1034 },
  { from: "UOB SEA Gallery", to: "City Hall ↔ Supreme Court Link", count: 889, dwell: 1022 },
  { from: "City Hall ↔ Supreme Court Link", to: "Rotunda Dome", count: 881, dwell: 37 },
  { from: "City Hall ↔ Supreme Court Link", to: "SingTel Special Exhibition", count: 875, dwell: 37 },
  { from: "DBS Singapore Gallery", to: "City Hall ↔ Supreme Court Link", count: 872, dwell: 1073 },
  { from: "City Hall ↔ Supreme Court Link", to: "UOB SEA Gallery", count: 865, dwell: 36 },
  { from: "Keppel Centre (Kids)", to: "DBS Singapore Gallery", count: 847, dwell: 38 },
  { from: "SingTel Special Exhibition", to: "Wu Guanzhong Gallery", count: 842, dwell: 1065 },
  { from: "UOB SEA Gallery", to: "SingTel Special Exhibition", count: 841, dwell: 1064 },
  { from: "SingTel Special Exhibition", to: "UOB SEA Gallery", count: 834, dwell: 1044 },
  { from: "Rotunda Dome", to: "Wu Guanzhong Gallery", count: 826, dwell: 37 },
  { from: "Wu Guanzhong Gallery", to: "Ng Teng Fong Roof Garden", count: 821, dwell: 37 },
  { from: "Ng Teng Fong Roof Garden", to: "Padang Deck", count: 802, dwell: 37 },
];

export const TOP_JOURNEYS = [
  { path: "Atrium → Ticketing → DBS Gallery → Link Bridge", visitors: 75, dwell: 21.6, duration: 23.4, zones: 4 },
  { path: "Atrium → Ticketing → DBS Gallery", visitors: 64, dwell: 22.1, duration: 23.3, zones: 3 },
  { path: "Atrium → Ticketing → DBS Gallery → UOB SEA", visitors: 60, dwell: 37.0, duration: 38.7, zones: 4 },
  { path: "Atrium → Ticketing → DBS Gallery → Gallery Store", visitors: 60, dwell: 30.2, duration: 32.0, zones: 4 },
  { path: "Atrium → Ticketing → UOB SEA Gallery", visitors: 59, dwell: 21.4, duration: 22.6, zones: 3 },
  { path: "Atrium → Keppel Centre → DBS Gallery", visitors: 57, dwell: 4.8, duration: 5.9, zones: 3 },
  { path: "Atrium → Ticketing → UOB SEA → Rotunda", visitors: 57, dwell: 22.1, duration: 23.8, zones: 4 },
  { path: "Atrium → Ticketing → UOB SEA → Wu Guanzhong", visitors: 52, dwell: 40.9, duration: 42.4, zones: 4 },
  { path: "Atrium → Ticketing → DBS Gallery → Nat'l Kitchen", visitors: 46, dwell: 29.2, duration: 30.9, zones: 4 },
  { path: "Atrium → DBS Gallery → Link → Roof Garden", visitors: 42, dwell: 51.2, duration: 52.9, zones: 4 },
];

export const ZONE_TYPE_COLORS: Record<string, string> = {
  entrance: "#6366f1",
  service: "#8b5cf6",
  exhibition: "#0ea5e9",
  food: "#f97316",
  retail: "#10b981",
  corridor: "#94a3b8",
  leisure: "#eab308",
  event: "#ef4444",
};

export const ZONE_TYPE_LABELS: Record<string, string> = {
  entrance: "Entrance",
  service: "Service",
  exhibition: "Exhibition",
  food: "Food & Drink",
  retail: "Retail",
  corridor: "Corridor",
  leisure: "Leisure",
  event: "Event Space",
};

export const FLOOR_LABELS: Record<number, string> = {
  0: "Basement 1",
  1: "Level 1",
  2: "Level 2",
  3: "Level 3",
  4: "Level 4",
  5: "Level 5",
  6: "Level 6 / Rooftop",
};

export type FloorPlanRoom = {
  id: string;
  name: string;
  shortName: string;
  x: number;
  y: number;
  w: number;
  h: number;
  type: string;
  wing: "cityhall" | "supremecourt" | "link";
};

export const FLOOR_PLAN_ROOMS: Record<number, FloorPlanRoom[]> = {
  0: [
    { id: "Z02", name: "B1 Concourse & Ticketing", shortName: "Ticketing", x: 60, y: 40, w: 180, h: 80, type: "service", wing: "cityhall" },
    { id: "Z05", name: "Gallery Store by ABRY", shortName: "Gallery Store", x: 260, y: 40, w: 140, h: 80, type: "retail", wing: "cityhall" },
  ],
  1: [
    { id: "Z01", name: "Padang Atrium", shortName: "Padang Atrium", x: 180, y: 20, w: 160, h: 100, type: "entrance", wing: "link" },
    { id: "Z07", name: "Keppel Centre (Kids)", shortName: "Keppel Centre", x: 30, y: 30, w: 130, h: 80, type: "exhibition", wing: "cityhall" },
    { id: "Z15", name: "Supreme Court Foyer", shortName: "SC Foyer", x: 360, y: 30, w: 130, h: 80, type: "corridor", wing: "supremecourt" },
  ],
  2: [
    { id: "Z03", name: "DBS Singapore Gallery", shortName: "DBS Gallery", x: 30, y: 20, w: 200, h: 100, type: "exhibition", wing: "cityhall" },
    { id: "Z06", name: "National Kitchen", shortName: "Nat'l Kitchen", x: 250, y: 40, w: 120, h: 60, type: "food", wing: "cityhall" },
  ],
  3: [
    { id: "Z10", name: "City Hall Chamber", shortName: "City Hall Chamber", x: 30, y: 20, w: 140, h: 80, type: "exhibition", wing: "cityhall" },
    { id: "Z09", name: "SingTel Special Exhibition", shortName: "SingTel Gallery", x: 30, y: 110, w: 140, h: 70, type: "exhibition", wing: "cityhall" },
    { id: "Z14", name: "Link Bridge", shortName: "Link Bridge", x: 190, y: 50, w: 120, h: 40, type: "corridor", wing: "link" },
    { id: "Z04", name: "UOB SEA Gallery", shortName: "UOB SEA Gallery", x: 330, y: 20, w: 160, h: 160, type: "exhibition", wing: "supremecourt" },
  ],
  4: [
    { id: "Z11", name: "Rotunda Dome", shortName: "Rotunda Dome", x: 330, y: 30, w: 160, h: 120, type: "exhibition", wing: "supremecourt" },
  ],
  5: [
    { id: "Z08", name: "Wu Guanzhong Gallery", shortName: "Wu Guanzhong", x: 60, y: 30, w: 200, h: 100, type: "exhibition", wing: "cityhall" },
  ],
  6: [
    { id: "Z13", name: "Padang Deck", shortName: "Padang Deck", x: 30, y: 20, w: 180, h: 100, type: "event", wing: "cityhall" },
    { id: "Z12", name: "Ng Teng Fong Roof Garden", shortName: "Roof Garden", x: 300, y: 20, w: 180, h: 100, type: "leisure", wing: "supremecourt" },
  ],
};

export const JOURNEY_FLOWS = [
  {
    label: "Art Lover Route",
    description: "Main galleries circuit through both wings",
    stops: ["Z01", "Z02", "Z03", "Z14", "Z04", "Z11", "Z08"],
    visitors: 312,
    color: "#6366f1",
  },
  {
    label: "Family Route",
    description: "Keppel Centre + kid-friendly galleries",
    stops: ["Z01", "Z07", "Z03", "Z06", "Z05"],
    visitors: 245,
    color: "#0ea5e9",
  },
  {
    label: "Full Explorer",
    description: "Every level including rooftop",
    stops: ["Z01", "Z02", "Z03", "Z14", "Z04", "Z11", "Z08", "Z12", "Z13"],
    visitors: 178,
    color: "#10b981",
  },
  {
    label: "Quick Visit",
    description: "DBS Gallery + store exit",
    stops: ["Z01", "Z02", "Z03", "Z05", "Z01"],
    visitors: 156,
    color: "#f97316",
  },
  {
    label: "Supreme Court Focus",
    description: "UOB SEA Gallery + Rotunda Dome loop",
    stops: ["Z01", "Z15", "Z04", "Z11", "Z14", "Z10"],
    visitors: 134,
    color: "#a78bfa",
  },
];
