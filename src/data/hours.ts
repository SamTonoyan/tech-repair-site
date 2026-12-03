export interface OpeningHour {
  day: string;
  hours: string;
  open: boolean;
}

export const openingHours: OpeningHour[] = [
  { day: "Lundi", hours: "Fermé", open: false },
  { day: "Mardi", hours: "10h00–12h00 / 14h30–18h00", open: true },
  { day: "Mercredi", hours: "10h00–12h00 / 14h30–18h00", open: true },
  { day: "Jeudi", hours: "10h00–12h00 / 14h30–18h00", open: true },
  { day: "Vendredi", hours: "10h00–12h00 / 14h30–18h00", open: true },
  { day: "Samedi", hours: "10h00–12h30", open: true },
  { day: "Dimanche", hours: "Fermé", open: false },
];
