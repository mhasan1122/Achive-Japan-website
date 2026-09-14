import type { Metadata } from "next";
import CareerContent from "./CareerContent";

export const metadata: Metadata = {
  title: "We Are Hiring — Career Openings | Achieve Japan",
  description:
    "Register for NIHO Web App Launching & SSW Job Placement in Japan (19 September 2026, Dhaka). Browse Achieve Japan career openings.",
  openGraph: {
    title: "We Are Hiring — Career Openings | Achieve Japan",
    description:
      "NIHO event registration + open positions at Achieve Japan. SSW job placement and academic roles.",
    images: ["/job/ssw-aviation-instructor-japan-recruitment-achieve-japan.png"],
  },
};

export default function CareerPage() {
  return <CareerContent />;
}
