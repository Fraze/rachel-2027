# Rachel's 2027 Sanctuary

Personalized Christmas 2026 web app gift for Rachel, designed for **https://rachel.fraze.family** (`fraze.family` on Porkbun).

## What's Inside
- `index.html` — Clean, self-contained Vanilla HTML/CSS/JS source referencing `assets/*.jpg` (zero runtime Tailwind CDN, zero console errors, responsive across desktop and mobile).
- `assets/` — All 8 custom anime illustrations:
  - `hero-rachel-amber.jpg` — Hero spread (Rachel sipping herbal tea by a starry twilight window with Amber)
  - `teddy-main.jpg` — **Teddy** (Main character: Christmas wax-seal reveal, header, Passport, Teddy companion, Reveal Card, Stuffie Crew #1)
  - `teddy-sewing.jpg` — **Teddy** (Sewing passes)
  - `oxy-onsen-spa.jpg` — **Oxy** (Yuan Spa Bellevue pass)
  - `amber-herbal-tea.jpg` — **Amber** (Herbal Tea & Sunday Sleep-In passes)
  - `squid-anime-night.jpg` — **Squid** (Anime Nights & Kinokuniya/Uwajimaya passes)
  - `long-dog-chef.jpg` — **Long Dog** (Emergency Dinner Takeover + Studio banner)
  - `caterpillar-family.jpg` — **Caterpillar Family** (Wildcard pass, Passport header, 2027 Omikuji Fortune)
- `dist/index.html` — Single-file build with all 8 images compressed & base64-inlined (`python3 build.py`).
- `CNAME` — Configured for `rachel.fraze.family` on GitHub Pages.
- `build.py` — Rebuilds `dist/index.html` from `index.html` + `assets/`.

## Key Highlights
- **Christmas Morning Wax-Seal Unwrap:** First visit greets Rachel with a wax-sealed keepsake envelope (`R · 2027`) held by Teddy (replayable anytime from the footer).
- **Daylight Sunroom & Starlight Twilight Themes:** Warm washi-paper daylight palette + deep twilight indigo mode matching the hero artwork.
- **2027 Passport & Hanko Stamp Book:** Collect vermilion Japanese hanko stamps for all 6 stuffies (`縫` Teddy, `湯` Oxy, `茶` Amber, `映` Squid, `休` Long Dog, `旅` Caterpillars) plus save a **2027 Memory Note** on every claimed pass.
- **Instant Utility:** Mood filters (*I'm wiped out*, *I want to sew*, *Get out of the house*, *Cozy night in*), one-tap quick-pick request chips, `.ics` calendar export, one-tap SMS (`sms:`) + email + webhook auto-notify (`ntfy.sh`, Formspree, Discord, Zapier), JSON export/import backup, and a letterpress-style Printable Christmas Reveal Card with QR code.
- **No Coffee Rule:** Strictly herbal tea everywhere.
- **Audio:** 3 warm Web Audio API tracks (*Sakura Lo-Fi*, *Kawaii Gacha Pop*, *Starlight Music Box*) with ambient echo tail, volume slider, and soft SFX toggle.

## Publishing to `https://rachel.fraze.family` via GitHub Pages + Porkbun
1. Push this folder to a public GitHub repo under `Fraze` (e.g., `Fraze/rachel-2027`).
2. In the GitHub repo: **Settings → Pages → Build and deployment → Deploy from a branch (`main`, `/ (root)`)**. The included `CNAME` file automatically binds `rachel.fraze.family`.
3. In Porkbun DNS for `fraze.family`, add one record:
   - **Type:** `CNAME`
   - **Host:** `rachel`
   - **Answer:** `fraze.github.io`
4. Wait a few minutes for DNS propagation, then enable **Enforce HTTPS** in GitHub Pages settings.
