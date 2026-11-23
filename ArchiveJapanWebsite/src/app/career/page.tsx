import type { Metadata } from "next";
import CareerContent from "./CareerContent";

export const metadata: Metadata = {
  title: "We Are Hiring — Career Openings | Achieve Japan",
  description:
    "Browse Achieve Japan career openings and learn about the NIHO Web App for Japan study and SSW pathways.",
  openGraph: {
    title: "We Are Hiring — Career Openings | Achieve Japan",
    description:
      "Open positions at Achieve Japan. Register for Japan pathways via the NIHO Web App.",
    images: ["/job/ssw-aviation-instructor-japan-recruitment-achieve-japan-og.jpg"],
  },
};

export default function CareerPage() {
  return <CareerContent />;
}
