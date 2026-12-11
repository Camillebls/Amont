"use client";
import { useEspace, useAsync } from "../hooks";
import type { Tpl } from "../base";
import type { Formule } from "@/lib/data";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getChantier, type Chantier } from "@/lib/data";
import { FicheLogic } from "../espace";
import V2FicheEssentiel from "@/templates/V2FicheEssentiel";
import V2Fiche from "@/templates/V2Fiche";
import V2FicheEntreprise from "@/templates/V2FicheEntreprise";

const par = (e: Tpl, p: Tpl, n: Tpl): Record<Formule, Tpl> => ({ essentiel: e, pro: p, entreprise: n });
export function FichePage({ formule, id }: { formule: Formule; id: number }) {
  const { pret, session } = useEspace(formule);
  const trouve = useAsync<{ c: Chantier | null }>(() => getChantier(formule, id).then((c) => ({ c })), `${formule}-${id}`);
  const router = useRouter();
  const chantier = trouve?.c ?? null;
  useEffect(() => {
    // fiche inconnue : retour à la liste des chantiers
    if (trouve && !trouve.c && pret) router.replace(`/espace/${formule}/chantiers`);
  }, [trouve, pret, formule, router]);
  return pret && chantier ? <FicheLogic key={`${formule}-${id}`} tpl={par(V2FicheEssentiel, V2Fiche, V2FicheEntreprise)[formule]} formule={formule} session={session} chantier={chantier} /> : null;
}
