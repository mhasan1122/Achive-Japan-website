import type { Metadata } from "next";
import FreeJapaneseCourseContent from "./FreeJapaneseCourseContent";

export const metadata: Metadata = {
  title: "Free Japanese Course — Women Scholarship | Achieve Japan",
  description:
    "মেয়েদের জন্য বিশেষ Japanese Language Scholarship — SSW Caregiver Visa Pathway. জাপান ক্যারিয়ারের প্রস্তুতি শুরু হোক আজই।",
  openGraph: {
    title: "Free Japanese Course — Women Scholarship | Achieve Japan",
    description:
      "Special Japanese Language Scholarship for women. SSW Caregiver Visa Pathway with Achieve Japan.",
    images: ["/job/free-japanese-course-scholarship-og.jpg"],
  },
};

export default function FreeJapaneseCoursePage() {
  return <FreeJapaneseCourseContent />;
}
