# Developer Portfolio – Luka Dobrosavljevic

Persönliches Entwickler-Portfolio, entwickelt im Rahmen des Web-Engineering-Moduls
an der Berner Fachhochschule (BFH). Die Website präsentiert meine beruflichen
Erfahrungen, Technologien und ausgewählten Projekte.

## Live-Demo

[Portfolio auf GitHub Pages](https://lukadobro.github.io/portfolio-page/)

## Technologien

- Vue 3 mit Composition API und Single File Components
- Vite mit dem Vue-Plugin für Entwicklung und Produktionsbuild
- JavaScript, HTML5 und CSS3 ohne zusätzliches CSS-Framework
- jsPDF für die Erstellung von PDF-Dokumenten im Browser
- Git und GitHub für die Versionsverwaltung
- GitHub Actions und GitHub Pages für Build und Veröffentlichung

## Funktionen

- Responsives dunkles Layout mit Hero- und Über-mich-Bereich.
- Sticky Navigation mit mobilem Menü, automatischem Schliessen bei Linkauswahl
  und Schliessen per Escape mit Fokusrückgabe zur Menüschaltfläche.
- Technologieübersicht mit fachlich gruppierten Tags.
- Interaktive Timeline „Projekte & Erfahrungen“ mit vier Projekten aus Beruf
  und Studium. Genau eine sichtbare Karte ist geöffnet und zeigt Beschreibung,
  eigene Rolle, Technologien und gegebenenfalls den Projektstatus.
- Projektfilter „Alle“, „Beruflich“ und „Studium“ mit Ergebnisanzahl. Wird die
  aktive Karte ausgefiltert, öffnet sich das erste verbleibende Projekt.
- PDF-Export mit eigener Projektauswahl. Alle vier Projekte sind vorausgewählt.
  Mindestens eines muss ausgewählt bleiben. Erst beim Erstellen lädt der Browser
  jsPDF und erzeugt das Portfolio mit Kurzprofil, Projekten und Kontaktlinks lokal.
- Dekorativer Canvas-Partikelhintergrund über die gesamte Seite mit dezenter
  Mausinteraktion und unterschiedlicher Intensität je nach Abschnitt.
  Auf kleinen Bildschirmen und Geräten mit grobem Zeiger bleibt er statisch;
  unsichtbare Tabs pausieren die Animation.
- Kontaktaktionen für LinkedIn und GitHub sowie Footer mit Link zum Seitenanfang.
- Barrierefreiheitsmassnahmen: semantische Abschnitte und Überschriften,
  native Buttons, sichtbare Tastatur-Fokuszustände und ARIA-Zustände für Menü,
  Filter und Timeline. `prefers-reduced-motion` deaktiviert die Partikelanimation
  und die Aufklappanimation der Timeline. Ohne JavaScript bleiben die Hero-Texte
  durch einen `noscript`-Fallback sichtbar.

## Lokale Entwicklung

Vorgesehen ist Node.js 24 mit npm, entsprechend `.nvmrc` und Deployment-Workflow.
Der in `package.json` zugelassene Node.js-Bereich ist `^22.12.0 || >=24.0.0`.
Alle Befehle werden im Repository-Verzeichnis ausgeführt.

Abhängigkeiten anhand der vorhandenen `package-lock.json` installieren:

```sh
npm ci
```

Entwicklungsserver starten:

```sh
npm run dev
```

Die im Terminal angezeigte URL öffnen, standardmässig
`http://localhost:5173/portfolio-page/`. Mit `Strg + C` wird der Server beendet.

Produktionsbuild erstellen:

```sh
npm run build
```

Die erzeugten HTML-, CSS- und JavaScript-Dateien liegen in `dist/`.
Den zuvor erstellten Build lokal ansehen:

```sh
npm run preview
```

Standardadresse: `http://localhost:4173/portfolio-page/`.

## Deployment

Bei einem Push auf `main` führt `.github/workflows/deploy.yml` mit Node.js 24
zuerst `npm ci` und `npm run build` aus. Anschliessend wird `dist/` über die
offiziellen GitHub-Pages-Actions veröffentlicht. In `vite.config.js` ist dafür
der Basispfad `/portfolio-page/` konfiguriert.

Unter **Settings → Pages → Build and deployment** muss als Quelle
**GitHub Actions** ausgewählt sein. Die verwendeten Actions müssen erlaubt sein;
Schutzregeln der Umgebung `github-pages` müssen Deployments von `main` zulassen.
Der Workflow verwendet `contents: read` für den Build sowie `pages: write` und
`id-token: write` für das Deployment.

## Projektstruktur

```text
src/
  assets/main.css                 Globale Styles
  components/                     Navigation, Inhaltsbereiche, Timeline und Canvas
    PortfolioExport.vue           Dialog für Projektauswahl und PDF-Download
  data/profile.js                 Über-mich-Texte und Kontaktlinks für Website und PDF
  data/projects.js                Zentrale Projektdaten
  utils/generatePortfolioPdf.js   PDF-Layout und Seitenumbrüche
  App.vue                         Seitenaufbau
  main.js                         Einstiegspunkt der Vue-Anwendung
index.html                        HTML-Einstieg und Hero-Fallback ohne JavaScript
vite.config.js                    Vite-Konfiguration mit Pages-Basispfad
.github/workflows/deploy.yml       Build und Veröffentlichung auf GitHub Pages
```
