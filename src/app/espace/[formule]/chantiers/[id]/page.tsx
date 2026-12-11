import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { estFormule, FORMULES, idsChantiers } from "@/lib/data";
import { FichePage } from "@/logic/pages/Fiche";

export const metadata: Metadata = { title: "Amont, fiche chantier" };
export const dynamicParams = false;

export function generateStaticParams() {
  return FORMULES.flatMap((formule) => idsChantiers(formule).map((id) => ({ formule, id: String(id) })));
}

export default async function Page({ params }: { params: Promise<{ formule: string; id: string }> }) {
  const { formule, id } = await params;
  if (!estFormule(formule) || !Number.isInteger(Number(id))) notFound();
  return <FichePage formule={formule} id={Number(id)} />;
}
