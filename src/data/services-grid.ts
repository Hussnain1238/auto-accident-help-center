/** Cards in the homepage / services-page "Accident & Injury Medical Services" grid. */
export type GridService = {
  title: string;
  image: string;
  alt: string;
  /** Cards alternate primary / black backgrounds across the 6-card grid. */
  bg: "primary" | "ink";
};

export const servicesGrid: GridService[] = [
  { title: "Injury evaluations after accidents",               image: "/images/Injury-evaluations-after-accidents.webp", alt: "Injury evaluations after accidents",  bg: "primary" },
  { title: "Pain management for injury cases",                 image: "/images/Pain-management-for-injury-cases.webp",   alt: "Pain management for injury cases",    bg: "ink" },
  { title: "Orthopedic injury care",                           image: "/images/Orthopedic-injury-care.webp",             alt: "Orthopedic injury care",              bg: "primary" },
  { title: "Psychological evaluations for injury trauma",      image: "/images/Psychological-evaluations-for-trauma.webp", alt: "Psychological evaluations for injury trauma", bg: "ink" },
  { title: "Documentation and treatment coordination",         image: "/images/Injury-evaluations-after-accidents.webp",  alt: "Documentation and treatment coordination",     bg: "primary" },
  { title: "MRI / EMG referrals when needed",                  image: "/images/MRI-EMG-referrals-when-needed.webp",      alt: "MRI / EMG referrals when needed",     bg: "ink" },
];
