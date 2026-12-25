# I'm Loved (2027)

A Christmas 2026 gift app from Devin — hosted at **[https://rachel.fraze.family](https://rachel.fraze.family)** and installable as a standalone PWA named **"I'm Loved"** on Android and Chrome.

## What's Inside

- **Unwrap, then the letter**: The first visit opens on full-screen wrapping paper and a bow (`Open Your Surprise`). Devin's letter opens by itself right after, before anything else.
- **Mood & Gacha discovery**: The 24 pre-planned surprises are found by tapping a mood (`Wiped Out`, `Want to Sew`, `Need Out`, `Cozy Night`) or spinning Teddy's capsule machine, which shows ones she hasn't met first.
- **Claiming is two taps**: Pick `Devin, you pick` (the default) or `I have a day in mind`, then `Claim This Surprise`. Dinner defaults to `Tonight`. A day can be added or changed later from the keepsake.
- **Devin is told automatically**: Every claim posts to Devin's Discord webhook and the app shows `Devin knows` once it lands. If the phone is offline the claim is saved and re-sent on its own whenever the app is open. Handing one back and changing a day also notify Devin. There is nothing for her to text, copy or forward.
- **My Room**: A decoratable room (each new kind of surprise adds a decoration), a keepsake for every surprise used with a private memory note, and a look back at the year once there is something to look back on.
- **Home keeps up with her**: What's coming up, a `How was it?` nudge the day after, a dinner shortcut in the evening, and a short note from Devin for each month of 2027.

## Things worth knowing

- **Her progress lives on her phone** (`localStorage`). Each Discord alert includes a `Backup of her app` link; if her phone is ever replaced or wiped, send her the newest one and it restores her claims and room. Her memory notes are not in that backup unless `BACKUP_INCLUDES_NOTES` in `index.html` is set to `true` (the app then tells her Devin keeps a copy).
- **Editing the gift after she has it**: Surprises, the letter and the monthly notes (`MONTHLY_NOTES`, `FINALE_NOTE`) are read from `index.html` on every load, so pushing an edit reaches her phone without touching her progress. Never rename `STORAGE_KEY`.
- **Dates use the phone's local time zone.**

## Devin's Private Studio (Hidden URL)

Devin's Studio is hidden from the app navigation and only reachable directly at:

- **`https://rachel.fraze.family/studio`** (or `#studio` / `?studio`)

Use it to send a test alert and print the QR reveal card. Edits made in Studio stay in that browser; to change what she sees, edit `index.html` and push.

## Rebuild Single-File Offline Bundle

```bash
python3 build.py   # needs Pillow
```
