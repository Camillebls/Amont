import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { estFormule, FORMULES } from "@/lib/data";
import { CriteresPage } from "@/logic/pages/Criteres";

export const metadata: Metadata = { title: "Amont, mes critères" };
export const dynamicParams = false;

export function generateStaticParams() {
  return FORMULES.map((formule) => ({ formule }));
}

export default async function Page({ params }: { params: Promise<{ formule: string }> }) {
  const { formule } = await params;
  if (!estFormule(formule)) notFound();
  return <CriteresPage formule={formule} />;
}
