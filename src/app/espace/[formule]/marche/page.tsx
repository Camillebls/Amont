import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { estFormule, FORMULES } from "@/lib/data";
import { MarchePage } from "@/logic/pages/Marche";

export const metadata: Metadata = { title: "Amont, marché" };
export const dynamicParams = false;

export function generateStaticParams() {
  return FORMULES.map((formule) => ({ formule }));
}

export default async function Page({ params }: { params: Promise<{ formule: string }> }) {
  const { formule } = await params;
  if (!estFormule(formule)) notFound();
  return <MarchePage formule={formule} />;
}
