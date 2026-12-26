# Portfolio — MohammedAwol Seid Ahmed (Habib)

A modern, responsive personal portfolio built with pure **HTML5, CSS3, and vanilla JavaScript** — zero build step required, instant load times, dark & light mode, interactive case-study modals, and a built-in printable Resume/CV.

## What's Inside

- `index.html` — Semantic, accessible portfolio featuring your real GitHub projects and TikTok `@suna_guy1` social media showcase.
- `styles.css` — Warm Obsidian dark theme (default) + Ivory light mode with amber-gold accent harmonized with your portrait photo.
- `script.js` — Interactive filtering, case-study modals, theme persistence, scroll progress, social media workflow tabs, copy-to-clipboard actions, and contact form validation.
- `assets/habib-portrait.jpg` — Your uploaded portrait photo.

## Quick Customization (1 Minute)

Open `script.js` and edit `PORTFOLIO_CONFIG` at the top to add your real contact email address:

```js
const PORTFOLIO_CONFIG = {
  fullName: 'MohammedAwol Seid Ahmed (Habib)',
  email: 'your-real-email@gmail.com',
  githubUrl: 'https://github.com/habibseidpc-art',
  tiktokHandle: '@suna_guy1',
  tiktokUrl: 'https://www.tiktok.com/@suna_guy1',
};
```

Once you set `email`, the **Direct Email** button, the **Contact Form**, and the **Print / Save Resume PDF** view will automatically include it.

## Deploy Free in 2 Minutes

### Option A — GitHub Pages
1. Create a repo on GitHub (e.g. `habib-portfolio` or `habibseidpc-art.github.io`).
2. Push `index.html`, `styles.css`, `script.js`, and `assets/`.
3. Go to **Settings → Pages → Source: Deploy from main branch**.

### Option B — Vercel (Fastest)
1. Push this folder to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Click **Deploy** — live in ~20 seconds!
