# Amont : front end du site et de l'espace abonné

Ce fichier est ta référence pour tout le projet. Relis le dès que tu as un doute.

## 1. Le produit

Amont prévient les artisans du bâtiment quand un particulier dépose une demande de travaux près de chez eux (piscine, extension, maison neuve). L'artisan reçoit chaque matin à 7 h un email avec les nouveaux chantiers de sa zone et de son métier. Il écrit au propriétaire avant ses concurrents.

Fondateurs : Camille Blase et Enki Boyault, étudiants à Grenoble. Contact : amont.pro38@gmail.com.

### Les 3 formules (prix par mois, sans engagement, résiliable dès le mois prochain)

| | Essentiel 24,99 € | Pro 49,99 € | Entreprise 189,99 € |
|---|---|---|---|
| Métiers | 1 | jusqu'à 3 | tous |
| Zone | rayon 20 km | rayon 50 km | départements, ou toute la France |
| Permis | tous ceux du métier | idem | idem |
| Fiche chantier complète, carte | oui | oui | oui |
| Filtres type et taille | non | oui | oui |
| Suivi (à contacter, contacté, devis, gagné, perdu) | non | oui | oui |
| Courrier pré rempli à imprimer | non | oui | oui |
| Export Excel | non | oui | oui |
| Utilisateurs | 1 | 1 | 5, chantiers répartis entre commerciaux |
| Historique | 3 mois | 1 an | complet |

En Entreprise, chaque commercial ne voit que les chantiers qui lui sont attribués ; l'administrateur peut basculer sur « Toute l'équipe ».

## 2. Ta mission

Construire **le front end complet**, à l'identique de la maquette, **sur ordinateur et sur téléphone**. Le back end viendra après (comptes, paiement, données réelles des permis, emails). Donc :

* toutes les données viennent d'une **couche de données factice** (voir section 8), conçue pour être remplacée plus tard par de vrais appels serveur sans toucher aux pages ;
* aucun paiement, aucun email réel, aucune base de données ;
* tous les parcours doivent marcher en cliquant : inscription, connexion, espace abonné des 3 formules, changement de formule, résiliation.

## 3. Le dossier

| Chemin | Contenu |
|---|---|
| `maquette/*.dc.html` | Les 30 pages de la maquette. **Référence absolue pour le rendu, les textes et le comportement.** |
| `maquette/canvas.json` | Titre et ordre des pages (champ `order`, titres dans `boards`) |
| `captures/ordinateur/` | Capture de chaque page à 1280 px de large |
| `captures/telephone/` | Premier écran de chaque page à 390 px de large (iPhone) |
| `assets/` | `logo-noir.png` (logo complet), `logo-blanc.png`, `symbole-aligne.png` (symbole seul), `mot-amont.png`, `carte-fond.svg` (fond de carte 800 x 500) |
| `donnees/chantiers.json` | Les 6 chantiers d'exemple de chaque formule, avec la position du repère sur la carte |
| `donnees/metiers.json` | 120 métiers, dont les 16 « plus demandés » |

Les captures servent à vérifier ton rendu. En cas d'écart entre une capture et le code d'une page, **le code de la page a raison**.

## 4. Lire un fichier `.dc.html`

Chaque fichier contient :

* `<helmet>` : polices et CSS global de la page (animations, règles responsive).
* Le gabarit HTML avec des **styles en ligne** : ce sont les valeurs exactes (couleurs, tailles, espacements, rayons, ombres). Reprends les.
* `{{ nom }}` : une valeur calculée par la logique de la page.
* `<sc-if value="{{ x }}">…</sc-if>` : contenu affiché seulement si `x` est vrai.
* En bas, `<script type="text/x-dc">` avec `class Component extends DCLogic` : **le comportement attendu** (état initial dans le constructeur, valeurs et actions calculées). Reproduis ce comportement en React, ne recopie pas la classe.
* Les liens `XXX.dc.html` deviennent les routes de la section 6.
* Les images `/_blob/<id>` correspondent aux fichiers d'`assets/` :
  * `95de95c19a534db3d39b6a945981cea3` = `logo-noir.png`
  * `7738a3fb4a653897308f9708827f8429` = `symbole-aligne.png`
  * `33e644a75c0a86a3c4444f431324a2ff` = `mot-amont.png`

