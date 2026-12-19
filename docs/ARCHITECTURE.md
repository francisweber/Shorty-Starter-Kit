# Shorty Starter-Kit – Architektur

Stand: 05.12.2026 · Geprüfter Core-Stand `937dcdc7e1942640ca5af4cda66066a325c392de`

## 1. Einordnung

Shorty 2.0 ist eine modulare, KI-gestützte Frontend-Plattform. Der Core ist eigenständig nutzbar. Starter-Kit und Figma-to-HTML sind darauf aufbauende Module mit eigenen Entwicklungsrepositories. Das Starter-Kit ist eine Projekterweiterung, kein eigenes Framework und keine permanente Laufzeitabhängigkeit.

Das Starter-Kit ermöglicht die Produktion vollständiger Websites ohne vorhandene Designvorlage. Ein neues Kundenprojekt basiert auf dem Core und besitzt ein eigenes Git-Repository. Es kann mit dem Starter-Kit, dem Figma-Importer oder individuell entwickelt werden. Eine Kombination der Wege ist möglich, aber kein primärer Anwendungsfall. Der funktionale Ausbau des Starter-Kits beginnt nach Fertigstellung des Figma-Importers.

## 2. Verantwortlichkeiten

| Shorty Core | Starter-Kit | Kundenprojekt |
|---|---|---|
| Komponentenvertrag, Discovery, Twig, Validierung, Build | Vorgefertigte Komponenten, Styles, Tokens, Assets | Individuelle Inhalte und Gestaltung |
| Installationsmechanismus | Installationsauswahl bzw. dafür erforderliche Informationen | Übernommene, frei bearbeitbare Ressourcen |
| Komponentenübersicht und Inspector | Geeignete Beispielinhalte und Ressourcen | Eigene Komponenten und Instanzdaten |
| Entwicklungs-/Produktionsabgrenzung | Keine eigene Runtime, CLI oder Build-Engine | Produktionsausgabe |

## 3. Installation

Die Installation erfolgt einmalig über die Shorty-CLI im Zielprojekt. `shorty install starter-kit --source <verzeichnis>` verwendet eine lokale Quelle. `--all` und `--components <ids>` ermöglichen die nicht-interaktive Auswahl. Der Core bezieht die Ressourcen und übernimmt sie in die bestehende Projektstruktur.

- Voraussetzung ist die Core-Foundation. Die Kit-Designwerte und optionalen Komponenten werden über den Quellkatalog bezogen.
- Alle sieben Komponenten sind selektiv installierbar. Die CLI unterstützt die vollständige und nichtinteraktive Installation.
- Bestehende Komponenten werden als Einheit übersprungen und gemeldet. Bestehende Dateien werden nicht überschrieben; keine automatische Umbenennung oder Zusammenführung.
- Fehlende oder inkompatible Voraussetzungen müssen erkennbar gemeldet werden; ein übersprungener Dateikonflikt darf nicht als erfolgreiche Kompatibilitätsprüfung gelten.
- Keine Synchronisierung, automatischen Updates, Paketmanager oder dauerhafte Verbindung zum Starter-Kit. Nach der Übernahme gehören die Ressourcen dem Zielprojekt.

Der Katalog `starter-kit.json` ordnet der Foundation ihre Designwerte zu und deklariert Komponentenabhängigkeiten und mitzuinstallierende Ressourcen. Der Core löst Abhängigkeiten transitiv auf. Die Installation direkt aus Git bleibt zurückgestellt.

## 4. Design-System

Der Core stellt das gemeinsame Projektraster und den einzigen globalen SCSS-Einstieg `assets/styles/base.scss` bereit. Container, Spalten, Gaps und Breakpoints bleiben projektlokal unter Kontrolle des Core-Grid-Vertrags. Seitenbereiche belegen dieses Raster. Innerhalb einer Komponente bleiben Flexbox und eigenes CSS Grid möglich.

Das Starter-Kit hinterlegt neutrale CSS Custom Properties. `foundation.designValues` ordnet drei Quellen den vorhandenen Projektdateien zu. Allgemeine Abstände aus `assets/styles/design-values/_variables.scss` ergänzt der Installer hinter der unveränderten Core-Grid-Definition in `_variables.scss`. Farben und Farbrollen kommen nach `_colors.scss`, Schriftdefinitionen und Typografierollen nach `_typography.scss`. Die einmalige Initialisierung setzt unveränderte Core-Platzhalter voraus. Individuell bearbeitete Dateien werden als Konflikte gemeldet. Das Kit fügt keinen parallelen globalen Einstieg hinzu.

Die Grundpalette nutzt Grautöne und eine rote Fehlerfarbe. Bedienzustände, Kontraste und Feldgrenzen gehören zur Basis. Buttons und Text-, Auswahl- und Mehrzeilenfelder erhalten ihre Ecken vom Projekt. Checkbox und Radio nutzen ihre native Darstellung. Bestehende Projekte behalten die bei der Installation übernommenen Werte, bis sie sich für eine Anpassung entscheiden.

## 5. Komponentenvertrag und Ressourcen

