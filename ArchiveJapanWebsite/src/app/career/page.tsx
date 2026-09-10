import type { Metadata } from "next";
import CareerContent from "./CareerContent";

export const metadata: Metadata = {
  title: "We Are Hiring — Career Openings | Achieve Japan",
  description:
    "Achieve Japan career openings. Apply for SSW Aviation Instructor and other academic roles. Click a card for details.",
  openGraph: {
    title: "We Are Hiring — Career Openings | Achieve Japan",
    description:
      "Browse open positions at Achieve Japan. SSW Aviation Instructor — urgent hiring.",
    images: ["/job/ssw-aviation-instructor-japan-recruitment-achieve-japan.png"],
  },
};

export default function CareerPage() {
  return <CareerContent />;
}
