import type { Metadata } from "next";
import { ConnexionPage } from "@/logic/pages/Connexion";

export const metadata: Metadata = { title: "Amont, connexion" };

export default function Page() {
  return <ConnexionPage />;
}