### Ordinateur et téléphone dans le même fichier (important)

La plupart des pages contiennent **deux mises en page** :

```html
<div class="d-only"> … version ordinateur … </div>
<div class="m-only"> … version téléphone … </div>
```

avec la règle CSS (dans `<helmet>`, après le commentaire `/* phone */`) :

```css
.m-only{display:none}
@media (max-width: 820px){ .d-only{display:none!important} .m-only{display:block} }
```

Dans la logique, `deskVals()` calcule les valeurs de la version ordinateur et `mobileVals(d)` ajoute celles du téléphone (préfixe `m_`, état sous la clé `ms`). La version téléphone **réutilise le même état** que l'ordinateur (filtres, statuts, sélection…).

Exceptions : `Comment`, `Exemple`, `Retirer` et `Legal` n'ont que leur **en tête** et leur **pied de page** en double (`header.d-only` et `footer.d-only` pour l'ordinateur, blocs `.m-only` pour le téléphone). Le corps de ces pages est responsive tout seul, grâce aux règles `/* mobile */` de leur `<helmet>`.

**Dans ton code, ne duplique pas le DOM.** Fais un composant par page qui choisit sa mise en page selon la largeur (hook `useMediaQuery('(max-width: 820px)')` ou deux sous composants), et partage l'état entre les deux. Les règles `/* mobile */` restantes des pages abonné ne servent plus : la version `.m-only` les remplace. Ignore les.

## 5. Technique

* **Next.js (App Router), React, TypeScript strict.** Choisi pour accueillir le back end plus tard (routes serveur, authentification, paiement) sans changer de projet.
* Pour l'instant, pages rendues côté client là où il y a de l'état (`"use client"`). Pas d'appel réseau.
* **Pas de Tailwind ni de librairie d'interface.** CSS Modules ou un fichier CSS global avec des variables (section 7).
* Polices via `next/font/google` : **Inter Tight** (600, 700) pour les titres, **Inter** (400, 500, 600) pour le texte.
* Images avec `next/image`, carte en SVG en ligne (section 9).
* `npm run build` et `npm run lint` passent sans erreur ni avertissement.

### Arborescence conseillée

```
app/
  (public)/page.tsx, comment-ca-marche/, exemple-de-fiche/, inscription/, connexion/, retirer-mon-adresse/, informations-legales/
  espace/[formule]/layout.tsx  (barre latérale ordinateur, barre d'onglets téléphone)
  espace/[formule]/accueil/, chantiers/, chantiers/[id]/, suivi/, marche/, criteres/, compte/, aide/
components/  (Header, Footer, MobileMenu, Sidebar, TabBar, MapView, MetierPicker, Chip, Button, Sheet…)
lib/data/    (types.ts, mock.ts, index.ts : couche de données, section 8)
lib/session/ (formule et préférences de la session factice)
public/      (logos)
```

## 6. Les routes

### Site public

| Route | Page de référence |
|---|---|
| `/` | `Main.dc.html` |
| `/comment-ca-marche` | `Comment.dc.html` |
| `/exemple-de-fiche` | `Exemple.dc.html` |
| `/inscription` | `V2Inscription.dc.html` (`?formule=essentiel|pro|entreprise` présélectionne) |
| `/connexion` | `V2Connexion.dc.html` |
| `/retirer-mon-adresse` | `Retirer.dc.html` |
| `/informations-legales` | `Legal.dc.html` (ancres `#mentions`, `#cgv`, `#confidentialite`, `#contact`) |

