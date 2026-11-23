import type { Metadata } from "next";
import KawaiiGroupContent from "./KawaiiGroupContent";

export const metadata: Metadata = {
  title: "Kawaii Group × GTN Pre-Departure | Achieve Japan",
  description:
    "জাপান যাওয়ার আগেই সিম, বাসা, ওয়াইফাই ও ক্রেডিট কার্ড নিশ্চিত করুন — Kawaii Group ও GTN প্রি-ডিপার্চার প্যাকেজ।",
  openGraph: {
    title: "Kawaii Group × GTN Pre-Departure | Achieve Japan",
    description:
      "SIM without bank account, housing without guarantor, plug-in Wi-Fi, and free annual fee credit card — before you leave for Japan.",
    images: ["/job/kawaii-group-gtn-pre-departure-og.jpg"],
  },
};

export default function KawaiiGroupPage() {
  return <KawaiiGroupContent />;
}
