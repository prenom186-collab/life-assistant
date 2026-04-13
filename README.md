# 🧠 Life Assistant — Tâches + Calendrier + Rappels

Application SaaS freemium construite avec Next.js 14.

## Stack
- **Next.js 14** (App Router + TypeScript)
- **Tailwind CSS** (dark mode)
- **Stripe** (paiements freemium)
- **Supabase** (auth + DB) — optionnel pour commencer

## Démarrage rapide

```bash
cd life-assistant
npm install
cp .env.example .env.local
npm run dev
```

L'app tourne sur http://localhost:3000

## Déploiement Vercel (5 minutes)

1. Push sur GitHub
2. Importer le repo sur [vercel.com](https://vercel.com)
3. Ajouter les variables d'env (Stripe, Supabase)
4. Deploy !

## Modèle freemium

| Gratuit | Pro (5€/mois) |
|---------|---------------|
| 3 tâches max | Illimité |
| 3 événements max | Illimité |
| 3 rappels max | Illimité |

## Variables d'environnement

Voir `.env.example` pour la liste complète.

### Stripe
1. Créer un compte sur [stripe.com](https://stripe.com)
2. Créer un produit "Life Assistant Pro" à 5€/mois
3. Copier les clés dans `.env.local`

### Supabase (optionnel)
1. Créer un projet sur [supabase.com](https://supabase.com)
2. Copier l'URL et les clés dans `.env.local`

## Structure

```
src/
  app/
    page.tsx          # Dashboard principal
    layout.tsx        # Layout global
    globals.css       # Styles Tailwind
  components/
    TasksPanel.tsx    # Gestion des tâches
    CalendarPanel.tsx # Calendrier mensuel
    RemindersPanel.tsx # Rappels avec date/heure
    UpgradeModal.tsx  # Modal de mise à niveau Pro
```