Ancres de l'accueil : sur ordinateur `#haut`, `#essai`, `#fiche`, `#tarif` ; sur téléphone `#m-haut`, `#m-essai`, `#m-fiche`, `#m-tarif`. Dans ton code, garde **un seul jeu d'ancres** (`#haut`, `#essai`, `#fiche`, `#tarif`) valable dans les deux mises en page.

### Espace abonné : `/espace/[formule]/…` avec `formule` = `essentiel`, `pro`, `entreprise`

| Route | Essentiel | Pro | Entreprise |
|---|---|---|---|
| `accueil` | `V2AccueilEssentiel` | `V2Accueil` | `V2AccueilEntreprise` |
| `chantiers` | `V2ChantiersEssentiel` | `V2Chantiers` | `V2ChantiersEntreprise` |
| `chantiers/[id]` | `V2FicheEssentiel` | `V2Fiche` | `V2FicheEntreprise` |
| `suivi` | n'existe pas : rediriger vers `accueil` | `V2Suivi` | `V2SuiviEntreprise` |
| `marche` | `V2MarcheEssentiel` | `V2Marche` | `V2MarcheEntreprise` |
| `criteres` | `V2CriteresEssentiel` | `V2Criteres` | `V2CriteresEntreprise` |
| `compte` | `V2CompteEssentiel` | `V2Compte` | `V2CompteEntreprise` |
| `aide` | `V2AideEssentiel` | `V2Aide` | `V2AideEntreprise` |

**Un seul composant par page**, paramétré par la formule. Les différences sont listées en section 10. Une formule inconnue ou une route inconnue renvoie vers `/`. Dans la maquette, toutes les fiches montrent le même exemple ; dans ton code, `chantiers/[id]` affiche le chantier `id` de `donnees/chantiers.json`.

## 7. Design (à respecter strictement)

| Élément | Valeur |
|---|---|
| Texte principal | `#1d1d1f` |
| Texte secondaire | `#55555a`, puis `#86868b` pour le plus discret |
| Fonds | `#ffffff` ; sections et fonds de cartes secondaires `#f5f5f7` ; bloc final de l'accueil `#1d1d1f` |
| Bordures | `#e8e8ed` (séparateurs, cartes), `#d9d9de` (boutons secondaires, puces) ; champs `#86868b` |
| Bouton principal | fond `#1d1d1f`, texte blanc, 600. Ordinateur : rayon 6 px. Téléphone : 52 px de haut, rayon 12 px, pleine largeur |
| Bouton secondaire | fond `#f5f5f7` ou blanc avec bordure `#d9d9de` |
| Cartes | rayon 12 à 16 px. Visuels mis en avant : ombre `0 30px 80px rgba(0,0,0,0.12)` (ordinateur), `0 30px 60px rgba(0,0,0,0.10)` (téléphone) |
| Titres | Inter Tight 700, interlettrage `-0.03em` à `-0.045em` |
| Largeur max | 1120 px sur le site public |

Règles :

* **Noir et blanc uniquement.** Pas de couleur d'accent, pas de dégradé, pas d'émoji.
* **Textes mot pour mot.** N'ajoute, ne reformule et ne supprime aucun texte.
* **Aucun tiret long « — » dans les textes.**
* Seule la page `Legal` contient des textes entre crochets (`[Raison sociale]`, `[adresse]`…) : garde les tels quels, nous les remplirons.
* Les libellés de catégories (« Votre zone ce mois », etc.) sont en petites capitales via `text-transform: uppercase` : garde le CSS, pas le texte en majuscules.
* Accessibilité : focus visible, `label` sur chaque champ, `aria-pressed` sur les boutons bascule, `role="switch"` sur les interrupteurs, `role="dialog"` sur les panneaux, cibles tactiles d'au moins 44 px.
* `prefers-reduced-motion` : toutes les animations coupées.

### Animations du site public (reprendre les classes de `Main.dc.html`)

