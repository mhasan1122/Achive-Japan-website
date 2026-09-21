export type GalleryItem = {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
};

export const GALLERY: GalleryItem[] = [
  {
    slug: "student-batch-celebration",
    title: "Student Batch Celebration",
    description:
      "Achieve Japan students and team celebrating together at our training institute — a moment of community, learning, and shared goals for Japan.",
    image: "/gallary/gallery-1.jpeg",
    date: "September 2026",
  },
  {
    slug: "partners-visit",
    title: "Partners & Leadership Visit",
    description:
      "Achieving Japan Dream with our partners — leadership and guests together at the Achieve Japan Training Institute of Kawaii Group.",
    image: "/gallary/gallery-2.jpeg",
    date: "September 2026",
  },
  {
    slug: "orientation-session",
    title: "Orientation Session",
    description:
      "Candidates attending an orientation on study and SSW career pathways — preparing for higher education and job opportunities in Japan.",
    image: "/gallary/gallery-3.jpeg",
    date: "September 2026",
  },
  {
    slug: "niho-app-launch",
    title: "Niho Web App Launch",
    description:
      "Niho Web App Launching & SSW Job Placement in Japan — special session with guests from JALSA, Bizport, and Kanrin Japanese School.",
    image: "/gallary/gallery-4.jpeg",
    date: "19 September 2026",
  },
  {
    slug: "teacher-with-students",
    title: "Teacher with Students",
    description:
      "Our teacher with students at Achieve Japan — classroom moments that build language skills and confidence for the Japan journey.",
    image: "/gallary/gallery-5.jpeg",
    date: "September 2026",
  },
];

export function getGalleryItem(slug: string) {
  return GALLERY.find((item) => item.slug === slug);
}
