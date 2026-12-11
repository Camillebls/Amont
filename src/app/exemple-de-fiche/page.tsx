import type { Metadata } from "next";
import { ExemplePage } from "@/logic/pages/Exemple";

export const metadata: Metadata = { title: "Amont, exemple de fiche chantier" };

export default function Page() {
  return <ExemplePage />;
}
