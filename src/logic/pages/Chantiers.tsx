"use client";
import { useEspace, useAsync } from "../hooks";
import type { Tpl } from "../base";
import type { Formule } from "@/lib/data";
import { getChantiers } from "@/lib/data";
import { ChantiersLogic } from "../espace";
import V2ChantiersEssentiel from "@/templates/V2ChantiersEssentiel";
import V2Chantiers from "@/templates/V2Chantiers";
import V2ChantiersEntreprise from "@/templates/V2ChantiersEntreprise";

const par = (e: Tpl, p: Tpl, n: Tpl): Record<Formule, Tpl> => ({ essentiel: e, pro: p, entreprise: n });
export function ChantiersPage({ formule }: { formule: Formule }) {
  const { pret, session } = useEspace(formule);
  const rows = useAsync(() => getChantiers(formule), formule);
  return pret && rows ? <ChantiersLogic key={formule} tpl={par(V2ChantiersEssentiel, V2Chantiers, V2ChantiersEntreprise)[formule]} formule={formule} session={session} rows={rows} /> : null;
}
