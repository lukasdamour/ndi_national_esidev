# 🌱 La NIRDvolution

![Statut du projet](https://img.shields.io/badge/Statut-En_D%C3%A9veloppement-green)
![License](https://img.shields.io/badge/License-AGPL%20v3.0-blue)
![Tech](https://img.shields.io/badge/HTML5-CSS3-orange)
![Green IT](https://img.shields.io/badge/Focus-Num%C3%A9rique%20Responsable-forestgreen)

Le site est disponible [ici](https://ndi.inge.ovh)
> **"La plateforme, c'est la démarche NIRD."**

**La NIRDvolution** est une plateforme web éducative et interactive dédiée à la promotion du Numérique Responsable. Elle vise à accompagner les utilisateurs (particuliers, établissements scolaires, collectivités) dans une démarche de sobriété numérique à travers le diagnostic, la réparation et l'adoption de logiciels libres.

---

## 📖 Table des matières

- [🌱 La NIRDvolution](#-la-nirdvolution)
  - [📖 Table des matières](#-table-des-matières)
  - [🌍 Le Concept NIRD](#-le-concept-nird)
  - [✨ Fonctionnalités Clés](#-fonctionnalités-clés)
    - [1. 🔍 Moteur de Recherche Centralisé \& Intelligent](#1--moteur-de-recherche-centralisé--intelligent)
    - [2. 🛠️ Guides de Diagnostic et Réparation](#2-️-guides-de-diagnostic-et-réparation)
    - [3. 🎮 Jeu "Construis ton Numérique"](#3--jeu-construis-ton-numérique)
    - [4. 🧰 La Boîte à Outils Libre](#4--la-boîte-à-outils-libre)
  - [🎨 Aperçu du Projet](#-aperçu-du-projet)
  - [💻 Technologies Utilisées](#-technologies-utilisées)
  - [🚀 Installation et Lancement](#-installation-et-lancement)
    - [Prérequis](#prérequis)
    - [Méthode Recommandée (VS Code)](#méthode-recommandée-vs-code)
    - [Méthode Python (Ligne de commande)](#méthode-python-ligne-de-commande)
  - [📂 Structure du Projet](#-structure-du-projet)

---

## 🌍 Le Concept NIRD

Ce projet s'articule autour de l'acronyme **NIRD**, qui définit notre vision d'un numérique durable :

* **N**umérique : Comprendre les outils que nous utilisons.
* **I**nclusif : Rendre la technologie accessible à tous, sans barrière financière.
* **R**esponsable : Faire des choix éthiques (protection des données, vie privée).
* **D**urable : Prolonger la durée de vie du matériel pour réduire l'empreinte carbone.

---

## ✨ Fonctionnalités Clés

### 1. 🔍 Moteur de Recherche Centralisé & Intelligent
Une barre de recherche intuitive située au cœur de l'accueil permet aux utilisateurs de poser des questions naturelles (ex: *"Mon PC est lent"*).
* **Technologie :** Récupération dynamique (`fetch`) du contenu des pages de catégories pour proposer des suggestions en temps réel.

### 2. 🛠️ Guides de Diagnostic et Réparation
Des fiches détaillées pour résoudre les problèmes courants (batterie, écran bleu, obsolescence logicielle) sur différents appareils (PC, Smartphone, Électroménager).
* **Comparatif Visuel :** Chaque fiche compare la solution "Facilité" (Rachat/Pollution) vs la solution "NIRD" (Réparation/Logiciel Libre), avec un système de badge "Recommandé".

### 3. 🎮 Jeu "Construis ton Numérique"
Un mini-jeu interactif (`jeu.html`) où l'utilisateur incarne un décideur (DSI, Directeur d'école).
* **Mécanique :** Choix multiples avec conséquences sur des jauges (Liberté, Budget, Maintenance).
* **Objectif :** Atteindre un alignement NIRD optimal.

### 4. 🧰 La Boîte à Outils Libre
Une section dédiée (`productivite.html`) présentant des alternatives Open Source aux logiciels propriétaires, classées par "Mentalité" (Productivité, Créativité, Gaming, etc.).
* **Bulles Interactives :** Des modales s'ouvrent pour détailler chaque logiciel sans quitter la page.

---

## 🎨 Aperçu du Projet

Le design utilise un thème **Dark Mode** moderne avec des effets de **Glassmorphism** (flou d'arrière-plan) et des effets de lumière ("Glow") pour une immersion futuriste mais sobre.

* **Accueil :** Barre de recherche immersive et accès rapide aux catégories.
* **Catégories :** Cartes interactives avec système de tags filtrables.
* **Explications :** Mise en page comparative pour guider la décision.

---

## 💻 Technologies Utilisées

Ce projet a été conçu dans une optique d'**éco-conception web** : pas de frameworks lourds, pas de dépendances inutiles.

* **HTML5 :** Structure sémantique et accessible.
* **CSS3 :**
    * Utilisation de variables CSS (`:root`) pour une maintenance aisée.
    * Flexbox & CSS Grid pour la mise en page.
    * Animations légères (transitions, hover).
* **JavaScript (Vanilla) :**
    * Manipulation du DOM sans jQuery.
    * Utilisation de `fetch API` et `DOMParser` pour le moteur de recherche.
    * Gestion des événements pour le jeu et les modales.

---

## 🚀 Installation et Lancement

⚠️ **Important :** En raison de l'utilisation de `fetch()` pour le moteur de recherche dynamique, ce projet ne peut pas fonctionner correctement en ouvrant simplement les fichiers `.html` dans le navigateur (problème de politique CORS).

### Prérequis
* Un navigateur web moderne (Firefox, Chrome, Edge).
* Un éditeur de code (VS Code recommandé).

### Méthode Recommandée (VS Code)
1.  Clonez ce dépôt :
    ```bash
    git clone https://github.com/lukasdamour/ndi_national_esidev.git
    ```
2.  Ouvrez le dossier du projet dans **VS Code**.
3.  Installez l'extension **"Live Server"**.
4.  Faites un clic droit sur `index.html` et choisissez **"Open with Live Server"**.

### Méthode Python (Ligne de commande)
Si vous avez Python installé :
1.  Ouvrez un terminal dans le dossier du projet.
2.  Lancez un serveur HTTP simple :
    ```bash
    python -m http.server 8000
    ```
3.  Ouvrez votre navigateur à l'adresse `http://localhost:8000`.

---

## 📂 Structure du Projet

```text
/
├── index.html              # Page d'accueil (Recherche & Présentation)
├── ordi_home.html          # Catégorie Ordinateurs
├── phone_home.html         # Catégorie Téléphones
├── electro_home.html       # Catégorie Électroménager
├── productivite.html       # Boîte à outils logiciels libres
├── jeu.html                # Jeu interactif NIRD
├── explication_*.html      # Fiches de solutions détaillées (8+ fichiers)
│
├── Style/                  # Dossier CSS
│   ├── style.css           # Styles globaux & Accueil
│   ├── question.css        # Styles des cartes et grilles
│   ├── explication.css     # Styles des fiches solutions
│   ├── productivite.css    # Styles de la boîte à outils
│   └── jeu.css             # Styles spécifiques au jeu
│
├── img/                    # Images et icônes
│
├── global_search.js        # Script du moteur de recherche central
├── filter.js               # Script de filtrage par tags
├── productivite.js         # Gestion des modales
├── jeu.js                  # Logique du jeu
└── LICENSE                 # Fichier de licence AGPL v3.0