* `.in` : apparition au chargement (fondu et montée de 18 px, 0,9 s, `cubic-bezier(.22,1,.36,1)`), décalée avec `animation-delay`.
* `.rv` : apparition au défilement avec `animation-timeline: view()`, seulement dans `@supports`.
* `.pin` et `.ring` : repères de la carte qui apparaissent puis onde autour du premier.
* `.dot` : point qui clignote à côté de « Nouveau ».
* `.btn` : bouton qui se soulève au survol (ordinateur).
* En tête ordinateur de l'accueil : en haut de page, symbole et mot « AMONT » ; au défilement, le mot glisse et disparaît, le symbole grossit, une ombre apparaît (voir `topMark`, `symbolMove`, `wordOpacity`, `wordMove`, `barShadow` dans la logique). Détecte le défilement avec un `IntersectionObserver`.

## 8. Couche de données (pour brancher le back end plus tard)

Toutes les pages passent par `lib/data` et **jamais** directement par les fichiers JSON.

```ts
type Formule = 'essentiel' | 'pro' | 'entreprise';
type Statut = 'new' | 'todo' | 'done' | 'quote' | 'won' | 'no';
interface Chantier { id: number; type: string; addr: string; date: string; age: 0 | 1 | 2; surf: string; state: 'Déposé' | 'Autorisé'; st?: Statut; parc: string; dist: string; who?: string; pin: { x: number; y: number } }
interface Criteres { metiers: string[]; ville: string; km: number; departements: string[]; franceEntiere: boolean; types: string[]; surfaceMin: string; emailMatin: boolean; weekEnd: boolean }
```

Fonctions asynchrones (même si elles renvoient des données locales) : `getChantiers(formule)`, `getChantier(formule, id)`, `setStatut(id, statut)`, `getCriteres()`, `saveCriteres(c)`, `getMarche(formule)`, `getCompte()`, `changerFormule(f)`, `resilier()`, `annulerResiliation()`, `inscrire(données)`, `connecter(email, mdp)`, `demanderExemple(commune, email)`, `retirerAdresse(données)`.

Session factice dans `lib/session` : formule courante, critères, statuts de suivi, état de résiliation. Sauvegarde dans `localStorage` avec `try/catch` (lecture vide ou erreur = valeurs par défaut de la maquette).

Données de démonstration : l'utilisateur est **Thomas, Alpes Piscines** en Essentiel et en Pro, **Lucas, Dauphiné Bâtiment** (administrateur, avec Sarah et Karim) en Entreprise.

## 9. Composants clés

### Carte (`MapView`)

* Fond `assets/carte-fond.svg` (ou le même SVG en ligne), repère 800 x 500, maison « Vous » en x 400, y 262.
* Cercle de zone en pointillés : rayon `30 + km × 4,4` (voir `zoneR`).
* Repère en goutte, chemin SVG `M0 0 C-4 -8 -13 -15 -13 -25 A13 13 0 1 1 13 -25 C13 -15 4 -8 0 0 Z`, numéro blanc au centre, contour blanc 2,5.
* Couleurs : sélectionné `#1d1d1f` et agrandi (`scale(1.3)`), nouveau `#55555a`, déjà vu `#a1a1a6`. Clic sur un repère = sélection. Repères des chantiers filtrés masqués.

### Sélecteur de métiers (`MetierPicker`)

* Puces des métiers choisis (avec croix), compteur « 1 sur 3 ».
* Champ de recherche sur les 120 métiers, sinon les 16 plus demandés en raccourcis.
* Limite : 1 (Essentiel), 3 (Pro), aucune (Entreprise). À la limite, message et invitation à changer de formule (voir `jFull`, `jFullMsg`).
* Utilisé dans l'inscription (étape 2) et dans Mes critères.

### Navigation de l'espace abonné

