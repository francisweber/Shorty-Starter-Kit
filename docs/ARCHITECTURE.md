# Shorty Starter-Kit – Architektur

Stand: 30.11.2026 · Fachliche Konzeption, technische Umsetzung offen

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

Die Installation erfolgt einmalig über die Shorty-CLI im Zielprojekt. `shorty install starter-kit` ist eine beispielhafte, noch nicht festgelegte Syntax. Der Core bezieht die Ressourcen und übernimmt sie in die bestehende Projektstruktur.

- Verpflichtende Foundation: globale Styles, Design-Tokens, Grid, Button und Icon.
- Weitere Komponenten sind selektiv installierbar; vollständige und nichtinteraktive Auswahl sollen ebenfalls möglich sein.
- Bestehende Komponenten werden als Einheit übersprungen und gemeldet. Bestehende Dateien werden nicht überschrieben; keine automatische Umbenennung oder Zusammenführung.
- Fehlende oder inkompatible Voraussetzungen müssen erkennbar gemeldet werden; ein übersprungener Dateikonflikt darf nicht als erfolgreiche Kompatibilitätsprüfung gelten.
- Keine Synchronisierung, automatischen Updates, Paketmanager oder dauerhafte Verbindung zum Starter-Kit. Nach der Übernahme gehören die Ressourcen dem Zielprojekt.

Technisch offen: Bezugsquelle/Version, Auswahlformat, Abhängigkeitsprüfung, Behandlung zusammengehöriger Dateien bei Konflikten und genaue CLI-Syntax. Die Version der Quelle muss nachvollziehbar sein, ohne ein Update-System einzuführen.

## 4. Design-System

```text
assets/styles/
  _variables.scss
  _reset.scss
  _typography.scss
  _grid.scss
  base.scss
  _layout.scss       # optional, erst bei konkretem Bedarf
```

Die Pfade sind die vorgesehene Struktur; der vorhandene Core-Vertrag hat Vorrang, falls eine technische Anpassung erforderlich ist.

`_variables.scss` ist die zentrale Konfiguration: Farben, Typografie, Abstände, Radien, Breakpoints, Spaltenanzahl, Grid-Gaps, Containerbreite und -Padding. CSS Custom Properties werden verwendet, wo sinnvoll; Sass-Variablen insbesondere für Media Queries. Keine doppelte Pflege identischer Designwerte.

`_grid.scss` enthält ein optional nutzbares, konfigurierbares Raster auf Basis von CSS Grid und den Container. 12 Spalten sind ein sinnvoller Ausgangspunkt, nicht verbindlich; beispielsweise 16 Spalten sollen konfigurierbar sein. Flexbox und individuelles CSS Grid bleiben zulässig. Keine umfangreiche Utility-Bibliothek. Responsive Spaltenbelegung muss zur konfigurierten Spaltenanzahl passen. `_layout.scss` ist für zusätzliche globale Layoutregeln reserviert und wird nicht vorsorglich angelegt. Konkrete Token-Werte und Breakpoints werden bei der Umsetzung festgelegt.

## 5. Komponentenvertrag und Ressourcen

Es gibt ausschließlich den bestehenden Shorty-Core-Component-Contract. Komponenten liegen flach unter `components/<id>/` (kebab-case) mit `<id>.tpl`, `<id>.scss`, `<id>.json` und optional `<id>.js`. Die Kategorie wird über die bestehenden Metadaten abgebildet. Varianten und Zustände werden über das vorhandene Datenschema und Instanzdaten modelliert. Kein neues Variantenformat.

Inhaltsbilder und globale Schriften liegen in den Projekt-Assets; ihre Referenzen folgen den bestehenden Konventionen. Fest zur Komponente gehörende SVGs, Bilder oder Schriften liegen bei der Komponente. Komponentenstyles bleiben lokal. Komposition nutzt vorhandene Twig- und Shorty-Mechanismen. Eine zusätzliche Abhängigkeitsdeklaration oder Beispieldatei wird nur eingeführt, wenn der konkrete Bedarf nicht mit dem bestehenden Vertrag abbildbar ist.

## 6. Komponentenübersicht und Inspector (Core)

Die Komponenten-Page ist ein allgemeines Entwicklungswerkzeug, unabhängig von der Herkunft der Komponenten. Sie zeigt die realen Komponenten und relevante Varianten, nicht nachgebildetes HTML. Ziel ist eine automatisch gepflegte Übersicht registrierter Komponenten mit geeigneten Beispielinhalten. Bestehende Seitentemplates und seitenlokale JSON-Instanzdaten sind vorrangig zu verwenden; die automatische Bereitstellung sinnvoller Beispiele ist technisch noch offen. Keine verpflichtende `.examples.json` ohne Nachweis des Bedarfs.

Der Inspector ist nur auf dieser Entwicklungsseite aktiv: Ein-/Ausblenden einzelner oder aller Komponenten, Rahmen/IDs, Pfadangaben, ausklappbares und fixierbares Panel, responsive Vorschau. Die HTML-Referenz `shorty-starter-styleguide-v5.html` dient als Orientierung, nicht als Implementierungsvertrag. Echte Viewport-Tests müssen Media Queries korrekt auslösen (z. B. per iframe); bloße Containerbreiten genügen nicht. Ausblenden ist keine JS-Deinitialisierung; keine simulierten Lifecycle-Aussagen als tatsächliche Zustände.

Die Komponenten-Page und Inspector-Ressourcen dürfen nicht im Produktionsbuild, Sitemap oder Deployment erscheinen. Ausschließlich für Vorschauen benötigte Assets sollen ebenfalls nicht in die Produktionsausgabe gelangen. Die technische Kennzeichnung von Entwicklungsseiten ist offen; eine explizite Kennzeichnung ist einem bloßen Namensfilter vorzuziehen.

## 7. Architekturdisziplin

Core-first, Keep it simple, keine vorsorglichen Abstraktionen. Notwendige allgemeine Mechanismen gehören in den Core; projektspezifische Inhalte und Styles nicht. ChatGPT übernimmt Konzeption und Projektsteuerung, Codex technische Analyse und Implementierung. Änderungen an Core und Starter-Kit werden getrennt beauftragt.

Bezug: Codex-Core-Analyse vom 30.11.2026 (Core 0646404 inkl. Arbeitskopieänderungen, Importer 0215c03), insbesondere ADR-0016 (Starter-Kits), ADR-0008 (Instanzen), ADR-0013 (KI-Kompatibilität), ADR-0014 (Docker). Die ADRs wurden hier nicht erneut im Original geprüft; der Bezug folgt dem Analysebericht. Builds und Tests wurden bei dieser Analyse nicht ausgeführt.
