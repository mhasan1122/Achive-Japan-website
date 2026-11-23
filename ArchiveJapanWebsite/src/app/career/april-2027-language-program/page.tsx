import type { Metadata } from "next";
import LanguageProgramContent from "./LanguageProgramContent";

export const metadata: Metadata = {
  title: "April 2027 Japan Language Program — Kobe & Ibaraki | Achieve Japan",
  description:
    "JLPT N5 passed? April 2027 intake open for 2-year Japanese Language Program in Kobe City or Ibaraki Prefecture. No service charge until COE. Check eligibility now.",
  openGraph: {
    title: "April 2027 Japan Language Program — Kobe & Ibaraki | Achieve Japan",
    description:
      "Admission open — Kobe • Ibaraki. Before COE letter, no service charge. Check your eligibility.",
    images: ["/job/april-2027-japan-language-program-kobe-ibaraki-og.jpg"],
  },
};

export default function LanguageProgramPage() {
  return <LanguageProgramContent />;
}
