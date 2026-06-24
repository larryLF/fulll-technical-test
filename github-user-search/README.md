# GitHub User Search

Une application React permettant de rechercher des utilisateurs GitHub, de les sélectionner, dupliquer et supprimer.

## 📋 Description

Ce projet implémente une interface de recherche d'utilisateurs GitHub avec les fonctionnalités suivantes :

- Recherche en temps réel via l'API GitHub (avec debounce 300ms)
- Annulation automatique des requêtes obsolètes (AbortController)
- Mode édition activable depuis le header
- Sélection individuelle ou globale des utilisateurs
- Duplication des utilisateurs sélectionnés
- Suppression des utilisateurs sélectionnés
- Affichage conditionnel de la toolbar (visible uniquement en mode édition)
- Affichage conditionnel des checkboxes dans les UserCard (mode édition)
- Gestion des erreurs (rate limit, réseau, requête invalide)

## 🚀 Installation

```bash
# Cloner le repository
git clone <https://github.com/larryLF/fulll-technical-test.git>

# Accéder au dossier
cd github-user-search

# Installer les dépendances avec pnpm
pnpm install
```

**Prérequis** : Node.js 18+ et pnpm

## 🛠️ Scripts disponibles

```bash
# Lancer l'application en développement
pnpm dev

# Lancer les tests en mode watch
pnpm test

# Lancer les tests une seule fois
pnpm test:run

# Builder pour la production
pnpm build
```

## 🧪 Tests

Le projet inclut une suite de tests utilisant **Vitest** et **Testing Library** :

```bash
pnpm test:run
```

Les tests couvrent :

- ✅ Hook `useGithubUsers` — fetch, erreurs, AbortError
- ✅ Hook `useUserActions` — duplication, suppression, synchronisation
- ✅ Hook `useSelection` — sélection individuelle, globale, reset
- ✅ Hook `useDebounce` — délai, nettoyage
- ✅ Composant `Header` — rendu, checkbox Edit mode, callbacks
- ✅ Composant `SearchBar` — rendu, interactions
- ✅ Composant `Toolbar` — compteur, actions conditionnelles
- ✅ Composant `UserCard` — rendu, badge dupliqué, sélection conditionnelle en mode édition
- ✅ Intégration `App` — affichage global + toolbar visible uniquement quand Edit mode est activé

## 🏗️ Architecture

### Structure du projet

```
github-user-search/
├── src/
│   ├── App.tsx                  # Composant racine, orchestration des hooks
│   ├── api/
│   │   └── github.ts            # Appels à l'API GitHub
│   ├── hooks/
│   │   ├── useGithubUsers.ts    # Fetch des utilisateurs (lecture seule)
│   │   ├── useUserActions.ts    # État local des mutations (dupliquer, supprimer)
│   │   ├── useSelection.ts      # Gestion de la sélection
│   │   └── useDebounce.ts       # Debounce générique
│   ├── components/
│   │   ├── header/
│   │   │   └── Header.tsx       # Header + toggle Edit mode
│   │   ├── searchBar/
│   │   │   └── SearchBar.tsx    # Champ de recherche
│   │   ├── toolbar/
│   │   │   └── Toolbar.tsx      # Barre d'actions (sélection, dupliquer, supprimer)
│   │   └── userCard/
│   │       └── UserCard.tsx     # Carte utilisateur (checkbox visible en mode édition)
│   ├── types/
│   │   └── github.type.ts       # Types TypeScript
│   └── tests/
│       ├── App.test.tsx         # Test d'intégration du composant App
│       └── ...
├── package.json
└── README.md
```
