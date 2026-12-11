"use client";
import { useEspace, useAsync, Redirection } from "../hooks";
import type { Formule } from "@/lib/data";
import { getChantiers } from "@/lib/data";
import { SuiviLogic } from "../espace";
import V2Suivi from "@/templates/V2Suivi";
import V2SuiviEntreprise from "@/templates/V2SuiviEntreprise";

export function SuiviPage({ formule }: { formule: Formule }) {
  const { pret, session } = useEspace(formule);
  const rows = useAsync(() => getChantiers(formule), formule);
  if (formule === "essentiel") return <Redirection vers="/espace/essentiel/accueil" />;
  return pret && rows ? <SuiviLogic key={formule} tpl={formule === "pro" ? V2Suivi : V2SuiviEntreprise} formule={formule} session={session} rows={rows} /> : null;
}
