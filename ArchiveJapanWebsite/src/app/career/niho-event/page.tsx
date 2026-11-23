import type { Metadata } from "next";
import NihoEventContent from "./NihoEventContent";

export const metadata: Metadata = {
  title: "NIHO Web App Launch & SSW Job Placement | Achieve Japan",
  description:
    "NIHO Web App — digital platform for Japanese language, SSW visa guidance, and job placement. Register at ni-ho.com.",
  openGraph: {
    title: "NIHO Web App Launch & SSW Job Placement | Achieve Japan",
    description:
      "Your Japan Dream Starts Here. Register through the NIHO Web App at ni-ho.com.",
    images: ["/event/niho_poster_full_exact_qr-og.jpg"],
  },
};

export default function NihoEventPage() {
  return <NihoEventContent />;
}
