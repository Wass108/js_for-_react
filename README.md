# EV Tunisia

Application web de cartographie des **bornes de recharge pour véhicules électriques en Tunisie**. Elle permet de consulter les stations sur une carte 2D/3D, de les rechercher et filtrer, d'afficher leur fiche détaillée et de visualiser les statistiques du réseau.

Les données sont **statiques et sourcées** : aucune API, aucun backend. L'application recalcule simplement les statuts d'ouverture à l'heure de Tunis.

---

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Installation](#installation)
- [Variables d'environnement](#variables-denvironnement)
- [Scripts](#scripts)
- [Structure du projet](#structure-du-projet)
- [Diagrammes](#diagrammes)
- [Données et sources](#données-et-sources)
- [Cartographie 2D / 3D](#cartographie-2d--3d)
- [Routes](#routes)

---

## Fonctionnalités

- **Accueil** : recherche rapide, carte d'aperçu, chiffres clés du réseau (stations, points de charge, puissance installée, stations rapides).
- **Carte interactive** : vue 2D vectorielle et vue 3D avec relief et bâtiments, marqueurs par station, fiche latérale.
- **Liste des stations** : tableau triable (nom, puissance, distance, nord), filtres par recherche, ouverture, puissance, ville, accès et opérateur.
- **Fiche station** : caractéristiques, connecteurs, horaires, accès, estimation du temps de recharge, stations proches.
- **Statistiques** : répartitions par gouvernorat, courant, accès, horaires et opérateurs, station la plus puissante.
- **Responsive** : navigation mobile dédiée, panneau de filtres repliable.

## Stack technique

| Domaine | Technologie |
|---|---|
| Framework | React 18 |
| Build | Vite 7 + `@vitejs/plugin-react` |
| Routage | React Router 6 (`BrowserRouter`) |
| Carte principale | MapLibre GL 6 |
| Vue 3D | Three.js 0.187 , Maptiler , OpenStreetMap |
| Carte de secours | Leaflet 1.9 + react-leaflet 4 |
| Icônes | lucide-react |
| Styles | CSS classique (`index.css`, `relief.css`) |

## Installation

Prérequis : **Node.js 18+** et npm.

```bash
# depuis le dossier EV-tunisia
npm install
npm run dev
```

L'application est alors disponible sur <http://127.0.0.1:5173>.

## Variables d'environnement

Le projet lit une clé **MapTiler** pour le relief et l'imagerie satellite en vue 3D :

```bash
# .env.local
VITE_MAPTILER_KEY=Rm3uU6cvewt259WDfSXS
```

## Scripts

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement Vite sur `127.0.0.1` |
| `npm run build` | Build de production dans `dist/` |

Le build répartit les dépendances en trois morceaux pour limiter le poids : `three`, `maplibre` et le reste des bibliothèques (voir `vite.config.js`).

## Structure du projet

```text
EV-tunisia/
├── index.html                  # Page hôte Vite (div#root, polices, favicon)
├── package.json                # Dépendances et scripts
├── vite.config.js              # Plugin React + découpage des bundles
├── .env.local                  # Clé MapTiler (non versionnée)
├── public/                     # Assets servis à la racine (logos, favicons)
├── docs/
│   ├── Diagramme/              # Diagrammes UML (PNG) + PDF de présentation
│   │   ├── class.png
│   │   ├── Usecase.png
│   │   ├── sequence_recherche.png
│   │   └── sequence_statistiques.png
│   ├── presntation/
│   │   └── EV-Tunisia.pdf      # Présentation du projet
│   └── sources/
│       └── tunisie-natural-earth.geojson
└── src/
    ├── main.jsx                # Point d'entrée : ReactDOM + BrowserRouter
    ├── App.jsx                 # Layout global, état des filtres, routes
    ├── index.css               # Feuille de style principale
    ├── relief.css              # Styles de la vue 3D / relief
    ├── pages/                  # Un fichier par écran
    │   ├── Accueil.jsx
    │   ├── PageCarte.jsx
    │   ├── PageBornes.jsx
    │   ├── PageDetail.jsx
    │   ├── PageStatistiques.jsx
    │   └── NotFound.jsx
    ├── components/
    │   ├── bornes/             # Badges, fiches, tableaux, panneaux station
    │   ├── carte/              # MapLibre, Leaflet, relief, 3D, marqueurs
    │   ├── layout/             # Header, Footer, BottomNav, Logo, sources
    │   ├── recherche/          # Barre de recherche et filtres
    │   └── statistiques/       # Graphiques et tableaux de statistiques
    ├── hooks/
    │   ├── useMaintenant.js    # Horloge partagée (rafraîchie chaque minute)
    │   ├── useFiltresBornes.js # État et application des filtres
    │   └── useApparition.js    # Animations au changement de page
    ├── data/
    │   ├── bornes.js           # Tableau statique des stations (source de vérité)
    │   ├── sources.js          # Crédits et date du relevé
    │   └── tunisieContour.js   # Contour du pays (masque, carte Leaflet)
    └── utils/                  # Logique pure, sans React
        ├── filtres.js          # Recherche, tri, filtres chaînés
        ├── horaires.js         # Statut ouvert/fermé en heure de Tunis
        ├── statistiques.js     # Totaux et répartitions
        ├── distances.js        # Haversine et stations proches
        ├── recharge.js         # Estimation du temps de recharge
        ├── format.js           # Formatage français
        ├── acces.js            # Libellés et descriptions d'accès
        ├── carte.js            # Projection SVG du contour
        ├── carteLibre.js       # Style MapLibre et cadrage
        ├── projection.js       # lat/lng → scène 3D
        ├── geometrieCarte.js   # Géométrie (point dans polygone, distances)
        ├── masqueTunisie.js    # Masque du pays
        ├── faisceaux.js        # Marqueurs et couches de stations
        ├── maquettes.js        # Configuration des maquettes 3D
        ├── batiments.js        # Bâtiments extrudés
        └── sourcesRelief.js    # Sources de relief et satellite
```

## Diagrammes

Tous les diagrammes du projet se trouvent dans **`docs/Diagramme/`**. La présentation complète est dans **`docs/presentation/EV-Tunisia.pdf`**.

| Diagramme | Fichier |
|---|---|
| Classes | [`docs/Diagramme/class.png`](docs/Diagramme/class.png) |
| Cas d'utilisation | [`docs/Diagramme/Usecase.png`](docs/Diagramme/Usecase.png) |
| Séquence — recherche | [`docs/Diagramme/sequence_recherche.png`](docs/Diagramme/sequence_recherche.png) |
| Séquence — statistiques | [`docs/Diagramme/sequence_statistiques.png`](docs/Diagramme/sequence_statistiques.png) |
| Présentation (PDF) | [`docs/presntation/EV-Tunisia.pdf`](docs/presntation/EV-Tunisia.pdf) |


## Données et sources

- **57 stations** réparties sur le territoire, décrites dans [`src/data/bornes.js`](src/data/bornes.js).
- Champs principaux : identifiant, nom, ville, gouvernorat, opérateur, coordonnées, courant (AC/DC/AC-DC), puissance, types de prise, nombre de bornes et de points, horaires, conditions d'accès et URL de source.
- Relevé de référence : **23/11/2026** (voir `src/data/sources.js`).
- Sources : TotalEnergies Tunisie, BYD Tunisie, Open Charge Map, charge.tn, OpenStreetMap, Esri, Natural Earth.

Chaque fiche indique sa source et, le cas échéant, une source complémentaire. Les horaires non publiés ne sont jamais supposés ouverts.

## Cartographie 2D / 3D

Le moteur principal est **MapLibre GL** (`components/carte/CarteLibre.jsx`) :

- fond vectoriel, relief et imagerie satellite ;
- vue 3D avec bâtiments extrudés et maquettes de stations via **Three.js** ;
- marqueurs colorés selon l'accès et la puissance ;
- repli automatique vers **Leaflet** (`CarteTunisie.jsx`) si WebGL n'est pas disponible.

## Routes

| Route | Page | Description |
|---|---|---|
| `/` | `Accueil` | Héro, recherche, carte d'aperçu, chiffres clés |
| `/carte` | `PageCarte` | Carte interactive 2D/3D et panneau de filtres |
| `/bornes` | `PageBornes` | Liste des stations et panneau de détail |
| `/bornes/:id` | `PageDetail` | Fiche d'une station et stations proches |
| `/statistiques` | `PageStatistiques` | Statistiques et graphiques du réseau |
| `*` | `NotFound` | Page 404 |

---
