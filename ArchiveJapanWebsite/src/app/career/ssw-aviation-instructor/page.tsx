import type { Metadata } from "next";
import AviationInstructorContent from "./AviationInstructorContent";

export const metadata: Metadata = {
  title: "SSW Aviation Instructor — Position Closed | Achieve Japan",
  description:
    "The SSW Aviation Instructor position at Achieve Japan is currently closed. Browse other career openings.",
  openGraph: {
    title: "SSW Aviation Instructor — Position Closed | Achieve Japan",
    description:
      "This role is no longer accepting applications. See other openings at Achieve Japan.",
    images: ["/job/ssw-aviation-instructor-japan-recruitment-achieve-japan-og.jpg"],
  },
};

export default function AviationInstructorPage() {
  return <AviationInstructorContent />;
}
