# Erudite 42 website

The public website for **Erudite 42** and its product **Parkly**, an event-parking marketplace. The Parkly pages explain what it does; the [app](https://github.com/sidamarnath/Erudite42-Parkly) is where people actually list and book spots.

It's built with React and TypeScript, using [Vite](https://vite.dev). The build turns every page into a static HTML file, so it can be hosted anywhere.

## Pages

| Address | Component | What it is |
|---|---|---|
| `index.html` | `src/pages/CompanyPage.tsx` | Erudite 42 home page |
| `about.html` | `src/pages/AboutPage.tsx` | About Us (blank for now) |
| `parkly.html` | `src/pages/ParklyPage.tsx` | Parkly: how it works, features, host earnings calculator, FAQ |
| `support.html` | `src/pages/SupportPage.tsx` | Help for drivers and hosts |
| `privacy.html` | `src/pages/PrivacyPage.tsx` | Privacy policy (draft) |
| `terms.html` | `src/pages/TermsPage.tsx` | Terms of service (draft) |

Stripe and the App Store both ask for the privacy, terms and support pages, so keep those addresses the same.

The HTML files in the project root only hold each page's title, description and an empty container. To add a page, create the HTML file and the component, then list them in `vite.config.ts` and `src/pages/index.ts`.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
cd parkly-website
npm install      # first time only
npm run dev
```

Then open http://localhost:5173. The page updates as you edit. Press `Ctrl+C` to stop.

Opening the HTML files by double-clicking them doesn't work, because the site has to be built first.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally and updates it as you edit |
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm run preview` | Serves the built site, to check it before publishing |
| `npm run typecheck` | Checks the types only |

## Put it online (GitHub Pages, free)

1. On GitHub, open this repo, then go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
4. After a minute or two the site is live at https://sidamarnath.github.io/parkly-website/

**Source** must not be **Deploy from a branch**: that publishes the unbuilt files, and the pages come up blank.

Every push to `main` updates the live site automatically.

To use your own domain later (for example `parkly.com`), add it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.

## Editing

- **Text:** the Erudite 42 home page, support, privacy and terms are in `src/pages/`. The sections of the Parkly page are in `src/components/parkly/`.
- **Products menu:** add products in `src/components/company/products.ts`.
- **Page titles and descriptions:** the HTML files in the project root.
- **Colors and layout:** `src/company.css` for the top bar and Erudite 42 home page, `src/styles.css` for Parkly. Parkly is cherry red here, while the app is still green.
- **Earnings calculator:** `src/components/parkly/EarningsCalculator.tsx`, with the math in `src/lib/earnings.ts`. It uses the same 15% fee as the app.
- **App screenshots:** `public/assets/screens/`. They're taken from the app's demo mode at 390×844 (2x), then recolored from green to cherry red. Retake them if the app's colors change.

## Before launch

- Have a lawyer review the privacy policy and terms, and remove the "draft" notices.
- Add a support email to `src/pages/SupportPage.tsx`.
- Replace the "Coming soon" store buttons in `src/components/parkly/GetTheApp.tsx` with App Store and Google Play links.
