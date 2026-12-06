
export type Project = {
  id: string;
  name: string;
  year: number | null;
  slug: string;
  video: string;
  mainVideo: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: "01",
  name: "Mercedes-Benz AMG24H",
  year: 2026,
  slug: "mercedes-benz-amg24h",
  video: "/videos/mercedes-amg24h-preview.mp4",
  mainVideo: "/videos/mercedes-amg24h-main.mp4",
  image: "/images/project-01.jpg",
  },
  {
    id: "02",
    name: "BTH 2026",
    year: 2026,
    slug: "bth-2026",
    video: "/videos/project-02.mp4",
    mainVideo: "",
    image: "/images/project-02.jpg",
  },
  {
    id: "03",
    name: "Project three",
    year: null,
    slug: "#",
    video: "/videos/project-03.mp4",
    mainVideo: "",
    image: "/images/project-03.jpg",
  },
  {
    id: "04",
    name: "Project four",
    year: null,
    slug: "#",
    video: "/videos/project-04.mp4",
    mainVideo: "",
    image: "/images/project-04.jpg",
  },
  {
    id: "05",
    name: "Project five",
    year: null,
    slug: "#",
    video: "/videos/project-05.mp4",
    mainVideo: "",
    image: "/images/project-05.jpg",
  },
];
