import type { Metadata } from "next";
import CareerContent from "./CareerContent";

export const metadata: Metadata = {
  title: "We Are Hiring — Japanese Language & Skill Test Instructor | Achieve Japan",
  description:
    "Achieve Japan is hiring a Japanese Language & Skill Test Instructor in Dhaka. JLPT N3 (min N4 / JFT A2), teaching experience, and Aviation or Construction Skill Test preferred. Apply via WhatsApp or email.",
  openGraph: {
    title: "We Are Hiring — Japanese Language & Skill Test Instructor | Achieve Japan",
    description:
      "Join Achieve Japan's Academic Team. Japanese Language & Skill Test Instructor — Banasree, Rampura, Dhaka.",
    images: ["/hiring/japanese-teacher-hiring.jpeg"],
  },
};

export default function CareerPage() {
  return <CareerContent />;
}
