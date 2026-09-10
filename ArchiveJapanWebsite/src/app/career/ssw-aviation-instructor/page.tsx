import type { Metadata } from "next";
import AviationInstructorContent from "./AviationInstructorContent";

export const metadata: Metadata = {
  title: "SSW Aviation Instructor — Urgent Hiring | Achieve Japan",
  description:
    "Achieve Japan is hiring an SSW Aviation Instructor. SSW Aviation Skills Test required. JLPT N4/N3/N2 or JFT-Basic preferred. Apply via registration form.",
  openGraph: {
    title: "SSW Aviation Instructor — Urgent Hiring | Achieve Japan",
    description:
      "Join Achieve Japan as SSW Aviation Instructor. Attractive salary, professional teaching environment.",
    images: ["/job/ssw-aviation-instructor-japan-recruitment-achieve-japan.png"],
  },
};

export default function AviationInstructorPage() {
  return <AviationInstructorContent />;
}
