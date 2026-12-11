import type { Metadata } from "next";
import { Suspense } from "react";
import { InscriptionPage } from "@/logic/pages/Inscription";

export const metadata: Metadata = { title: "Amont, inscription" };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <InscriptionPage />
    </Suspense>
  );
}
