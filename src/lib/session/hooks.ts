"use client";
import { useSyncExternalStore } from "react";
import { abonner, hydraterSession, lireSession, sessionParDefaut, type Session } from "./store";

const SERVEUR = sessionParDefaut();
let hydrate = false;
const subscribe = (l: () => void) => {
  if (!hydrate) {
    hydrate = true;
    queueMicrotask(hydraterSession);
  }
  return abonner(l);
};

/** Session courante. Côté serveur et au premier rendu : valeurs par défaut (pas d'écart d'hydratation). */
export function useSession(): Session {
  return useSyncExternalStore(subscribe, () => (hydrate ? lireSession() : SERVEUR), () => SERVEUR);
}
/** Vrai une fois la session lue dans le navigateur. */
export function useSessionPrete(): boolean {
  return useSyncExternalStore(subscribe, () => hydrate, () => false);
}