Es gibt ausschließlich den bestehenden Shorty-Core-Component-Contract. Komponenten liegen flach unter `components/<id>/` (kebab-case) mit `<id>.tpl`, `<id>.scss`, `<id>.json` und optional `<id>.js`. Die Kategorie wird über die bestehenden Metadaten abgebildet. Varianten und Zustände werden über das vorhandene Datenschema und Instanzdaten modelliert. Kein neues Variantenformat.

Inhaltsbilder und globale Schriften liegen in den Projekt-Assets; ihre Referenzen folgen den bestehenden Konventionen. Fest zur Komponente gehörende SVGs, Bilder oder Schriften liegen bei der Komponente. Komponentenstyles bleiben lokal. Komposition nutzt vorhandene Twig- und Shorty-Mechanismen. Eine zusätzliche Abhängigkeitsdeklaration oder Beispieldatei wird nur eingeführt, wenn der konkrete Bedarf nicht mit dem bestehenden Vertrag abbildbar ist.

Die Feld- und Auswahlstyles werden über die jeweiligen Komponenten geladen und verwenden dieselben globalen Designwerte. Input, Textarea, Select, Checkbox und Radio bleiben optionale, eigenständige Komponenten. Das Projektraster bestimmt ihre äußere Anordnung. Native HTML-Attribute tragen die Zustände und die interne Anordnung bleibt beim Feld.

Button bindet sein optionales Icon über `component('icon', {name: data.icon, size: 'sm'}, 'icon')` ein. Der Core prüft die Kinddaten gegen das vorhandene Icon-Schema und registriert dessen Styles, optionale Skripte und Assets beim Rendern. Der lokale Schlüssel gilt pro Button-Renderaufruf. Normale Partials bleiben Twig-Includes. Die Installationsabhängigkeit `button → icon` im Katalog bleibt notwendig; Renderregistrierung ersetzt keine Installation. Die minimalistische Standardvorschau enthält weiterhin keine zusätzlichen Icon-Button-Beispiele.

## 6. Komponentenübersicht und Inspector (Core)

Der Core erzeugt die Komponenten-Page aus den registrierten Komponenten und rendert ihre tatsächlichen Templates. Das Starter-Kit liefert seitenlokale Instanzdaten, kompakte Varianten-Partials sowie die Designwerte. Der Core visualisiert die berechneten Farb-Tokens und die Projekt-Typografie in der gemeinsamen Oberfläche. Wenn ein Varianten-Partial vorhanden ist, definiert es sämtliche sichtbaren Beispiele seines Typs.

**Der Styleguide visualisiert die Wirkung des Quellcodes, nicht den Quellcode selbst.** Die Standardvisualisierung zeigt eine bewusste Auswahl und bleibt unabhängig vom technischen Funktionsumfang minimalistisch. Unter **UI Components** erscheinen die vorhandenen Bereiche **Colors**, **Typography**, **Icons**, **Buttons** und **Form Elements**. Button und Icon sind selektiv installierbar. Der Core gruppiert die installierten Formularelemente für die Vorschau. Die übrigen registrierten Komponenten erscheinen unter **Components**. Der Inspector übernimmt diese Gliederung und kann die Gruppen und ihre einzelnen Bereiche separat schalten. Die Darstellung erzeugt keine Komponentenabhängigkeiten.

Der Core besitzt und betreibt den Inspector. Das Starter-Kit legt die Komponenten-Page über `layouts/components/showcase-layout.tpl` in seinen regulären Projektcontainer. Der Marker `data-guide-grid` sitzt am Grid, das diese Seite tatsächlich trägt. Das Overlay visualisiert dessen berechnete Spalten und Abstände. Farben und Icons folgen bei eingebundenem Showcase-Layout dem Core-Grid. Die Icon-Kacheln nutzen `col-6 md-3`. Am Core-Breakpoint `lg` bleibt der Span erhalten und das Raster übernimmt die Projektwerte für Container und Abstände. Das Icon-Paket bringt den Showcase-Wrapper mit. Styles für Icon- und Radio-Beispiele werden mit der jeweiligen Komponente installiert und liegen als Entwicklungsressourcen unter `assets/preview/`.

## 7. Architekturdisziplin

Allgemeine Mechanismen gehören in den Core. Projektspezifische Inhalte und Styles liegen im jeweiligen Projekt. Bevorzugt werden native Browserfunktionen und Vanilla JavaScript. Interaktionslogik gehört möglichst in separate Module. JavaScript-Bibliotheken und Frameworks bleiben projektspezifische Entscheidungen. ChatGPT übernimmt Konzeption und Projektsteuerung, Codex technische Analyse und Implementierung. Änderungen an Core und Starter-Kit werden getrennt beauftragt.

Bezug: Codex-Core-Analyse vom 30.11.2026 (Core 0646404 inkl. Arbeitskopieänderungen, Importer 0215c03), insbesondere ADR-0016 (Starter-Kits), ADR-0008 (Instanzen), ADR-0013 (KI-Kompatibilität), ADR-0014 (Docker). Die ADRs wurden hier nicht erneut im Original geprüft; der Bezug folgt dem Analysebericht. Builds und Tests wurden bei dieser Analyse nicht ausgeführt.
