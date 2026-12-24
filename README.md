# Rachel's 2027 Sanctuary

A Christmas 2026 web app gift from Devin to Rachel — hosted at **[https://rachel.fraze.family](https://rachel.fraze.family)** and installable as a native-feeling app on Android, Chrome, and iOS.

## What's Inside

- **Finch-Inspired Cozy Native App UI**: Bubbly `Fredoka` display headings, squishy tactile 3D buttons and cards, Daylight Sunroom & Starlight Twilight modes, and a fixed native bottom tab bar (`Home`, `Passes`, raised `Spin` orb, `Passport`, `Crew`).
- **Interactive Stuffie Sanctuary Room**: Tap Teddy, Oxy, Amber, Squid, Long Dog, or the Caterpillar Family to invite them into your room and squish/pet them for floating hearts and cozy reminders.
- **Daily Vibe Check-In**: Tap how you're feeling (`Wiped Out`, `Want to Sew`, `Need Out`, `Cozy Night`) to surface matching low-effort passes right away.
- **24 Pre-Planned Passes for 2027** (two for every month):
  - 1× Bellevue Spa & Hydrotherapy Escape (Yuan Spa)
  - 1× Kinokuniya & Uwajimaya Anime Date (Seattle ID)
  - 1× Local Fabric & Notions Run (Pacific Fabrics, Wyldwood, or Quality Sewing)
  - 3× 4-Hour Uninterrupted Sewing Block
  - 5× Emergency Dinner Takeover + Kitchen Reset
  - 3× Curated Anime Premiere Night
  - 4× Sunday Morning Sleep-In & Herbal Tea
  - 2× Weekend "Project Finish Line" Sprint
  - 2× Rainy-Day Tea House & Quiet Block
  - 2× The Wildcard "You Call It" Pass
- **No-Repeat Gacha Capsule Machine**: Tap the raised golden **Spin** orb in the bottom bar to draw a pass from a rolling no-repeat deck.
- **2027 Passport & Stuffie Hanko Stamp Book**: Claim passes, collect all 6 Japanese hanko stamps (`縫` `湯` `茶` `映` `休` `旅`), export `.ics` calendar invites, and save 2027 memory notes.
- **Installable PWA**: Full `manifest.webmanifest`, Teddy app icons (`192`, `512`, maskable, Apple touch icon, multi-size `favicon.ico`), and Service Worker (`sw.js`) for offline caching and Chrome home-screen installation.
- **Instant Discord Alerts**: Pre-wired with Devin's Discord webhook so claiming a pass posts a rich embed immediately, plus one-tap SMS and copyable message fallbacks.

## Devin's Private Studio (Hidden URL)

Devin's Studio is hidden from Rachel's app navigation and only reachable directly at:

- **`https://rachel.fraze.family/studio`** (or `#studio` / `?studio`)

From Studio, Devin can edit the Christmas letter, test the Discord webhook, print the Christmas morning QR reveal card, add/adjust passes, export/import JSON backups, or download a baked standalone `index.html`.

## Rebuild Single-File Offline Bundle

```bash
python3 build.py
```

Generates `dist/index.html` with all `assets/*.jpg` illustrations inlined as base64.
