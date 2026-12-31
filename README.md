# Nexbit

A responsive, frontend-only e-commerce storefront for **Nexbit** everyday productivity gadgets. Built with React, TypeScript, Vite, Tailwind CSS, React Router (`HashRouter`), Lucide icons, and Framer Motion.

## Features

- **Dark & Light Themes**: Dark navy/charcoal theme by default with a persistent light mode toggle.
- **16-Product Typed Catalog**: Audio, wearables, smart home, and workspace accessories priced in Indian Rupees (₹), illustrated with bundled local SVG artwork so images never break.
- **Home**: Hero showcase, featured categories, trending products, "Why Nexbit", newsletter signup, and footer.
- **Shop**: Live search, URL-synced category filters, price bands, and sorting (featured, price, rating, name).
- **Product Detail Page**: Multi-view gallery (Studio, Close-Up, Dimensions), ratings, stock status, quantity selector, specs table, wishlist toggle, and related gadgets.
- **Cart & Drawer**: Slide-out cart drawer plus a dedicated full cart page with quantity steppers, free-shipping progress, and totals persisted in `localStorage`.
- **Checkout**: Validated Indian shipping address form and a clearly labelled **demo payment step** (no real card or payment details are ever collected).
- **Additional Pages**: Wishlist, About, Contact, and 404.

## Local Setup

Requirements: **Node.js 22 LTS** (or Node 20+) and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server on port 3000 |
| `npm run build` | Build the static production bundle into `dist/` |
| `npm run preview` | Preview the built `dist/` site locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |

## Project Structure

```text
src/
  assets/images/   # 16 local SVG product illustrations
  components/      # Header, Footer, Layout, ProductCard, ProductGallery, CartDrawer, etc.
  context/         # StoreContext (cart, wishlist, theme, toasts persisted in localStorage)
  data/            # Typed 16-gadget catalog and INR currency helpers
  pages/           # Home, Shop, Product, Cart, Checkout, Wishlist, About, Contact, 404
  App.tsx          # HashRouter route definitions
  index.css        # Tailwind v4 theme tokens and dark-mode custom variant
```

## Deploy to GitHub Pages

This project uses `base: './'` in `vite.config.ts` and `HashRouter` for client-side routing, so it deploys cleanly to any GitHub Pages subpath (`https://<user>.github.io/<repo>/`).

1. Push this repository to GitHub with `main` as your default branch.
2. In your repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions** (do **not** choose *Deploy from a branch*, which serves the unbuilt `index.html` and causes a blank page).
4. Every push to `main` automatically runs `.github/workflows/deploy.yml`, builds `dist/` with Node 22 LTS, and publishes to GitHub Pages.
5. You can also trigger a deployment manually from the **Actions** tab via `workflow_dispatch`.

### Troubleshooting a blank page on GitHub Pages

- **Wrong Pages source**: Confirm **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**. If it is set to *Deploy from a branch (`main` / root)*, the browser tries to load `/src/main.tsx` directly and renders a blank screen.
- **Workflow did not run or failed**: Open the **Actions** tab in your repository and verify that **Deploy Nexbit to GitHub Pages** completed with a green checkmark.
- **Cached old page**: Open the published link with a trailing slash (`https://<user>.github.io/<repo>/`) and do a hard refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`).
- **Missing `.nojekyll`**: This repo includes `public/.nojekyll`, which Vite copies into `dist/` so GitHub Pages serves the compiled bundle directly.
