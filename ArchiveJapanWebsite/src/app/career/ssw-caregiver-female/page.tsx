import type { Metadata } from "next";
import CaregiverContent from "./CaregiverContent";

export const metadata: Metadata = {
  title: "SSW Caregiver — 50% Scholarship for Female Candidates | Achieve Japan",
  description:
    "Female candidates: 50% scholarship on SSW Caregiver Japanese Language Course. Build a caregiver career in Japan with Achieve Japan. Limited time offer.",
  openGraph: {
    title: "SSW Caregiver — 50% Scholarship for Female Candidates | Achieve Japan",
    description:
      "Special scholarship for female candidates. Safe, respected caregiver pathway to Japan — JLPT N4 / JFT-Basic guidance.",
    images: ["/job/ssw-caregiver-female-scholarship-og.jpg"],
  },
};

export default function CaregiverScholarshipPage() {
  return <CaregiverContent />;
}
