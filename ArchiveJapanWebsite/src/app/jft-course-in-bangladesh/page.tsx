import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import JftCourseContent from "./JftCourseContent";

const TITLE =
  "JFT Course in Bangladesh | JFT-Basic Preparation – Achieve Japan";
const DESCRIPTION =
  "Looking for a JFT course in Bangladesh? Prepare for the JFT-Basic exam with Achieve Japan. Explore Japanese language training, SSW guidance and course admission details.";
const OG_IMAGE = "/gallary/gallery-5.jpeg";
const CANONICAL = `${SITE_URL}/jft-course-in-bangladesh/`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "JFT course in Bangladesh",
    "JFT-Basic preparation in Bangladesh",
    "JFT course in Dhaka",
    "JFT-Basic exam preparation",
    "জাপানি ভাষা কোর্স",
    "SSW Japanese language course",
    "JFT vs JLPT N4",
    "Achieve Japan",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: "Achieve Japan",
    locale: "bn_BD",
    type: "website",
    images: [{ url: OG_IMAGE, alt: "Achieve Japan classroom — JFT course in Bangladesh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function JftCourseInBangladeshPage() {
  return <JftCourseContent />;
}
