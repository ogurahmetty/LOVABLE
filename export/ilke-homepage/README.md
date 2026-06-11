# İLKE FREIGHT — Homepage (publish-ready)

Static site, no build step. `index.html` + 2 stylesheets + 2 scripts + assets.
The only external dependency is `globe.gl` (loaded from unpkg CDN) and Google
Fonts — both need internet, which any published site has.

## Files
- `index.html` — the page (Tweaks design-review panel stripped out)
- `colors_and_type.css` — brand tokens + typography
- `homepage.css` — page layout
- `hero-globe.js` — animated globe in the hero
- `i18n.js` — EN / TR / RU language switcher
- `assets/` — logo mark + fleet photo

## Option A — Lovable
Lovable builds React apps, so a plain HTML site doesn't drop in directly.
Two ways that work:

1. **GitHub import (recommended):** push this folder to a GitHub repo,
   then in Lovable choose *Import from GitHub*. Ask Lovable to
   "serve this static site as-is" or to convert it into a React page —
   it will keep the CSS/JS and publish it on a lovable.app URL
   (custom domain supported on paid plans).
2. **Paste-in:** create a blank Lovable project and paste the contents of
   `index.html`, `homepage.css`, `colors_and_type.css`, `hero-globe.js`
   and `i18n.js` into the chat, asking it to recreate the page faithfully.
   Upload `assets/fleet.jpg` and `assets/logo-mark.png` to the project.

## Option B — simpler for a static page
This folder works as-is on any static host — often easier than Lovable
for a page like this:
- **Netlify Drop** (drop.netlify.com): drag the folder in, get a URL in seconds.
- **Vercel**: `vercel deploy` or drag-and-drop in the dashboard.
- **GitHub Pages**: push to a repo, enable Pages on the main branch.

Then point your domain (ilkefreight.com) at the host via DNS.
