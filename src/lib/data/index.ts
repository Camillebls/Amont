// Couche de données. Les pages n'appellent que ces fonctions : pour brancher le vrai back end,
// il suffit de remplacer leur contenu par des appels serveur.
import { lireSession, modifierSession } from "../session/store";
import { chantiersDe, COMMERCIAUX, criteresParDefaut, METIERS, PLANS, STATUT_DEPART_SUIVI_7, UTILISATEURS } from "./mock";
import type { Chantier, Compte, Criteres, DonneesInscription, Formule, Marche, Metiers, Statut } from "./types";

export type { Chantier, Compte, Criteres, DonneesInscription, Formule, Marche, Metiers, Plan, Statut } from "./types";
export { COMMERCIAUX, PLANS };
export const FORMULES: Formule[] = ["essentiel", "pro", "entreprise"];
export const estFormule = (x: string): x is Formule => (FORMULES as string[]).includes(x);

/** Liste des métiers (lecture synchrone pour les composants). */
export const METIERS_TOUS: string[] = METIERS.tous;

const attendre = <T>(x: T): Promise<T> => Promise.resolve(x);

function avecStatut(c: Chantier, formule: Formule): Chantier {
  if (formule === "essentiel") return c;
  const s = lireSession();
  return { ...c, st: s.statuts[c.id] ?? c.st, who: s.assignes[c.id] ?? c.who };
}

export function getChantiers(formule: Formule): Promise<Chantier[]> {
  return attendre(chantiersDe(formule).map((c) => avecStatut(c, formule)));
}
export function getChantier(formule: Formule, id: number): Promise<Chantier | null> {
  const c = chantiersDe(formule).find((x) => x.id === id);
  return attendre(c ? avecStatut(c, formule) : null);
}
export function idsChantiers(formule: Formule): number[] {
  return chantiersDe(formule).map((c) => c.id);
}
export function setStatut(id: number, statut: Statut): Promise<void> {
  modifierSession((s) => ({ statuts: { ...s.statuts, [id]: statut } }));
  return attendre(undefined);
}
export function setNote(id: number, note: string): Promise<void> {
  modifierSession((s) => ({ notes: { ...s.notes, [id]: note } }));
  return attendre(undefined);
}
export function setAssigne(id: number, commercial: string): Promise<void> {
  modifierSession((s) => ({ assignes: { ...s.assignes, [id]: commercial } }));
  return attendre(undefined);
}
/** Statut de suivi d'un chantier, avec le n° 7 du tableau de Suivi (absent de chantiers.json). */
export function statutSuivi(c: { id: number; st?: Statut }, statuts: Record<number, Statut>): Statut {
  return statuts[c.id] ?? c.st ?? (c.id === 7 ? STATUT_DEPART_SUIVI_7 : "new");
}

export function getMetiers(): Promise<Metiers> {
  return attendre(METIERS);
}
export function getCriteres(): Promise<Criteres> {
  return attendre(lireSession().criteres);
}
export function saveCriteres(c: Criteres): Promise<void> {
  modifierSession({ criteres: c, criteresModifies: true });
  return attendre(undefined);
}
export function getMarche(formule: Formule): Promise<Marche> {
  return attendre({ formule });
}
export function getCompte(): Promise<Compte> {
  const s = lireSession();
  return attendre({ formule: s.formule, ...UTILISATEURS[s.formule], equipe: [...UTILISATEURS[s.formule].equipe], resiliation: s.resiliation });
}
export function changerFormule(formule: Formule): Promise<void> {
  modifierSession((s) => {
    const limite = PLANS[formule].metiers;
    const criteres = s.criteresModifies
      ? { ...s.criteres, metiers: s.criteres.metiers.slice(0, limite), km: Math.min(s.criteres.km, PLANS[formule].km) }
      : criteresParDefaut(formule);
    return { formule, criteres };
  });
  return attendre(undefined);
}
export function resilier(): Promise<void> {
  modifierSession({ resiliation: "cancelled" });
  return attendre(undefined);
}
export function annulerResiliation(): Promise<void> {
  modifierSession({ resiliation: "active" });
  return attendre(undefined);
}
export function inscrire(d: DonneesInscription): Promise<void> {
  modifierSession({
    formule: d.formule,
    inscrit: true,
    criteresModifies: true,
    resiliation: "active",
    criteres: { ...criteresParDefaut(d.formule), metiers: d.metiers, km: d.km },
  });
  return attendre(undefined);
}
export function connecter(email: string, motDePasse: string): Promise<Formule> {
  void email;
  void motDePasse;
  return attendre(lireSession().formule);
}
export function demanderExemple(commune: string, email: string): Promise<void> {
  void commune;
  void email;
  return attendre(undefined);
}
export function retirerAdresse(d: { adresse: string; commune: string; email: string }): Promise<void> {
  void d;
  return attendre(undefined);
}
