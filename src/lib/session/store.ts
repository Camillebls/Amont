// Session factice : formule courante, critères, statuts de suivi, résiliation. Sauvegardée dans localStorage.
import { criteresParDefaut } from "../data/mock";
import type { Criteres, Formule, Statut } from "../data/types";

export interface Session {
  formule: Formule;
  inscrit: boolean;
  criteres: Criteres;
  criteresModifies: boolean;
  statuts: Record<number, Statut>;
  notes: Record<number, string>;
  assignes: Record<number, string>;
  resiliation: "active" | "cancelled";
}

const KEY = "amont-session-v1";

export function sessionParDefaut(): Session {
  return { formule: "pro", inscrit: false, criteres: criteresParDefaut("pro"), criteresModifies: false, statuts: {}, notes: {}, assignes: {}, resiliation: "active" };
}

let state: Session = sessionParDefaut();
let ready = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function charger() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...sessionParDefaut(), ...(JSON.parse(raw) as Partial<Session>) };
  } catch {
    state = sessionParDefaut();
  }
}
function sauver() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* stockage indisponible : la démonstration continue sans sauvegarde */
  }
}

export function lireSession(): Session {
  charger();
  return state;
}
export function modifierSession(patch: Partial<Session> | ((s: Session) => Partial<Session>)) {
  charger();
  state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
  sauver();
  emit();
}

export function abonner(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
/** Lit le navigateur et prévient les abonnés (appelé une fois après l'hydratation). */
export function hydraterSession() {
  charger();
  emit();
}
