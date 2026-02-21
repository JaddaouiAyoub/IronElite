# IRON ELITE - Fitness Premium

Site web complet pour une marque de fitness haut de gamme. Design premium, animations fluides, et expérience utilisateur optimale.

## 🚀 Démo

Le site est déployé et accessible en ligne.

## 🛠 Stack Technique

- **React 18+** - Framework UI
- **Vite** - Build tool rapide
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling utilitaire
- **Framer Motion** - Animations premium
- **React Router DOM** - Navigation
- **Lucide Icons** - Icônes modernes
- **Recharts** - Graphiques et dataviz
- **shadcn/ui** - Composants UI accessibles

## 📁 Architecture du Projet

```
src/
├── components/
│   ├── layout/          # Layout components (Navbar, Footer, etc.)
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── BackToTop.tsx
│   └── ui/              # UI components réutilisables
│       ├── AnimatedCounter.tsx
│       ├── ScrollReveal.tsx
│       ├── StaggerContainer.tsx
│       ├── GlowButton.tsx
│       ├── GlassCard.tsx
│       └── SectionBadge.tsx
├── pages/               # Pages de l'application
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Programs.tsx
│   ├── Pricing.tsx
│   ├── Blog.tsx
│   ├── Contact.tsx
│   └── MemberDashboard.tsx
├── sections/            # Sections de la page d'accueil
│   ├── Hero.tsx
│   ├── Stats.tsx
│   ├── Services.tsx
│   ├── Programs.tsx
│   ├── Testimonials.tsx
│   ├── Coaches.tsx
│   ├── PricingPreview.tsx
│   └── CTA.tsx
├── hooks/               # Custom React hooks
│   ├── useScrollAnimation.ts
│   ├── useCounter.ts
│   └── useScrollProgress.ts
├── data/                # Données mock
│   └── mockData.ts
├── types/               # Types TypeScript
│   └── index.ts
├── App.tsx              # Composant racine avec routing
├── main.tsx             # Point d'entrée
└── index.css            # Styles globaux
```

## 🎨 Design System

### Couleurs
- **Primary:** `#E10600` (Rouge intense)
- **Dark:** `#0B0B0F`
- **Dark Secondary:** `#1C1F26`
- **Light:** `#FFFFFF`
- **Muted:** `#A7A9BE`

### Typographie
- **Font:** Inter (Google Fonts)
- **Headings:** 800 weight, tight tracking
- **Body:** 400 weight, comfortable line-height

### Animations
- Fade-in on scroll
- Slide-up sections
- Stagger animations
- Hover scale effects
- Smooth page transitions
- Animated counters

## 📱 Pages

1. **Home** - Page d'accueil avec hero, stats, services, programmes, témoignages, coachs, tarifs
2. **About** - Histoire, mission, vision, valeurs, équipe
3. **Programs** - Liste des programmes avec filtres et détails
4. **Pricing** - Formules tarifaires avec comparaison et FAQ
5. **Blog** - Articles avec recherche et catégories
6. **Contact** - Formulaire et informations de contact
7. **Member Dashboard** - Dashboard membre avec statistiques et planning

## 🚀 Lancer le projet

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation

```bash
# Cloner le projet
git clone <repo-url>
cd iron-elite

# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Build pour production
npm run build

# Preview du build
npm run preview
```

## 🔧 Configuration

### Variables d'environnement
Créer un fichier `.env` à la racine:

```env
VITE_API_URL=your_api_url
VITE_APP_NAME=IRON ELITE
```

## 📦 Dépendances principales

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.294.0",
    "recharts": "^2.10.0",
    "@radix-ui/react-*": "latest",
    "tailwindcss": "^3.4.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  }
}
```

## ✨ Fonctionnalités

- ✅ Design responsive (mobile-first)
- ✅ Animations fluides avec Framer Motion
- ✅ Navigation smooth scroll
- ✅ Compteurs animés
- ✅ Glassmorphism effects
- ✅ Dark theme premium
- ✅ SEO optimisé
- ✅ Accessibilité (ARIA, focus states)
- ✅ Lazy loading images
- ✅ Page transitions
- ✅ Scroll progress indicator
- ✅ Back to top button

## 📝 Scripts disponibles

- `npm run dev` - Mode développement
- `npm run build` - Build production
- `npm run preview` - Preview du build
- `npm run lint` - Linting

## 🏗 Build Production

Le build est optimisé avec:
- Tree-shaking
- Code splitting
- Asset compression
- Minification
- Cache-busting hashes

## 📄 Licence

Propriétaire - IRON ELITE

---

Développé avec ❤️ par l'équipe IRON ELITE
