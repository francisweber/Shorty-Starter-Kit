# Shorty Starter-Kit – Architektur

Stand: 01.12.2026 · Implementierter Foundation-Stand

## 1. Einordnung

Shorty 2.0 ist eine modulare, KI-gestützte Frontend-Plattform. Der Core ist eigenständig nutzbar. Starter-Kit und Figma-to-HTML sind darauf aufbauende Module mit eigenen Entwicklungsrepositories. Das Starter-Kit ist eine Projekterweiterung, kein eigenes Framework und keine permanente Laufzeitabhängigkeit.

Das Starter-Kit ermöglicht die Produktion vollständiger Websites ohne vorhandene Designvorlage. Ein neues Kundenprojekt basiert auf dem Core und besitzt ein eigenes Git-Repository. Es kann mit dem Starter-Kit, dem Figma-Importer oder individuell entwickelt werden. Eine Kombination der Wege ist möglich, aber kein primärer Anwendungsfall. Der Figma-Importer bleibt vorerst in Entwicklungspause; seine organisatorische Zuordnung wird jetzt nicht verändert.

## 2. Verantwortlichkeiten

| Shorty Core | Starter-Kit | Kundenprojekt |
|---|---|---|
| Komponentenvertrag, Discovery, Twig, Validierung, Build | Vorgefertigte Komponenten, Styles, Tokens, Assets | Individuelle Inhalte und Gestaltung |
| Installationsmechanismus | Installationsauswahl bzw. dafür erforderliche Informationen | Übernommene, frei bearbeitbare Ressourcen |
| Komponentenübersicht und Inspector | Geeignete Beispielinhalte und Ressourcen | Eigene Komponenten und Instanzdaten |
| Entwicklungs-/Produktionsabgrenzung | Keine eigene Runtime, CLI oder Build-Engine | Produktionsausgabe |

## 3. Installation

Die Installation erfolgt einmalig über die Shorty-CLI im Zielprojekt. `shorty install starter-kit --source <verzeichnis>` verwendet eine lokale Quelle. `--all` und `--components <ids>` ermöglichen die nicht-interaktive Auswahl. Der Core bezieht die Ressourcen und übernimmt sie in die bestehende Projektstruktur.

- Verpflichtende Foundation: globale Styles, Design-Tokens, Grid, Button und Icon.
- Weitere Komponenten sind selektiv installierbar; vollständige und nichtinteraktive Auswahl sollen ebenfalls möglich sein.
- Bestehende Komponenten werden als Einheit übersprungen und gemeldet. Bestehende Dateien werden nicht überschrieben; keine automatische Umbenennung oder Zusammenführung.
- Fehlende oder inkompatible Voraussetzungen müssen erkennbar gemeldet werden; ein übersprungener Dateikonflikt darf nicht als erfolgreiche Kompatibilitätsprüfung gelten.
- Keine Synchronisierung, automatischen Updates, Paketmanager oder dauerhafte Verbindung zum Starter-Kit. Nach der Übernahme gehören die Ressourcen dem Zielprojekt.

Der Katalog `starter-kit.json` ordnet der Foundation ihre Dateien und Komponenten zu und deklariert Abhängigkeiten und mitzuinstallierende Ressourcen. Der Core löst Abhängigkeiten transitiv auf. Die Installation direkt aus Git bleibt zurückgestellt.

## 4. Design-System

```text
assets/styles/
  _variables.scss
  _reset.scss
  _typography.scss
  _grid.scss
  _form-controls.scss
  starter-kit.scss
  _layout.scss       # optional, erst bei konkretem Bedarf
```

Die Pfade sind die vorgesehene Struktur; der vorhandene Core-Vertrag hat Vorrang, falls eine technische Anpassung erforderlich ist.

`_variables.scss` ist die zentrale Konfiguration: Farben, Typografie, Abstände, Radien, Breakpoints, Spaltenanzahl, Grid-Gaps, Containerbreite und -Padding. CSS Custom Properties werden verwendet, wo sinnvoll; Sass-Variablen insbesondere für Media Queries. Keine doppelte Pflege identischer Designwerte.

