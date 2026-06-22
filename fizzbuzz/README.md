# FizzBuzz

Une implémentation moderne et scalable de l'algorithme classique FizzBuzz, écrite en TypeScript avec support de règles personnalisées.

## 📋 Description

Ce projet implémente l'algorithme FizzBuzz selon les spécifications suivantes :

- Affiche les nombres de 1 à N
- Remplace les multiples de 3 par **Fizz**
- Remplace les multiples de 5 par **Buzz**
- Remplace les multiples de 3 ET 5 par **FizzBuzz**
- Affiche le nombre lui-même dans tous les autres cas

## 🚀 Installation

```bash
# Cloner le repository
git clone <https://github.com/larryLF/fulll-technical-test.git>

# Accéder au dossier fizzbuzz
cd fizzbuzz

# Installer les dépendances avec pnpm
pnpm install
```

**Prérequis** : Node.js 18+ et pnpm

## 🛠️ Scripts disponibles

```bash
# Lancer le programme principal
pnpm start

# Lancer les tests (mode run)
pnpm test
```

## 🧪 Tests

Le projet inclut une suite de tests complète utilisant **Vitest** :

```bash
# Lancer tous les tests
pnpm test

# Résultats attendus
# ✓ getFizzBuzzValue - returns Fizz for multiples of 3
# ✓ getFizzBuzzValue - returns Buzz for multiples of 5
# ✓ getFizzBuzzValue - returns FizzBuzz for multiples of 3 and 5
# ✓ getFizzBuzzValue - returns the number as string when no rule matches
# ✓ getFizzBuzzValue - supports custom rules
# ✓ fizzBuzz - generates values from 1 to N
# ✓ fizzBuzz - throws for invalid number
```

Les tests couvrent :
- ✅ Cas nominaux (Fizz, Buzz, FizzBuzz)
- ✅ Nombres sans règle appliquée
- ✅ Règles personnalisées
- ✅ Génération complète d'une séquence
- ✅ Validation des entrées (gestion d'erreurs)

## 🏗️ Architecture

### Structure du projet

```
fizzbuzz/
├── src/
│   ├── index.ts              # Point d'entrée principal
│   ├── fizzBuzz.ts           # Logique FizzBuzz (fonctions exportées)
│   ├── tests/
│   │   └── fizzBuzz.test.ts   # Suite de tests Vitest
│   └── ...
├── package.json              # Configuration du projet
└── README.md                 # Ce fichier
```