* **Ordinateur** : barre latérale à gauche (logo, liens, encart compte avec formule et Déconnexion).
* **Téléphone** : barre du haut (symbole, ou flèche retour avec titre sur les sous pages, puce de formule) et **barre d'onglets fixe en bas** : Accueil, Chantiers, Suivi (Pro et Entreprise), Marché, Compte. Mes critères et Aide s'ouvrent depuis Compte (onglet Compte actif).
* Respecte `env(safe-area-inset-bottom)` pour les iPhone.

### Panneaux téléphone (`Sheet`)

* Fiche d'un chantier depuis la liste : plein écran, carte en haut, bouton fixé en bas.
* Statut de suivi et aperçu du courrier sur la fiche : panneau qui monte du bas avec poignée.

## 10. Comportements page par page

### Accueil du site (`/`)

* Formulaire commune et email, bouton « Recevoir un exemple » : affiche « C'est envoyé. Votre exemple arrive dans votre boîte mail. » (état `sent`). Appelle `demanderExemple`.
* Boutons « Choisir Essentiel / Pro / Entreprise » vers `/inscription?formule=…`.
* Questions fréquentes en accordéon (`details`).
* Téléphone : menu plein écran (bouton à trois traits), bouton noir « Exemple gratuit » dans l'en tête, cartes de formules empilées, Pro mise en avant.

### Inscription

* 4 étapes : formule (Pro par défaut), métiers, zone (ville et rayon de 5 km au maximum de la formule, par pas de 5 ; Entreprise choisit des départements), compte (prénom et nom, entreprise, SIRET, email, téléphone, mot de passe, case CGV).
* Récapitulatif (formule, prix, zone, métiers) : colonne de gauche sur ordinateur, barre fixe en bas sur téléphone avec « Continuer ».
* Aucune vérification bloquante pour l'instant. « Créer mon compte » enregistre la session puis mène à `/espace/<formule>/accueil`.

### Connexion

* « Se connecter » mène à l'accueil de la dernière formule de la session (Pro par défaut).
* « Mot de passe oublié ? » bascule sur le formulaire de lien ; « Envoyer le lien » affiche « Lien envoyé. Vérifiez votre boîte mail. ».

### Retirer mon adresse

* Formulaire (adresse des travaux, commune, email) ; l'envoi affiche la confirmation de la maquette (état `sent`).

### Accueil de l'espace

* Nouveaux chantiers depuis hier, « À faire aujourd'hui » (Pro, Entreprise) ou « Les plus intéressants » (Essentiel), activité de la zone sur 12 mois, rappel des critères. Entreprise : bloc équipe. Essentiel : encart vers Pro.

### Chantiers

* Onglets : Pro et Entreprise `Tous, Nouveaux, À contacter, Contactés, Devis` avec compteurs ; Essentiel `Aujourd'hui, Cette semaine, 3 derniers mois` (par défaut 3 mois).
* Filtres (Pro, Entreprise) : Construction neuve, Extension, Piscine, Plus de 100 m².
* Recherche par commune ou rue. Vue Liste ou Carte.
* Entreprise : bascule « Mes chantiers » (ceux de Lucas) ou « Toute l'équipe », et le nom du commercial sur chaque chantier.
* Clic sur un chantier : ordinateur, la liste se resserre et ouvre la carte et le panneau du chantier (bouton Fermer) ; téléphone, fiche plein écran.
* Dans le panneau (Pro, Entreprise) : changer le statut (Contacté, Devis envoyé, Gagné, Perdu) et préparer le courrier (aperçu avec la mention « Retirer mon adresse »).

### Fiche chantier

* Avis de la mairie, dossier (référence, nature, surfaces, parcelle, demandeur, architecte), lots à prendre, chronologie, signaux, liens Itinéraire, Street View, Cadastre, Mairie, chantiers proches.
* Pro et Entreprise : statut de suivi (5 choix), note, courrier ; Entreprise : « Assigné à ». Essentiel : encart vers Pro.

