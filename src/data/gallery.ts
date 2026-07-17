export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  title: string;
  span?: "tall" | "wide" | "normal";
};

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: "/images/gallery/01.svg",
    alt: "Memory placeholder one",
    title: "Soft Beginnings",
    span: "tall",
  },
  {
    id: "g2",
    src: "/images/gallery/02.svg",
    alt: "Memory placeholder two",
    title: "Golden Hour",
    span: "normal",
  },
  {
    id: "g3",
    src: "/images/gallery/03.svg",
    alt: "Memory placeholder three",
    title: "Quiet Joy",
    span: "wide",
  },
  {
    id: "g4",
    src: "/images/gallery/04.svg",
    alt: "Memory placeholder four",
    title: "Shared Silence",
    span: "normal",
  },
  {
    id: "g5",
    src: "/images/gallery/05.svg",
    alt: "Memory placeholder five",
    title: "City Lights",
    span: "tall",
  },
  {
    id: "g6",
    src: "/images/gallery/06.svg",
    alt: "Memory placeholder six",
    title: "Close Enough",
    span: "normal",
  },
  {
    id: "g7",
    src: "/images/gallery/07.svg",
    alt: "Memory placeholder seven",
    title: "Endless Summer",
    span: "wide",
  },
  {
    id: "g8",
    src: "/images/gallery/08.svg",
    alt: "Memory placeholder eight",
    title: "Always You",
    span: "normal",
  },
];
