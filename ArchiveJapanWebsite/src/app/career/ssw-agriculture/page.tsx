import type { Metadata } from "next";
import SswAgricultureContent from "./SswAgricultureContent";

export const metadata: Metadata = {
  title: "জাপানে SSW Agriculture Job — কৃষি ও Dairy Farm | Achieve Japan",
  description:
    "Japan SSW Agriculture Job: HAKEN Company-এর অধীনে কৃষি ও দুগ্ধ খামারে কর্মী নিয়োগ। বেতন, যোগ্যতা, SSW Building Cleaning শর্ত ও অনলাইন রেজিস্ট্রেশন।",
  openGraph: {
    title: "জাপানে SSW Agriculture Job — কৃষি ও Dairy Farm | Achieve Japan",
    description:
      "Agriculture & Dairy Farm jobs in Japan under SSW. Online interview December 2026, expected departure April–July 2027.",
    images: ["/careers/ssw-agriculture-japan-poster-og.jpg"],
  },
};

export default function SswAgriculturePage() {
  return <SswAgricultureContent />;
}
