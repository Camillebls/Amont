"use client";
import { useSearchParams } from "next/navigation";
import { estFormule } from "@/lib/data";
import { InscriptionLogic } from "../public";
import V2Inscription from "@/templates/V2Inscription";

export function InscriptionPage() {
  const demande = useSearchParams().get("formule") ?? "";
  return <InscriptionLogic tpl={V2Inscription} initiale={estFormule(demande) ? demande : "pro"} />;
}
