# MoonCrest Launcher 2

Der Launcher für alle MoonCrest-Produkte: CrestClient, Crest AI und MoonCrest Engine.

Version 2 ist in Entwicklung. Die Oberfläche und das Windows-Fenster stehen. Installieren, Updates, News und Konten gibt es noch nicht. Den bisherigen Launcher findest du im Branch `main`.

## Entwickeln

Für die Oberfläche reicht Node 26:

```sh
npm ci
npm run dev
```

Danach `http://127.0.0.1:1430` im Browser öffnen.

## Windows-App bauen

Bei jedem Push auf `v2` baut GitHub Actions die App samt Setup, installiert sie dort und startet sie zur Probe. Das Setup liegt danach beim jeweiligen Lauf unter „Artifacts“. Es ist nicht signiert, deshalb warnt Windows beim Öffnen.

Wer lokal bauen möchte, braucht zusätzlich Rust und die Microsoft C++ Build Tools: `npx tauri build`.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `src/app` | Rahmen, Navigation, Titelleiste |
| `src/design` | Farben, Schrift und gemeinsame Bausteine |
| `src/features` | eine Seite pro Bereich |
| `src/lib` | Einstellungen, Texte, Daten |
| `catalog` | Produkte und News |
| `src-tauri` | Windows-Fenster und Rechte |
