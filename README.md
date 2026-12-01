# Shorty Starter-Kit

Das Shorty Starter-Kit ist eine Projekterweiterung für die KI-gestützte Erstellung vollständiger Websites ohne vorhandene Designvorlage. In der Shorty-Plattform stellt der Core den Komponentenvertrag und die Werkzeuge bereit. Das Starter-Kit liefert Design-Tokens, Styles und wiederverwendbare Komponenten. Der Figma-to-HTML-Importer ist ein separater Weg für Projekte mit Designvorlage.

Die Foundation ist implementiert. Der Core installiert globale Styles, Design-Tokens, Grid, Button und Icon in ein bestehendes Shorty-Projekt. Die Installation aus einem lokalen Kit-Verzeichnis übernimmt die Dateien einmalig und meldet Konflikte.

Input, Textarea, Select, Checkbox und Radio sind optional und einzeln installierbar.

```sh
shorty install starter-kit --source ../Shorty-Starter-Kit --components input,textarea,select,checkbox,radio
shorty serve 8080
```

Mit `--all` werden alle verfügbaren Komponenten installiert. Die Komponenten-Page ist im Entwicklungsbetrieb unter `/components.html` verfügbar.

## Dokumentation

- [Architektur](docs/ARCHITECTURE.md) – Zuständigkeiten, Installation, Design-System und Core-Erweiterungen
- [Komponenten-Inventar](docs/COMPONENTS.md) – Foundation, optionale Komponenten und Qualitätsanforderungen
- [Roadmap](docs/ROADMAP.md) – Entwicklungsphasen, Abnahme und offene technische Entscheidungen

## Verantwortlichkeiten

Der Shorty Core stellt Installer, Komponenten-Page, Inspector und die Trennung von Entwicklungs- und Produktionsausgabe bereit. Das Starter-Kit liefert den Installationskatalog, die Foundation und ihre Vorschauinstanzen über den bestehenden Shorty Component Contract.

**Der Styleguide visualisiert die Wirkung des Quellcodes, nicht den Quellcode selbst.** Die Standardvisualisierung bleibt unabhängig vom technischen Funktionsumfang der Komponenten bewusst minimalistisch.
