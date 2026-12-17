# The Pangasinan Heritage Digital Showcase

**Project Title:** The Pangasinan Heritage Digital Showcase  
**Student Name:** Princess  
**Selected Framework:** Nuxt.js (Nuxt 3 — Static Site Generation)

**Live Website:**  
https://ronneljefferson61-maker.github.io/pangasinan-heritage-digital-showcase/

---

## Overview

Activity 2 transforms the Activity 1.1 prototype for the Pangasinan Provincial Tourism Office into a statically generated (SSG), mobile-first, accessible (WCAG 2.1 AA), and fast-loading JAMstack web application deployed on GitHub Pages.

### Featured Heritage Sites
- **Hundred Islands** — Alaminos City
- **Bolinao Lighthouse** — Bolinao, Pangasinan
- **Balungao Hot Spring** — Balungao, Pangasinan

---

## Atomic Design Architecture

```text
components/
├── atoms/
│   ├── BaseBadge.vue          # Category & hero pill badges
│   ├── BaseButton.vue         # Primary, secondary, and link buttons/NuxtLinks
│   ├── BaseIcon.vue           # Lightweight accessible Unicode icons
│   └── BaseImage.vue          # BaseURL-aware optimized responsive images
├── molecules/
│   ├── HeritageCard.vue       # Destination preview card
│   ├── NavItem.vue            # Active-aware navigation link
│   └── SearchForm.vue         # Accessible live directory search form
└── organisms/
    ├── HeaderNavigation.vue   # Sticky header + collapsible mobile menu
    ├── HeroSection.vue        # Photographic hero with readable scrim
    ├── HeritageGrid.vue       # Responsive 3 → 2 → 1 destination grid
    ├── QuickFactsBar.vue      # Province highlights bar
    ├── ResponsibleTourismBanner.vue
    ├── SiteFooter.vue         # Semantic footer navigation
    └── SiteStoryModal.vue     # Keyboard-accessible destination story dialog
```

- **Decoupled Content:** `data/heritageSites.ts`
- **Static Pages (SSG):** `pages/index.vue` (`/`), `pages/sites.vue` (`/sites`), `pages/about.vue` (`/about`)
- **Deployment:** Automated GitHub Actions workflow (`.github/workflows/deploy.yml`) deploying `.output/public` to GitHub Pages.

---

## Local Development & Static Generation

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Generate static site for GitHub Pages (.output/public)
npm run generate

# Preview generated static output locally
npm run preview
```
