# Shorty Starter-Kit

Das Shorty Starter-Kit ist eine Projekterweiterung für die KI-gestützte Erstellung vollständiger Websites ohne vorhandene Designvorlage. In der Shorty-Plattform stellt der Core den Komponentenvertrag und die Werkzeuge bereit. Das Starter-Kit liefert Design-Tokens, Styles und wiederverwendbare Komponenten. Der Figma-to-HTML-Importer ist ein separater Weg für Projekte mit Designvorlage.

**Status:** Die fachliche Konzeption ist freigegeben. Starter-Kit-Ressourcen und die dafür geplanten Core-Erweiterungen sind noch nicht implementiert.

Bei der geplanten einmaligen Installation kommt die Foundation mit globalen Styles, Design-Tokens, Grid, Button und Icon ins Zielprojekt. Weitere Komponenten lassen sich auswählen. Bestehende Ressourcen werden nicht überschrieben. Übernommene Ressourcen sind frei bearbeitbare Projektdateien. Synchronisierung, automatische Updates und dauerhafte Paketverwaltung sind ausgeschlossen.

## Dokumentation

- [Architektur](docs/ARCHITECTURE.md) – Zuständigkeiten, Installation, Design-System und Core-Erweiterungen
- [Komponenten-Inventar](docs/COMPONENTS.md) – Foundation, optionale Komponenten und Qualitätsanforderungen
- [Roadmap](docs/ROADMAP.md) – Entwicklungsphasen, Abnahme und offene technische Entscheidungen

## Abgleich mit dem Shorty Core

- **ADR-0008:** Twig-Templates bestimmen die Komposition. Instanzdaten bleiben seitenlokal und verwenden den vorhandenen Komponentenvertrag. Wie die geplante Komponenten-Page geeignete Beispiele automatisch erhält, bleibt offen.
- **ADR-0013 und ADR-0014:** Externe KI-Werkzeuge nutzen dieselben Schemas und Prüfungen wie Entwickler. Docker bleibt die Standardumgebung für Entwicklung, Validierung und Build.
- **ADR-0016:** Der Core-Nachtrag `docs/02-architecture.md`, Abschnitt 2.13, hält die bestätigte langfristige Zuständigkeit des Core für Komponenten-Page und Inspector fest. Die Einordnung des Inspectors als optionale Erweiterung im ursprünglichen ADR betrifft den damaligen Architekturstand. Der Release-Umfang von Shorty 2.0 bleibt unverändert. Der Nachtrag präzisiert die Installation als einmalige Ressourcenübernahme. Entwicklungsseiten und Inspector-Ressourcen sind für die Produktionsausgabe ausgeschlossen.
- **Offene technische Punkte:** Der Core verarbeitet derzeit nur bestimmte literale Komponentenaufrufe und koppelt das Kopieren von Komponenten-Assets an den Seiten-JavaScript-Einstieg. Die Roadmap sieht eine gezielte Prüfung anhand realer Kompositionen vor. Ebenfalls offen sind Quellenbezug und CLI-Vertrag des Installers, Konflikte mit vorhandenen Foundation-Dateien wie `assets/styles/base.scss`, die Abhängigkeitsprüfung und die Abgrenzung der Entwicklungsressourcen. Das bisherige Core-Architekturkapitel zum Inspector beschreibt das Entfernen ausgeblendeten Markups. Die konkrete Umsetzung des Ausblendens und ihr Verhältnis zum JavaScript-Lebenszyklus bleiben zu klären.