`_grid.scss` enthält ein optional nutzbares, konfigurierbares Raster auf Basis von CSS Grid und den Container. 12 Spalten sind ein sinnvoller Ausgangspunkt, nicht verbindlich; beispielsweise 16 Spalten sollen konfigurierbar sein. Flexbox und individuelles CSS Grid bleiben zulässig. Keine umfangreiche Utility-Bibliothek. Responsive Spaltenbelegung muss zur konfigurierten Spaltenanzahl passen. `_layout.scss` ist für zusätzliche globale Layoutregeln reserviert und wird nicht vorsorglich angelegt. Container, Spalten, Gaps und Breakpoints bilden die gemeinsame horizontale Layoutgrundlage. Seitenbereiche und Komponenten können volle oder anteilige Spalten belegen. Innerhalb einer Komponente bleiben Flexbox, ein eigenes CSS Grid und andere passende Layoutmechanismen möglich. Diese Trennung gilt auch als Grundlage für später aus Figma generierte Seitenlayouts.

## 5. Komponentenvertrag und Ressourcen

Es gibt ausschließlich den bestehenden Shorty-Core-Component-Contract. Komponenten liegen flach unter `components/<id>/` (kebab-case) mit `<id>.tpl`, `<id>.scss`, `<id>.json` und optional `<id>.js`. Die Kategorie wird über die bestehenden Metadaten abgebildet. Varianten und Zustände werden über das vorhandene Datenschema und Instanzdaten modelliert. Kein neues Variantenformat.

Inhaltsbilder und globale Schriften liegen in den Projekt-Assets; ihre Referenzen folgen den bestehenden Konventionen. Fest zur Komponente gehörende SVGs, Bilder oder Schriften liegen bei der Komponente. Komponentenstyles bleiben lokal. Komposition nutzt vorhandene Twig- und Shorty-Mechanismen. Eine zusätzliche Abhängigkeitsdeklaration oder Beispieldatei wird nur eingeführt, wenn der konkrete Bedarf nicht mit dem bestehenden Vertrag abbildbar ist.

Die gemeinsamen Feld- und Auswahlstyles liegen in `_form-controls.scss`. Input, Textarea, Select, Checkbox und Radio bleiben optionale, eigenständige Komponenten. Das Projektraster bestimmt ihre äußere Anordnung. Native HTML-Attribute tragen die Zustände und die interne Anordnung bleibt beim Feld.

## 6. Komponentenübersicht und Inspector (Core)

Der Core erzeugt die Komponenten-Page aus den registrierten Komponenten und rendert ihre tatsächlichen Templates. Das Starter-Kit liefert seitenlokale Instanzdaten, kompakte Varianten-Partials und die Visualisierung der berechneten Farb-Tokens und der globalen Typografie. Wenn ein Varianten-Partial vorhanden ist, definiert es sämtliche sichtbaren Beispiele seines Typs.

**Der Styleguide visualisiert die Wirkung des Quellcodes, nicht den Quellcode selbst.** Die Standardvisualisierung zeigt eine bewusste Auswahl und bleibt unabhängig vom technischen Funktionsumfang minimalistisch. Button und Icon gehören fachlich zu den UI Components und werden als Teil der Foundation installiert. Die Formularelemente erscheinen dort als visuelle Gruppe. Das optionale Gruppentemplate liegt im Showcase-Layout und ordnet nur tatsächlich installierte Beispiele an. Es erzeugt keine Komponentenabhängigkeiten.

Der Core besitzt und betreibt den Inspector. Das Starter-Kit legt die Komponenten-Page über `layouts/components/showcase-layout.tpl` in seinen regulären Projektcontainer. Der Marker `data-guide-grid` sitzt am Grid, das diese Seite tatsächlich trägt. Das Overlay visualisiert dessen berechnete Spalten und Abstände. Farbflächen und Icon-Kacheln verwenden dieselben Grid-Regeln und responsive Spans. Vorschau-Ressourcen liegen unter `assets/preview/` und sind vom Produktionsbuild ausgeschlossen.

## 7. Architekturdisziplin

Core-first, Keep it simple, keine vorsorglichen Abstraktionen. Notwendige allgemeine Mechanismen gehören in den Core; projektspezifische Inhalte und Styles nicht. ChatGPT übernimmt Konzeption und Projektsteuerung, Codex technische Analyse und Implementierung. Änderungen an Core und Starter-Kit werden getrennt beauftragt.

Bezug: Codex-Core-Analyse vom 30.11.2026 (Core 0646404 inkl. Arbeitskopieänderungen, Importer 0215c03), insbesondere ADR-0016 (Starter-Kits), ADR-0008 (Instanzen), ADR-0013 (KI-Kompatibilität), ADR-0014 (Docker). Die ADRs wurden hier nicht erneut im Original geprüft; der Bezug folgt dem Analysebericht. Builds und Tests wurden bei dieser Analyse nicht ausgeführt.
