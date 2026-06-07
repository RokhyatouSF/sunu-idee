# Sunu-Idées Cloud

## Plateforme intelligente de gestion et de partage d’idées

Sunu-Idées Cloud est une application web moderne permettant à une communauté d’utilisateurs de partager, organiser et gérer des idées de manière collaborative.

Chaque idée est automatiquement analysée par une intelligence artificielle afin d’être classée dans une catégorie pertinente. Les données sont ensuite stockées dans une base cloud et synchronisées en temps réel.

---

## Démonstration

Accès à l’application en ligne : https://sunu-idee-delta.vercel.app/

---

## Objectifs du projet

Ce projet a été réalisé dans un cadre pédagogique afin de maîtriser les concepts suivants :

- Développement d’applications web modernes (SPA)
- Intégration d’API externes
- Utilisation d’une base de données cloud (Supabase)
- Intégration d’intelligence artificielle via OpenRouter
- Déploiement d’une application web en production

---

## Fonctionnalités

### Analyse automatique par intelligence artificielle
Chaque idée est analysée automatiquement afin de déterminer sa catégorie (pédagogie, événement, vie de campus, amélioration technique).

### Stockage cloud en temps réel
Les données sont centralisées dans Supabase, garantissant une synchronisation immédiate entre tous les utilisateurs.

### Gestion complète des idées (CRUD)
- Création d’idées
- Lecture en temps réel
- Modification des idées
- Suppression des idées

### Interface utilisateur
Interface simple, moderne et responsive adaptée à tous les écrans.

---

## Architecture du projet

```text
src/
├── api/
│   ├── supabase.js
│   └── openrouter.js
│
├── ui/
│   └── ideas.js
│
├── main.js



---

## Technologies utilisées

- HTML5 / CSS3 / JavaScript (ES Modules)
- Vite.js (outil de build moderne)
- Supabase (base de données cloud)
- OpenRouter AI (intelligence artificielle)
- Vercel (déploiement)

---

## Configuration

Pour exécuter le projet en local, il est nécessaire de créer un fichier `.env` :
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_OPENROUTER_API_KEY=your_openrouter_api_key


Ces informations doivent rester confidentielles et ne doivent jamais être exposées publiquement.

---

## Installation en local

```bash
git clone https://github.com/RokhyatouSF/sunu-idee.git

cd sunu-idee

npm install

npm run dev