### Suivi (Pro, Entreprise)

* Ordinateur : tableau en 5 colonnes (À contacter, Contacté, Devis envoyé, Gagné, Perdu), flèches pour faire avancer ou reculer chaque chantier, compteurs « en cours, gagnés, taux de réussite ».
* Téléphone : choix de l'étape en haut, cartes avec bouton d'avancée (le bouton retour est masqué à la première étape).
* Entreprise : filtre par commercial (Tous, Lucas, Sarah, Karim).

### Marché

* Chiffres clés, projets par mois sur 12 mois, répartition par type, communes les plus actives. Les volumes d'Entreprise sont plus élevés (voir la page).

### Mes critères

* Métiers (sélecteur), zone (rayon ou départements et « Toute la France » en Entreprise), type et taille (Pro, Entreprise ; Essentiel voit un encart vers Pro), répartition par commercial (Entreprise), alertes (email du matin, week end) en interrupteurs.
* « Enregistrer » affiche « Enregistré » jusqu'à la prochaine modification (état `saved`).

### Mon compte

* Formules : la formule actuelle marquée « Actuelle », boutons « Passer en … » qui changent la formule de la session et mènent au compte de la nouvelle formule.
* Entreprise : équipe (3 sur 5) et « Inviter un collègue ».
* Mon entreprise : nom, SIRET, téléphone, adresse.
* Facturation et **résiliation en deux temps** : « Résilier mon abonnement » ouvre la confirmation (« Confirmer la résiliation » ou « Garder mon abonnement ») ; une fois confirmé, message avec « Annuler la résiliation ». États : `active`, `asking`, `cancelled`.

### Aide

* Questions fréquentes en accordéon, liens vers Mes critères et Mon compte, bouton « Nous écrire » vers `mailto:amont.pro38@gmail.com`.

## 11. Responsive

* Point de bascule : **820 px**. En dessous, la version téléphone ; au dessus, la version ordinateur.
* Teste à 375, 390, 430, 768, 1024, 1280 et 1440 px. Aucun défilement horizontal de la page (seules les rangées de puces défilent à l'horizontale, sans barre visible).
* Champs en 16 px minimum sur téléphone (sinon iOS zoome).
* Éléments fixes (barre d'onglets, boutons en bas) au dessus de la zone de sécurité de l'iPhone.

## 12. Ordre de travail

1. Lis ce fichier, ouvre quelques pages de `maquette/` et les captures, puis présente ton plan (arborescence, composants partagés, couche de données). Attends mon accord.
2. Socle : Next.js, polices, variables CSS, couche de données, session, composants de base (boutons, puces, carte, sélecteur de métiers, panneaux).
3. Site public : accueil, comment ça marche, exemple de fiche, retirer, informations légales. Ordinateur puis téléphone pour chaque page.
4. Inscription et connexion.
5. Espace abonné : layout (barre latérale et barre d'onglets), puis accueil, chantiers, fiche, suivi, marché, critères, compte, aide, pour les 3 formules.
6. Vérification finale (section 13).

Après chaque étape, compare ton rendu aux captures aux deux largeurs et corrige les écarts avant de passer à la suite.

## 13. Critères de fin

* Les 30 pages de la maquette existent, à l'identique, en version ordinateur et téléphone.
* Parcours complet : accueil, « Choisir Pro », inscription en 4 étapes, espace Pro ; passage en Entreprise puis en Essentiel depuis Mon compte ; résiliation puis annulation ; déconnexion puis connexion.
* Les boutons Précédent et Suivant du navigateur marchent partout ; chaque changement de page repart en haut ; le logo ramène à l'accueil (du site ou de l'espace).
* Aucun lien mort, aucune erreur dans la console, `npm run build` et `npm run lint` sans avertissement.
* Aucun « — » dans les textes, aucun texte inventé.
* Aucune page ne lit les JSON directement : tout passe par `lib/data`.
