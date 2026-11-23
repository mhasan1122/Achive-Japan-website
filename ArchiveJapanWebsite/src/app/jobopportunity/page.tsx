import type { Metadata } from "next";
import CarrierContent from "./CarrierContent";

export const metadata: Metadata = {
  title: "জাপানে SSW Construction চাকরি — হোক্কাইডো | Achieve Japan",
  description:
    "Hokkaido, Japan-এ SSW Construction (Scaffolding Worker) চাকরির সুযোগ। মাসিক বেতন ¥216,860, SSW No. 1 ভিসা, ৫০টি পদ। Achieve Japan-এ যোগাযোগ করুন।",
  openGraph: {
    title: "জাপানে SSW Construction চাকরি — হোক্কাইডো | Achieve Japan",
    description:
      "Scaffolding Worker · SSW No. 1 · মাসিক বেতন ¥216,860 · Hokkaido, Japan",
    images: ["/carrier/cons-og.jpg"],
  },
};

export default function CarrierPage() {
  return <CarrierContent />;
}
