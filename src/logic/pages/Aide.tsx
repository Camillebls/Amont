"use client";
import { useEspace } from "../hooks";
import type { Tpl } from "../base";
import type { Formule } from "@/lib/data";
import { StaticLogic } from "../espace";
import V2AideEssentiel from "@/templates/V2AideEssentiel";
import V2Aide from "@/templates/V2Aide";
import V2AideEntreprise from "@/templates/V2AideEntreprise";

const par = (e: Tpl, p: Tpl, n: Tpl): Record<Formule, Tpl> => ({ essentiel: e, pro: p, entreprise: n });
export function AidePage({ formule }: { formule: Formule }) {
  const { pret } = useEspace(formule);
  return pret ? <StaticLogic tpl={par(V2AideEssentiel, V2Aide, V2AideEntreprise)[formule]} /> : null;
}
