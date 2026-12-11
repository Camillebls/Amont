"use client";
import { useEspace } from "../hooks";
import type { Tpl } from "../base";
import type { Formule } from "@/lib/data";
import { StaticLogic } from "../espace";
import V2MarcheEssentiel from "@/templates/V2MarcheEssentiel";
import V2Marche from "@/templates/V2Marche";
import V2MarcheEntreprise from "@/templates/V2MarcheEntreprise";

const par = (e: Tpl, p: Tpl, n: Tpl): Record<Formule, Tpl> => ({ essentiel: e, pro: p, entreprise: n });
export function MarchePage({ formule }: { formule: Formule }) {
  const { pret } = useEspace(formule);
  return pret ? <StaticLogic tpl={par(V2MarcheEssentiel, V2Marche, V2MarcheEntreprise)[formule]} /> : null;
}
