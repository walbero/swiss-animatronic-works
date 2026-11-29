# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Webshop und Drachen-Builder

Die Figurenübersicht ist unter `/shop` und `/characters` über die beiden Hauptreiter erreichbar. Beide verwenden dieselben Karten und Vorschauen. Fino öffnet den bestehenden Builder unter `/builder/drache/index.html`; dessen Kopfzeile bietet den Rückweg zum Webshop.

Die weiteren zehn Charaktere sind statische Vorschauen. Die Karten verwenden freigestellte PNGs; beim Öffnen erscheint das ursprüngliche Designboard. Panamahut zeigt stattdessen seine vom Nutzer gewünschte stilisierte Puppenansicht. Noch unbenannte Charaktere tragen beschreibende Arbeitsnamen.

Produktdaten: `src/data/shop-products.js`. Übersicht und Bilddialog: `src/pages/Shop.jsx`, Gestaltung: `src/pages/Shop.css`. Originalboards und getrennte Freisteller: `src/assets/shop/`.

Die Übersicht verteilt elf Figuren auf zwei Seiten und bietet Kategorien. Bei 1280 × 720 bleibt die Übersicht ohne Scrollen sichtbar; schmale Ansichten können normal scrollen. Die vorhandenen Hero-Komponenten bleiben erhalten. Preise sind unverbindliche Beispielpreise; Bestellung und Zahlung sind nicht freigeschaltet.

Lokale Entwicklung: `npm run dev`; Veröffentlichung: bestehendes GitHub-Projekt mit Cloudflare Pages. Der Builder wird gezielt mit dem benachbarten Hilfsskript `../prepare-saw-cloudflare.mjs` aus `../webshop-konzept/` übernommen.
