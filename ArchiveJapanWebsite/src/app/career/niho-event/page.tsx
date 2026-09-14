import type { Metadata } from "next";
import NihoEventContent from "./NihoEventContent";

export const metadata: Metadata = {
  title: "NIHO Web App Launch & SSW Job Placement | Achieve Japan",
  description:
    "Register for NIHO Web App Launching & SSW Job Placement in Japan — 19 September 2026, Dhaka. Limited seats.",
  openGraph: {
    title: "NIHO Web App Launch & SSW Job Placement | Achieve Japan",
    description:
      "Your Japan Dream Starts Here. Event on 19 September 2026 at House # 11 Banasree Main Rd, Dhaka 1219.",
    images: ["/event/niho_poster_full_exact_qr.png"],
  },
};

export default function NihoEventPage() {
  return <NihoEventContent />;
}
