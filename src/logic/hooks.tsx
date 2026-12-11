"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { changerFormule, type Formule } from "@/lib/data";
import { useSession, useSessionPrete } from "@/lib/session/hooks";

/** Synchronise la formule de la session avec l'adresse, puis attend que la session soit lue. */
export function useEspace(formule: Formule) {
  const prete = useSessionPrete();
  const session = useSession();
  useEffect(() => {
    if (prete && session.formule !== formule) void changerFormule(formule);
  }, [prete, session.formule, formule]);
  return { pret: prete && session.formule === formule, session };
}
export function useAsync<T>(charger: () => Promise<T>, cle: string): T | null {
  const [etat, setEtat] = useState<{ cle: string; valeur: T } | null>(null);
  useEffect(() => {
    let actif = true;
    void charger().then((valeur) => actif && setEtat({ cle, valeur }));
    return () => {
      actif = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);
  return etat && etat.cle === cle ? etat.valeur : null;
}

/** Page qui n'existe pas dans cette formule : renvoie vers une autre page. */
export function Redirection({ vers }: { vers: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(vers);
  }, [router, vers]);
  return null;
}
