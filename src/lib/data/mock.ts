// Données de démonstration. Seul ce fichier lit les JSON de donnees/ : les pages passent par lib/data/index.ts.
import chantiersJson from "../../../donnees/chantiers.json";
import metiersJson from "../../../donnees/metiers.json";
import type { Chantier, Criteres, Formule, Metiers, Plan, Statut } from "./types";

const AVIS: Record<"essentiel" | "pro", string[]> = {
  pro: [
    "Construction d'une piscine enterrée et d'un local technique.",
    "Extension d'une maison individuelle.",
    "Construction d'une maison individuelle.",
    "Construction d'une piscine enterrée et d'un local technique.",
    "Construction d'un garage accolé.",
    "Extension d'une maison individuelle.",
  ],
  essentiel: [
    "Construction d'une piscine enterrée de 32 m² avec local technique.",
    "Construction d'une piscine enterrée et d'un local technique.",
    "Construction d'une piscine et d'un pool house.",
    "Construction d'une piscine enterrée et d'un local technique.",
    "Installation d'une piscine hors sol avec terrasse bois.",
    "Construction d'une piscine enterrée et d'un local technique.",
  ],
};

type Brut = Omit<Chantier, "avis">;
const brut = chantiersJson as unknown as Record<Formule, Brut[]>;

export function chantiersDe(formule: Formule): Chantier[] {
  const cle = formule === "essentiel" ? "essentiel" : "pro";
  return brut[formule === "entreprise" ? "entreprise" : cle].map((c, i) => ({ ...c, avis: AVIS[cle][i] }));
}

export const METIERS: Metiers = { populaires: metiersJson.populaires, tous: metiersJson.tous };

export const PLANS: Record<Formule, Plan> = {
  essentiel: { nom: "Essentiel", prix: "24,99 €", metiers: 1, km: 20 },
  pro: { nom: "Pro", prix: "49,99 €", metiers: 3, km: 50 },
  entreprise: { nom: "Entreprise", prix: "189,99 €", metiers: 999, km: 50 },
};

export const COMMERCIAUX = ["Lucas", "Sarah", "Karim"];

/** Critères au départ de la démonstration (ceux de la maquette). */
export function criteresParDefaut(formule: Formule): Criteres {
  const tous = METIERS.tous;
  const metiers = formule === "essentiel" ? [tous[0]] : formule === "pro" ? [tous[0], tous[1], tous[7]] : tous.slice(0, 8);
  return {
    metiers,
    ville: "Grenoble",
    km: formule === "essentiel" ? 20 : formule === "pro" ? 30 : 50,
    departements: ["Isère", "Savoie", "Haute-Savoie"],
    franceEntiere: false,
    types: ["Construction neuve", "Extension", "Piscine"],
    surfaceMin: "",
    emailMatin: true,
    weekEnd: false,
  };
}

/** Statut de suivi au départ : celui de la maquette (le n° 7 de Suivi n'est pas dans chantiers.json). */
export const STATUT_DEPART_SUIVI_7: Statut = "won";

export const UTILISATEURS = {
  essentiel: { utilisateur: "Thomas", entreprise: "Alpes Piscines", administrateur: false, equipe: ["Thomas"] },
  pro: { utilisateur: "Thomas", entreprise: "Alpes Piscines", administrateur: false, equipe: ["Thomas"] },
  entreprise: { utilisateur: "Lucas", entreprise: "Dauphiné Bâtiment", administrateur: true, equipe: COMMERCIAUX },
} as const;
