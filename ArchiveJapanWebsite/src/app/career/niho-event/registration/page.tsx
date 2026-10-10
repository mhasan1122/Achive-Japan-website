import { redirect } from "next/navigation";

/** Old event form route — registration is on the NIHO app only. */
export default function NihoEventRegistrationPage() {
  redirect("https://ni-ho.com");
}
