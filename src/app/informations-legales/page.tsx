import type { Metadata } from "next";
import { LegalPage } from "@/logic/pages/Legal";

export const metadata: Metadata = { title: "Amont, informations légales" };

export default function Page() {
  return <LegalPage />;
}
