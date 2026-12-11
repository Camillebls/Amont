export type Formule = "essentiel" | "pro" | "entreprise";
export type Statut = "new" | "todo" | "done" | "quote" | "won" | "no";

export interface Chantier {
  id: number;
  type: string;
  addr: string;
  date: string;
  age: 0 | 1 | 2;
  surf: string;
  state: "Déposé" | "Autorisé";
  st?: Statut;
  parc: string;
  dist: string;
  who?: string;
  /** Texte de l'avis publié en mairie. */
  avis: string;
  pin: { x: number; y: number };
}

export interface Criteres {
  metiers: string[];
  ville: string;
  km: number;
  departements: string[];
  franceEntiere: boolean;
  types: string[];
  surfaceMin: string;
  emailMatin: boolean;
  weekEnd: boolean;
}

export interface Metiers {
  populaires: string[];
  tous: string[];
}

export interface Marche {
  formule: Formule;
}

export interface Compte {
  formule: Formule;
  utilisateur: string;
  entreprise: string;
  administrateur: boolean;
  equipe: string[];
  resiliation: "active" | "cancelled";
}

export interface DonneesInscription {
  formule: Formule;
  metiers: string[];
  km: number;
}

export interface Plan {
  nom: string;
  prix: string;
  metiers: number;
  km: number;
}
