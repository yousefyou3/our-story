export type TimelineEvent = {
  id: string;
  title: string;
  date: string;
  description: string;
  image?: string;
};

export const timelineEvents: TimelineEvent[] = [
  {
    id: "first-glance",
    title: "The First Glance",
    date: "2024-02-14",
    description:
      "A quiet moment that somehow felt louder than everything else. The beginning of every chapter that followed.",
    image: "/images/timeline/01-first-glance.svg",
  },
  {
    id: "first-date",
    title: "Our First Date",
    date: "2024-03-02",
    description:
      "Nervous smiles, unhurried conversation, and the soft certainty that this night would be remembered.",
    image: "/images/timeline/02-first-date.svg",
  },
  {
    id: "became-us",
    title: "When We Became Us",
    date: "2024-04-20",
    description:
      "No grand announcement — just a shared understanding that home could live in another person.",
    image: "/images/timeline/03-became-us.svg",
  },
  {
    id: "first-trip",
    title: "Our First Adventure",
    date: "2024-07-12",
    description:
      "New streets, familiar laughter, and proof that the best journeys are the ones we take side by side.",
    image: "/images/timeline/04-first-trip.svg",
  },
  {
    id: "anniversary",
    title: "One Year Closer",
    date: "2025-02-14",
    description:
      "A quiet celebration of everything ordinary and extraordinary we've built together.",
    image: "/images/timeline/05-anniversary.svg",
  },
];
