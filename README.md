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

Der einzige Figuren-Einstieg ist `/shop` mit den vier Gruppen `morpho`, `naturwissenschaft`, `buesten` und `160-cm-roboter`. Webshop bietet sie zusätzlich als Untermenü. Der frühere doppelte Reiter Characters wurde durch `/about` mit „About us“ ersetzt. Alte `/characters`-Adressen werden mit ihrer Figurenauswahl zum passenden Shop-Pfad weitergeleitet. Fino öffnet den bestehenden Builder unter `/builder/drache/index.html`; dessen Kopfzeile bietet den Rückweg zum Webshop.

Vierzehn Morphos und zwei naturwissenschaftliche Figuren stehen als Vorschauen bereit. Die Morpho-Karten verwenden getrennte Freisteller; beim Öffnen erscheint das ursprüngliche Designboard. Panamahut zeigt stattdessen seine vom Nutzer gewünschte stilisierte Puppenansicht. Noch unbenannte Charaktere tragen beschreibende Arbeitsnamen. Büsten und 160-cm-Roboter besitzen eigene Bereiche mit Projektanfrage; dafür sind noch keine konkreten Produktbilder zugeordnet.

Produktdaten: `src/data/shop-products.js`. Übersicht und Bilddialog: `src/pages/Shop.jsx`, Gestaltung: `src/pages/Shop.css`. Originalboards und getrennte Freisteller: `src/assets/shop/`.

Die Morpho-Übersicht verteilt vierzehn Figuren auf drei Seiten. Bei 1280 × 720 bleibt die Übersicht ohne Scrollen sichtbar; schmale Ansichten können normal scrollen. Die vorhandenen Hero-Komponenten bleiben erhalten. Am Startkarussell wurden nur die fünf Zieladressen ergänzt: Sie öffnen die jeweilige Charaktervorschau direkt über `?figur=…` im passenden Bereich. Preise sind unverbindliche Beispielpreise; Bestellung und Zahlung sind nicht freigeschaltet.

Lokale Entwicklung: `npm run dev`; Veröffentlichung: bestehendes GitHub-Projekt mit Cloudflare Pages. Der Builder wird gezielt mit dem benachbarten Hilfsskript `../prepare-saw-cloudflare.mjs` aus `../webshop-konzept/` übernommen.
