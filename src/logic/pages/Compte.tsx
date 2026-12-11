"use client";
import { useEspace } from "../hooks";
import type { Tpl } from "../base";
import type { Formule } from "@/lib/data";
import { CompteLogic } from "../espace";
import V2CompteEssentiel from "@/templates/V2CompteEssentiel";
import V2Compte from "@/templates/V2Compte";
import V2CompteEntreprise from "@/templates/V2CompteEntreprise";

const par = (e: Tpl, p: Tpl, n: Tpl): Record<Formule, Tpl> => ({ essentiel: e, pro: p, entreprise: n });
export function ComptePage({ formule }: { formule: Formule }) {
  const { pret, session } = useEspace(formule);
  return pret ? <CompteLogic tpl={par(V2CompteEssentiel, V2Compte, V2CompteEntreprise)[formule]} formule={formule} session={session} /> : null;
}
