# parkly-website

The public website for **Parkly**, an event-parking marketplace. The site explains what Parkly does; the [app](https://github.com/sidamarnath/Erudite42-Parkly) is where people actually list and book spots.

It's a plain static site: HTML, CSS and a little JavaScript. There's no build step and nothing to install.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home page: how it works, features, host earnings calculator, FAQ |
| `support.html` | Help for drivers and hosts |
| `privacy.html` | Privacy policy (draft) |
| `terms.html` | Terms of service (draft) |

Stripe and the App Store both ask for the privacy, terms and support pages.

## Run it on your computer

Open `index.html` in your browser by double-clicking it.

Or serve it locally, which behaves exactly like the live site:

```bash
cd parkly-website
python3 -m http.server 8000
```

Then open http://localhost:8000. Press `Ctrl+C` to stop.

## Put it online (GitHub Pages, free)

1. On GitHub, open this repo, then go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. After a minute or two the site is live at https://sidamarnath.github.io/parkly-website/

Every push to `main` updates the live site automatically.

To use your own domain later (for example `parkly.com`), add it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.

## Editing

- **Text:** edit the HTML files directly.
- **Colors and layout:** `assets/css/style.css`. The colors match the app.
- **Earnings calculator:** `assets/js/main.js`. It uses the same 15% fee as the app.
- **App screenshots:** `assets/screens/`. They're taken from the app's demo mode at 390×844 (2x).

## Before launch

- Have a lawyer review `privacy.html` and `terms.html`, and remove the "draft" notices.
- Add a support email to `support.html`.
- Replace the "Coming soon" store buttons in `index.html` with App Store and Google Play links.
