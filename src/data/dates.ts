export type ImportantDate = {
  id: string;
  title: string;
  date: string;
  description: string;
  type: "meeting" | "date" | "anniversary" | "birthday" | "other";
  recurring?: boolean;
};

export const importantDates: ImportantDate[] = [
  {
    id: "first-meeting",
    title: "First Meeting",
    date: "2024-02-14",
    description: "The day everything quietly began.",
    type: "meeting",
    recurring: true,
  },
  {
    id: "first-date",
    title: "First Date",
    date: "2024-03-02",
    description: "Where nerves turned into something soft and sure.",
    type: "date",
    recurring: true,
  },
  {
    id: "anniversary",
    title: "Our Anniversary",
    date: "2024-04-20",
    description: "Celebrating the day we chose each other.",
    type: "anniversary",
    recurring: true,
  },
  {
    id: "your-birthday",
    title: "Your Birthday",
    date: "1999-06-15",
    description: "A day the world got a little brighter.",
    type: "birthday",
    recurring: true,
  },
  {
    id: "her-birthday",
    title: "Her Birthday",
    date: "2001-09-08",
    description: "The day my favorite person arrived.",
    type: "birthday",
    recurring: true,
  },
  {
    id: "first-trip",
    title: "First Trip Together",
    date: "2024-07-12",
    description: "Adventure, maps, and memories in the making.",
    type: "other",
    recurring: true,
  },
];
