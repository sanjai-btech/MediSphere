export type Status = "safe" | "warning" | "critical";

export const statusColor: Record<Status, string> = {
  safe: "var(--safe)",
  warning: "var(--warning)",
  critical: "var(--critical)",
};

export const hospitals = [
  {
    id: "apollo",
    name: "Apollo OMR",
    beds: 42,
    icu: 3,
    doctors: 88,
    level: "Critical" as const,
    status: "critical" as Status,
    score: 72,
    x: 68,
    y: 62,
  },
  {
    id: "kauvery",
    name: "Kauvery",
    beds: 156,
    icu: 28,
    doctors: 64,
    level: "Normal" as const,
    status: "safe" as Status,
    score: 95,
    x: 34,
    y: 44,
  },
  {
    id: "mgm",
    name: "MGM",
    beds: 98,
    icu: 14,
    doctors: 51,
    level: "Moderate" as const,
    status: "warning" as Status,
    score: 83,
    x: 52,
    y: 28,
  },
  {
    id: "sims",
    name: "SIMS",
    beds: 122,
    icu: 21,
    doctors: 57,
    level: "Normal" as const,
    status: "safe" as Status,
    score: 91,
    x: 26,
    y: 72,
  },
  {
    id: "govt",
    name: "Government Hospital Chennai",
    beds: 31,
    icu: 2,
    doctors: 112,
    level: "Critical" as const,
    status: "critical" as Status,
    score: 68,
    x: 44,
    y: 84,
  },
  {
    id: "gleneagles",
    name: "Gleneagles",
    beds: 87,
    icu: 12,
    doctors: 44,
    level: "Moderate" as const,
    status: "warning" as Status,
    score: 86,
    x: 74,
    y: 34,
  },
  {
    id: "rainbow",
    name: "Rainbow",
    beds: 64,
    icu: 9,
    doctors: 33,
    level: "Normal" as const,
    status: "safe" as Status,
    score: 89,
    x: 18,
    y: 22,
  },
];

export const networkEdges = [
  { from: "apollo", to: "kauvery", type: "redirect" as const, label: "18 patients" },
  { from: "mgm", to: "govt", type: "share" as const, label: "2 ventilators" },
  { from: "apollo", to: "mgm", type: "full" as const, label: "capacity block" },
  { from: "mgm", to: "sims", type: "share" as const, label: "6 staff" },
  { from: "sims", to: "govt", type: "redirect" as const, label: "4 patients" },
  { from: "kauvery", to: "gleneagles", type: "share" as const, label: "blood units" },
  { from: "rainbow", to: "kauvery", type: "redirect" as const, label: "3 patients" },
];

export const edgeColor = {
  share: "var(--safe)",
  full: "var(--critical)",
  redirect: "var(--neon)",
} as const;

export const timeline = [
  { time: "10:15 PM", title: "Road Accident Reported", detail: "OMR Thoraipakkam · 14 casualties", tone: "critical" as Status },
  { time: "10:17 PM", title: "Ambulance Dispatched", detail: "6 units routed by AI dispatcher", tone: "warning" as Status },
  { time: "10:23 PM", title: "Hospital Full", detail: "Apollo OMR ICU reached 96%", tone: "critical" as Status },
  { time: "10:24 PM", title: "AI Redirected Patients", detail: "18 patients → Kauvery Hospital", tone: "warning" as Status },
  { time: "10:29 PM", title: "Treatment Started", detail: "Trauma bay active · all patients admitted", tone: "safe" as Status },
];

export const predictionSeries = Array.from({ length: 25 }, (_, i) => {
  const h = i * 3;
  const wave = (p: number, base: number, amp: number) =>
    Math.round(base + amp * Math.sin((i + p) / 3.2) + (i % 5) * 0.6);
  return {
    hour: `+${h}h`,
    Apollo: Math.min(99, wave(0, 88, 7)),
    Kauvery: wave(2, 61, 6),
    MGM: wave(4, 73, 8),
    SIMS: wave(1, 66, 5),
    "Government Hospital": Math.min(99, wave(3, 84, 9)),
  };
});

