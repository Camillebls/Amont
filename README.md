# Amont : site et espace abonné (front end)

Next.js 15 (App Router), React 19, TypeScript strict. Site **statique** (`output: "export"`) : aucun serveur, aucune base, aucun paiement. Tout vient d'une couche de données factice (`src/lib/data`) sauvegardée dans le `localStorage`.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # export statique dans out/
npm run lint
```

## Publier sur GitHub Pages

1. Créez le dépôt GitHub et poussez ce dossier sur la branche `main`.
2. Dépôt, Settings, Pages, Source : **GitHub Actions**.
3. Chaque push sur `main` lance `.github/workflows/deploy.yml` (lint, build, déploiement). Le préfixe `/nom-du-depot` est géré automatiquement (`NEXT_PUBLIC_BASE_PATH`).

Les routes inconnues affichent `404.html`, qui renvoie vers `/`.

## Organisation

| Dossier | Rôle |
|---|---|
| `maquette/`, `captures/`, `donnees/`, `assets/` | Référence fournie (maquette `.dc.html`, captures, JSON, logos) |
| `scripts/compile-maquette.mjs` | Convertit chaque page de la maquette en composant React : `npm run compile` régénère `src/templates/` |
| `src/templates/` | **Généré.** HTML, styles et textes de la maquette, repris à l'identique. Ne pas modifier à la main |
| `src/logic/` | Logique des pages (état, filtres, statuts), portée de la maquette. `pages/` : un module par page |
| `src/lib/data/` | Couche de données (`types.ts`, `mock.ts`, `index.ts`). Seul `mock.ts` lit `donnees/*.json` |
| `src/lib/session/` | Session factice : formule, critères, statuts, notes, résiliation |
| `src/app/` | Routes Next.js |

Pour brancher le vrai back end, remplacez le contenu des fonctions de `src/lib/data/index.ts` (`getChantiers`, `setStatut`, `inscrire`, `connecter`, `changerFormule`, `resilier`, etc.) par des appels serveur : les pages n'ont pas à changer.

Pour modifier un texte ou un style : changez-le dans `maquette/*.dc.html` puis `npm run compile`.

## Routes

Site : `/`, `/comment-ca-marche`, `/exemple-de-fiche`, `/inscription` (`?formule=essentiel|pro|entreprise`), `/connexion`, `/retirer-mon-adresse`, `/informations-legales`.

Espace : `/espace/{essentiel|pro|entreprise}/` suivi de `accueil`, `chantiers`, `chantiers/{id}`, `suivi` (Pro et Entreprise ; Essentiel renvoie vers `accueil`), `marche`, `criteres`, `compte`, `aide`.

## Écarts avec le cahier des charges

1. **Un seul DOM par gabarit, deux mises en page** : comme dans la maquette, les versions ordinateur et téléphone sont dans le même gabarit, affichées par CSS (`.d-only` / `.m-only`, bascule à 820 px). L'état est partagé. Les gabarits sont par formule (3 par page) ; la logique, elle, est un seul composant paramétré par la formule.
2. **Ancres de l'accueil** : les ancres `#m-...` du téléphone sont conservées à côté de `#haut`, `#essai`, `#fiche`, `#tarif`.
3. **Fiche chantier** : la maquette ne montre que le chantier n° 1. Pour les autres, titre, adresse (code postal ajouté pour les communes connues), distance, état, avis, parcelle, surface, nature et date viennent des données ; le reste (dossier, signaux, chronologie, demandeur) reprend le texte du n° 1, et la référence du dossier est fictive. À remplacer par de vraies données.
4. **Suivi** : la maquette contient une 7e carte (« Rénovation, Crolles ») absente de `chantiers.json` ; elle est gardée. Les chantiers « Nouveau » sont rangés dans « À contacter ». Les statuts sont partagés avec la page Chantiers.
5. **Liens vers une fiche** depuis l'accueil et le suivi : ils visent le chantier dont le texte correspond ; les liens « chantiers proches » et la 7e carte restent sur le n° 1.
6. **Carte** : celle de la maquette (SVG et repères du gabarit), pas de composant `MapView` séparé. Le sélecteur de métiers est de même dans les gabarits (boucle sur `donnees/metiers.json` via `lib/data`).
7. **Note de la fiche**, **Mon entreprise**, **Inviter un collègue**, liens Itinéraire, Street View, Cadastre, Exporter en Excel : sans effet, comme dans la maquette.
8. Tout est fictif : aucun chiffre du marché n'est réel.
9. Les textes entre crochets de `Legal` sont à remplir.
