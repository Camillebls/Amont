import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { estFormule, FORMULES } from "@/lib/data";
import { SuiviPage } from "@/logic/pages/Suivi";

export const metadata: Metadata = { title: "Amont, suivi" };
export const dynamicParams = false;

export function generateStaticParams() {
  return FORMULES.map((formule) => ({ formule }));
}

export default async function Page({ params }: { params: Promise<{ formule: string }> }) {
  const { formule } = await params;
  if (!estFormule(formule)) notFound();
  return <SuiviPage formule={formule} />;
}
