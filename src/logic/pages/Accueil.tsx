"use client";
import { useEspace } from "../hooks";
import type { Tpl } from "../base";
import type { Formule } from "@/lib/data";
import { StaticLogic } from "../espace";
import V2AccueilEssentiel from "@/templates/V2AccueilEssentiel";
import V2Accueil from "@/templates/V2Accueil";
import V2AccueilEntreprise from "@/templates/V2AccueilEntreprise";

const par = (e: Tpl, p: Tpl, n: Tpl): Record<Formule, Tpl> => ({ essentiel: e, pro: p, entreprise: n });
export function AccueilPage({ formule }: { formule: Formule }) {
  const { pret } = useEspace(formule);
  return pret ? <StaticLogic tpl={par(V2AccueilEssentiel, V2Accueil, V2AccueilEntreprise)[formule]} /> : null;
}
