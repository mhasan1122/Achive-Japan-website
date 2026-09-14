import type { Metadata } from "next";
import NihoEventContent from "../NihoEventContent";

export const metadata: Metadata = {
  title: "Register — NIHO Event | Achieve Japan",
  description:
    "Register for NIHO Web App Launching & SSW Job Placement in Japan — 19 September 2026, Dhaka. Limited seats.",
  openGraph: {
    title: "Register — NIHO Event | Achieve Japan",
    description:
      "Your Japan Dream Starts Here. Register for the NIHO event on 19 September 2026.",
    images: ["/event/niho_poster_full_exact_qr.png"],
  },
};

export default function NihoEventRegistrationPage() {
  return <NihoEventContent autoScrollToRegistration />;
}
