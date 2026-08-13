import type { Metadata } from "next";
import OrientationContent from "./OrientationContent";

export const metadata: Metadata = {
  title: "Free Seminar — Japanese Language School Admission | Achieve Japan",
  description:
    "Join Achieve Japan's free seminar on 28 August 2026. Spot admission opportunity for JLPT N5 / NAT-Test N5 passers seeking April 2027 intake.",
};

export default function OrientationPage() {
  return <OrientationContent />;
}
