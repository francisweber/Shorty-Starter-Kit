# Shorty Starter-Kit – Roadmap

Stand: 01.12.2026

## 1. Foundation abgeschlossen

Die Foundation umfasst globale Design-Tokens, Reset, Typografie, Grid, Button und Icon. Installation aus einer lokalen Quelle, Validierung, responsive Komponenten-Page und Produktionsbuild wurden in einem getrennten Shorty-Projekt geprüft.

## 2. Core-Voraussetzungen umgesetzt

Der Core verwaltet die einmalige Installation, rendert verschachtelte Komponenten über Twig und stellt Komponenten-Page, Inspector und Build-Isolation bereit. Das Starter-Kit liefert die Vorschauinstanzen und den Messpunkt für das projektunabhängige Grid-Overlay.

## 3. Starter-Kit entwickeln (separates Repository)

| Phase | Ergebnis / Abnahme |
|---|---|
| A – Design-System | Zentrale Variablen, Reset, Typografie, Grid und `starter-kit.scss`; abgeschlossen |
| B – Foundation-Komponenten | Button und Icon, repräsentative Beispieldaten; abgeschlossen |
| C – Formulare/UI | Input, Textarea, Select, Checkbox und Radio mit gemeinsamer Styleguide-Gruppe abgeschlossen |
| D – Content | Rich Text, Image, Card, Accordion, Slider und bedarfsorientierte weitere Komponenten |
| E – Sections | Header, Footer, Hero und weitere für Referenzwebsite erforderliche Bereiche |
| F – Praxistest | Vollständiges neues Kundenprojekt ohne Figma-Vorlage; selektive und vollständige Installation, individuelle Anpassung, responsiver Showcase und sauberer Produktionsbuild |

Core- und Starter-Kit-Arbeit dürfen anhand konkreter Anforderungen verzahnt werden; keine vorsorglichen Core-Erweiterungen nur aufgrund der gesamten Komponenten-Wunschliste. Komponenten-Inventar bleibt ein wachsender Bestand.

## 4. Offene Arbeit

- Eigenständige Form-Komponente erst bei konkretem Bedarf, etwa für gemeinsame Validierung oder Fehlerbehandlung.
- Konkrete Layout- und Seitenvorlagen für das spätere Referenzprojekt.
- Installation direkt aus einem Git-Repository.

## 5. Nicht im aktuellen Umfang

Figma-Importer ändern oder umorganisieren, Magento/Hyvä weiterentwickeln, automatische Komponentenupdates, Synchronisierung, Paketmanager, eigene Formularvalidierung oder Backend-Verarbeitung. Kein eigenes Framework im Starter-Kit.

## 6. Zusammenarbeit

ChatGPT: fachliche Konzeption, Architekturentscheidungen, Arbeitsaufträge, Bewertung. Codex: gezielte technische Prüfung, Implementierung, Tests und Dokumentationspflege nach Freigabe. Ergebnisse jeweils kompakt mit geänderten Dateien, Tests, offenen Punkten und Abweichungen berichten. Keine unnötigen Wiederholungsanalysen.
