# Shorty Starter-Kit

Das Shorty Starter-Kit ist eine Projekterweiterung für die KI-gestützte Erstellung vollständiger Websites ohne vorhandene Designvorlage. In der Shorty-Plattform stellt der Core den Komponentenvertrag und die Werkzeuge bereit. Das Starter-Kit liefert Design-Tokens, Styles und wiederverwendbare Komponenten. Der Figma-to-HTML-Importer ist ein separater Weg für Projekte mit Designvorlage.

Das Starter-Kit nutzt die Grid-Foundation von Shorty Core. Bei der lokalen Installation übernimmt der Core Abstände und Radien, Farben und Typografie einmalig in seine vorhandenen Design-Dateien. Individuell bearbeitete Dateien bleiben erhalten. Mit `--dry-run` lässt sich die Übernahme vorab prüfen.

Geprüfter Core-Stand: `937dcdc7e1942640ca5af4cda66066a325c392de`.

Button, Icon, Input, Textarea, Select, Checkbox und Radio sind selektiv installierbar. Der Installer wählt Icon als Abhängigkeit von Button automatisch mit aus.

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

Der Shorty Core stellt die Grid-Foundation, den Installer, die Komponenten-Page und den Inspector bereit. Das Starter-Kit liefert Designwerte, Komponenten sowie Instanzdaten und Varianten-Partials für die gemeinsame Entwicklungsoberfläche. Farben und Typografie visualisiert der Core aus den Projektstyles. Vorschauressourcen bleiben dem Entwicklungsbuild vorbehalten.

Für spätere Interaktionen haben native Browserfunktionen und Vanilla JavaScript Vorrang. JavaScript-Bibliotheken bleiben projektspezifisch. Der funktionale Ausbau beginnt nach Fertigstellung des Figma-Importers. Gestalterischer Feinschliff bleibt zurückgestellt.

**Der Styleguide visualisiert die Wirkung des Quellcodes, nicht den Quellcode selbst.** Die Standardvisualisierung bleibt unabhängig vom technischen Funktionsumfang der Komponenten bewusst minimalistisch.