export const weeklyTrend = [
  { day: "Mon", beds: 74, icu: 62, emergency: 96, ambulance: 58, doctors: 82 },
  { day: "Tue", beds: 78, icu: 66, emergency: 104, ambulance: 63, doctors: 80 },
  { day: "Wed", beds: 81, icu: 71, emergency: 112, ambulance: 69, doctors: 77 },
  { day: "Thu", beds: 79, icu: 69, emergency: 108, ambulance: 66, doctors: 79 },
  { day: "Fri", beds: 85, icu: 76, emergency: 126, ambulance: 74, doctors: 74 },
  { day: "Sat", beds: 88, icu: 80, emergency: 141, ambulance: 82, doctors: 71 },
  { day: "Sun", beds: 82, icu: 74, emergency: 118, ambulance: 70, doctors: 76 },
];

export const balancing = [
  { hospital: "Apollo OMR", needs: "2 Ventilators", available: "Receive from MGM", action: "Pending" as const },
  { hospital: "Government Hospital", needs: "Need 12 Beds", available: "Redirect to SIMS", action: "Approved" as const },
  { hospital: "Kauvery", needs: "Extra Ambulance", available: "Send to Apollo", action: "Completed" as const },
  { hospital: "MGM", needs: "4 Trauma Surgeons", available: "Share from Gleneagles", action: "Pending" as const },
  { hospital: "SIMS", needs: "18 Blood Units (O-)", available: "Transfer from Rainbow", action: "Approved" as const },
];

export const scenarios = [
  "Road Accident",
  "Flood",
  "Cyclone",
  "Fire Accident",
  "Train Collision",
  "Industrial Explosion",
  "Heatwave",
  "Dengue Outbreak",
];

export const scenarioResults: Record<
  string,
  {
    casualties: number;
    ambulances: number;
    icu: number;
    load: number;
    level: string;
    tone: Status;
    distribution: { name: string; value: number }[];
  }
> = {
  "Road Accident": {
    casualties: 34, ambulances: 12, icu: 9, load: 78, level: "Level 2 · Elevated", tone: "warning",
    distribution: [ { name: "Kauvery", value: 14 }, { name: "SIMS", value: 9 }, { name: "MGM", value: 7 }, { name: "Gleneagles", value: 4 } ],
  },
  Flood: {
    casualties: 212, ambulances: 48, icu: 36, load: 94, level: "Level 4 · Critical", tone: "critical",
    distribution: [ { name: "Kauvery", value: 68 }, { name: "SIMS", value: 54 }, { name: "MGM", value: 46 }, { name: "Government Hospital", value: 44 } ],
  },
  Cyclone: {
    casualties: 286, ambulances: 62, icu: 47, load: 97, level: "Level 5 · Catastrophic", tone: "critical",
    distribution: [ { name: "Kauvery", value: 92 }, { name: "SIMS", value: 74 }, { name: "MGM", value: 62 }, { name: "Rainbow", value: 58 } ],
  },
  "Fire Accident": {
    casualties: 58, ambulances: 18, icu: 16, load: 83, level: "Level 3 · High", tone: "warning",
    distribution: [ { name: "Kauvery", value: 22 }, { name: "Apollo OMR", value: 14 }, { name: "SIMS", value: 12 }, { name: "MGM", value: 10 } ],
  },
  "Train Collision": {
    casualties: 164, ambulances: 40, icu: 31, load: 92, level: "Level 4 · Critical", tone: "critical",
    distribution: [ { name: "Government Hospital", value: 52 }, { name: "Kauvery", value: 44 }, { name: "SIMS", value: 38 }, { name: "MGM", value: 30 } ],
  },
  "Industrial Explosion": {
    casualties: 121, ambulances: 33, icu: 28, load: 89, level: "Level 4 · Critical", tone: "critical",
    distribution: [ { name: "Kauvery", value: 41 }, { name: "MGM", value: 32 }, { name: "SIMS", value: 26 }, { name: "Gleneagles", value: 22 } ],
  },
  Heatwave: {
    casualties: 96, ambulances: 21, icu: 12, load: 71, level: "Level 2 · Elevated", tone: "warning",
    distribution: [ { name: "SIMS", value: 34 }, { name: "Kauvery", value: 28 }, { name: "Rainbow", value: 18 }, { name: "MGM", value: 16 } ],
  },
  "Dengue Outbreak": {
    casualties: 143, ambulances: 15, icu: 19, load: 86, level: "Level 3 · High", tone: "warning",
    distribution: [ { name: "Government Hospital", value: 51 }, { name: "Rainbow", value: 38 }, { name: "SIMS", value: 30 }, { name: "Kauvery", value: 24 } ],
  },
};
