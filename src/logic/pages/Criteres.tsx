"use client";
import { useEspace } from "../hooks";
import type { Tpl } from "../base";
import type { Formule } from "@/lib/data";
import { CriteresLogic } from "../espace";
import V2CriteresEssentiel from "@/templates/V2CriteresEssentiel";
import V2Criteres from "@/templates/V2Criteres";
import V2CriteresEntreprise from "@/templates/V2CriteresEntreprise";

const par = (e: Tpl, p: Tpl, n: Tpl): Record<Formule, Tpl> => ({ essentiel: e, pro: p, entreprise: n });
export function CriteresPage({ formule }: { formule: Formule }) {
  const { pret, session } = useEspace(formule);
  return pret ? <CriteresLogic key={formule} tpl={par(V2CriteresEssentiel, V2Criteres, V2CriteresEntreprise)[formule]} formule={formule} session={session} /> : null;
}
