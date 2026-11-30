# Shorty Starter-Kit – Roadmap

Stand: 30.11.2026

## 0. Ausgangslage

- Eigenständiges Starter-Kit-Repository eingerichtet und lokal geklont: `~/Sites/Shorty-Starter-Kit`.
- Core: `~/Sites/Shorty-2.0`. Figma-Importer bleibt in Entwicklungspause.
- Lesende Core-Analyse durch Codex abgeschlossen. Der bestehende Core reicht für projektlokale Starter-Kit-Ressourcen grundsätzlich aus; es bestehen technische Grenzen.
- Fachliche Konzeption abgeschlossen vorbehaltlich gemeinsamer Freigabe dieser Dokumentation. Keine Implementierung beauftragt.

## 1. Dokumentation und Freigabe

`ARCHITECTURE.md`, `COMPONENTS.md` und diese Roadmap gemeinsam prüfen. Codex anschließend mit gezielter Ablage in den bestehenden Dokumentationsstrukturen beauftragen; relevante Core-ADRs prüfen und nur erforderliche Ergänzungen vornehmen. Keine bestehenden Entscheidungen stillschweigend überschreiben.

## 2. Core vorbereiten (separater Auftrag)

In kleinen, überprüfbaren Schritten, keine generelle Neuentwicklung:

1. Komponenten-Assets und Komposition: den im Analysebericht beschriebenen Kopierfehler bei Komponenten ohne JS reproduzieren und gezielt beheben. Verschachtelte/literal referenzierte Komponenten, Includes, Layouts und zugehörige Styles/Skripte anhand realer Anforderungen prüfen. Keine pauschale dynamische Komponentenarchitektur entwickeln.
2. Komponenten-Page und Inspector: bestehende Seitentemplates, Instanzdaten und Discovery bevorzugen. Reale Beispiele, Varianten und responsive Vorschau bereitstellen. Technisch klären, wie die Übersicht ohne manuelle zentrale Pflege entsteht. Neues Dateiformat nur bei nachgewiesenem Bedarf.
3. Development/Production: interne Entwicklungsseiten, Inspector-Ressourcen und reine Vorschau-Assets aus Produktionsausgabe und Sitemap ausschließen. Bestehende Build-Mechanismen prüfen; Produktionsoutput darf keine Entwicklungsseite enthalten.
4. Installer: einmalige Ressourcenübernahme, verpflichtende Foundation, optionale Auswahl, nichtinteraktive Nutzung, Konflikte überspringen und melden. Keine Updates, Synchronisierung oder automatische Umbenennung. Abhängigkeiten und Integrität prüfen, ohne Paketmanager zu entwickeln.

Die Schritte 2 und 3 sind gemeinsam abzunehmen; eine interne Seite darf nicht versehentlich als öffentliche Seite erscheinen. Jede Core-Änderung benötigt gezielte Tests, dokumentierte Ergebnisse und getrennte Freigabe. Bereits bestehende Core-Funktionen nicht doppelt entwickeln.

## 3. Starter-Kit entwickeln (separates Repository)

| Phase | Ergebnis / Abnahme |
|---|---|
| A – Design-System | Zentrale Variablen, Reset, Typografie, Grid, base; sichtbare Wirkung von Token-Änderungen |
| B – Foundation-Komponenten | Button und Icon, Varianten und Beispieldaten; korrekter Build |
| C – Formulare/UI | Einzelne Felder und zusammengesetztes Formular; visuelle Zustände ohne eigene Formularvalidierung |
| D – Content | Rich Text, Image, Card, Accordion, Slider und bedarfsorientierte weitere Komponenten |
| E – Sections | Header, Footer, Hero und weitere für Referenzwebsite erforderliche Bereiche |
| F – Praxistest | Vollständiges neues Kundenprojekt ohne Figma-Vorlage; selektive und vollständige Installation, individuelle Anpassung, responsiver Showcase und sauberer Produktionsbuild |

Core- und Starter-Kit-Arbeit dürfen anhand konkreter Anforderungen verzahnt werden; keine vorsorglichen Core-Erweiterungen nur aufgrund der gesamten Komponenten-Wunschliste. Komponenten-Inventar bleibt ein wachsender Bestand.

## 4. Offene technische Entscheidungen

- Automatische Beispielbereitstellung unter Nutzung vorhandener Instanzdaten.
- Erkennung von Kompositionsabhängigkeiten und Umgang mit Konflikten bei optionaler Installation.
- Konkreter CLI-Vertrag, Quellenbezug und Installationsbericht.
- Development-/Production-Kennzeichnung und Ausschluss von Preview-Assets.
- Responsive Grid-Spans bei konfigurierbarer Spaltenzahl; Sass-Einbindung ohne doppelte globale CSS-Ausgabe.
- Konkrete Layout-/Seitenvorlagen und Referenzprojekt (Mulih und bisherige Projekte als Anforderungsgrundlage).

## 5. Nicht im aktuellen Umfang

Figma-Importer ändern oder umorganisieren, Magento/Hyvä weiterentwickeln, automatische Komponentenupdates, Synchronisierung, Paketmanager, eigene Formularvalidierung oder Backend-Verarbeitung. Kein eigenes Framework im Starter-Kit.

## 6. Zusammenarbeit

ChatGPT: fachliche Konzeption, Architekturentscheidungen, Arbeitsaufträge, Bewertung. Codex: gezielte technische Prüfung, Implementierung, Tests und Dokumentationspflege nach Freigabe. Ergebnisse jeweils kompakt mit geänderten Dateien, Tests, offenen Punkten und Abweichungen berichten. Keine unnötigen Wiederholungsanalysen.
