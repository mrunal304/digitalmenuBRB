# Bomb Rolls & Bowls — QR Digital Menu

A premium, mobile-first QR-code digital menu for **Bomb Rolls & Bowls** restaurant. Customers scan a QR code, land on a beautiful homepage, browse categories, and view dish details. No backend, no ordering — pure frontend experience.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite` plugin)
- **Animations**: Framer Motion
- **Icons**: React Icons (FI set)
- **Fonts**: System sans-serif + Georgia serif

## Design

- **Color palette**: Deep red (#C0181A), orange (#E8420D), gold (#F5B800), near-black (#0D0000)
- **Mobile-first**: Capped at 480px max-width, designed for phone screens
- **Dark premium**: Dark backgrounds, glassmorphism cards, glow effects
- **Smooth page transitions** with Framer Motion AnimatePresence

## Architecture

```
src/
  pages/
    HomePage.tsx          - Full-screen landing with hero + View Menu CTA
    CategoryListPage.tsx  - Compact 2-col grid of categories + special card
    CategoryDetailPage.tsx - 2-col dish grid with badges and pricing
  data/
    menuData.ts           - All static menu data (categories + dishes)
  App.tsx                 - Screen state machine (home → categories → detail)
  main.tsx                - React entry point
  index.css               - Tailwind base + custom utilities

public/
  hero-food.png           - Hero image (from brand reference)
  icon.svg                - Favicon
```

## Screen Flow

```
QR Scan → Homepage → [View Menu] → Category List → [tap category] → Category Detail → [back]
```

## Categories

Rolls · Bowls · Panini · Salads · Nachos · Loaded Fries · Quesadillas · **Build Your Own Bowl** (special)

## Development

```bash
npm run dev    # Start dev server on port 5000
npm run build  # Static build → dist/
```

## Deployment

Configured as a **static** deployment:
- **Build**: `npm run build`
- **Public dir**: `dist`

## Customization

- Update `src/data/menuData.ts` to add/edit categories and dishes
- Swap `public/hero-food.png` for a custom hero image
- Adjust CSS variables in `src/index.css` for brand color changes
