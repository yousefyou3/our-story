export type Memory = {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
};

export const memories: Memory[] = [
  {
    id: "sunset-walk",
    title: "Sunset Walks",
    description: "Golden light, linked fingers, and conversations that never needed an ending.",
    date: "2024-05-18",
    image: "/images/memories/01-sunset.svg",
  },
  {
    id: "rainy-cafe",
    title: "Rainy Café Afternoons",
    description: "Steam curling from our cups while the world blurred softly outside the window.",
    date: "2024-06-09",
    image: "/images/memories/02-cafe.svg",
  },
  {
    id: "night-drive",
    title: "Midnight Drives",
    description: "City lights, your favorite song, and the kind of silence that feels like belonging.",
    date: "2024-08-22",
    image: "/images/memories/03-drive.svg",
  },
  {
    id: "home-cooked",
    title: "Home-Cooked Nights",
    description: "Imperfect recipes, perfect company, and laughter echoing through the kitchen.",
    date: "2024-09-14",
    image: "/images/memories/04-kitchen.svg",
  },
  {
    id: "stargazing",
    title: "Under the Stars",
    description: "A sky full of quiet promises, and your hand finding mine without looking.",
    date: "2024-11-03",
    image: "/images/memories/05-stars.svg",
  },
  {
    id: "morning-light",
    title: "Soft Morning Light",
    description: "Slow Sundays, shared coffee, and the luxury of nowhere else to be.",
    date: "2025-01-19",
    image: "/images/memories/06-morning.svg",
  },
];
