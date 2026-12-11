import type { Metadata } from "next";
import { RetirerPage } from "@/logic/pages/Retirer";

export const metadata: Metadata = { title: "Amont, retirer mon adresse" };

export default function Page() {
  return <RetirerPage />;
}
