# Shorty Starter-Kit – Komponenten-Inventar

Stand: 01.12.2026 · Foundation und Formularelemente implementiert

## 1. Core-Foundation und Designwerte

Grid, Container, Subgrid, Breakpoints und Ausgangskonfiguration kommen ausschließlich aus der Core-Foundation. Das Starter-Kit katalogisiert keine Grid-Dateien oder Grid-Komponenten als verpflichtende Grundlage. `button` und `icon` sind unabhängig auswählbare Komponenten; `button` deklariert `icon` als tatsächliche Abhängigkeit.

Der Installer übernimmt die Designwerte einmalig über `foundation.designValues` in die vorhandenen Core-Foundation-Dateien. Die Komponenten-Page zeigt die daraus resultierenden Farb-Tokens und Projekt-Typografie unter **UI Components**.

Allgemeine Werte für Komponenten und Vorschau sind `--space-1`, `--space-2`, `--space-3`, `--space-4` und `--space-6`. Button-Zustandswerte wie `--sk-button-bg` bleiben komponentenintern.

| Komponente | Umfang |
|---|---|
| button | Primary, Secondary, Outline, Ghost; Größen, Icon, Disabled; semantisch Link oder Button nach Anwendungsfall |
| icon | Wiederverwendbare SVG-Icons, Größen und Farben; zugängliche Beschriftung bei Bedarf |

Button und Icon erscheinen im Styleguide unter **UI Components**, sind aber nicht verpflichtend. Die Standardvorschau zeigt fünf Button-Darstellungen und drei Größen sowie je ein Beispiel der sechs Icons. Zusätzliche Funktionen wie Icon-only-Buttons und abweichende Icon-Größen oder -Farben bleiben über reguläre Instanzdaten verfügbar.

## 2. Optionale UI Components

| ID | Funktion |
|---|---|
| input | Text, E-Mail, Passwort, Nummer, Telefon, URL, Datum, Suche |
| textarea | Mehrzeilige Eingabe |
| select | Auswahlfeld |
| checkbox | Mehrfachauswahl/Bestätigung |
| radio | Einfachauswahl |
| badge | Kennzeichnung/Status |
| divider | Horizontale/vertikale Trennung |
| dropdown | Aufklappbare Auswahl oder Navigation |
| tooltip | Kurze kontextbezogene Hilfe |
| modal | Dialog/Overlay |
| breadcrumb | Hierarchische Navigation |
| pagination | Seitennavigation für Listen, CMS und Shops |
| tabs | Gruppierte Inhalte |
| alert | Hinweise, Fehler, Erfolgsmeldungen |

## 3. Optionale Content Components

| ID | Funktion |
|---|---|
| rich-text | Überschriften, Fließtext, Listen, Zitate |
| image | Responsive Bilddarstellung, Bildunterschrift |
| card | Bild, Titel, Text, CTA |
| accordion | Auf-/zuklappbare Inhalte |
| slider | Implementiert. Horizontale Bühne für vorhandene Komponenten und Twig-Partials |
| video | Lokale/externe Videos |
| table | Tabellarische Inhalte |
| quote | Einzelnes Zitat/Kundenstimme |
| form | Zusammensetzung vorhandener Formularelemente |
| gallery | Responsive Bildergalerie |
| navigation | Wiederverwendbare Navigation für Header, Footer oder weitere Bereiche |
| section-heading | Sektionsüberschrift mit optionaler Einführung |

### Slider

`slider` benötigt `label` und ein Array `slides`. Jeder Eintrag wählt entweder mit `component` und `instance` eine registrierte Komponente und ihre seitenlokale Instanz oder mit `partial` ein projektlokales Twig-Partial unter `layouts/`. Ein Partial erhält keinen impliziten Datenkontext und kann eigene Markup-Inhalte sowie weitere `component()`-Aufrufe enthalten. Projektdateien und Instanzdaten können frei kombiniert werden.

```json
{
  "label": "Ausgewählte Inhalte",
  "pagination": true,
  "slides": [
    { "component": "button", "instance": "kontakt" },
    { "partial": "layouts/beispiel.tpl" }
  ]
}
```

Der Aufruf `{{ component('slider', 'auswahl') }}` liest in diesem Beispiel `data/pages/<seite>/components/auswahl.json`. Die erste Folie lädt `kontakt.json` aus demselben seitenlokalen Verzeichnis. Ein leeres Array erzeugt keine Bühne. Eine einzelne Folie erscheint ohne Navigation. Bei mehreren Folien zeigt jede Einrastposition genau eine Folie über die verfügbare Breite.

Touch und Scrollen funktionieren nativ. Mit JavaScript stehen Vor und Zurück sowie die optionale Seitenauswahl zur Verfügung. Am fokussierten Sliderbereich wechseln Pfeiltasten die Folie. Pos1 und Ende springen zur ersten und letzten Folie. Interaktive Elemente in Folien behalten ihre native Tastaturbedienung. Bei reduzierter Bewegung erfolgt der Wechsel direkt. Nach dem Start von JavaScript ersetzen die Pfeile und optionalen Punkte den sichtbaren Scrollbalken. Ohne JavaScript bleibt der native Scrollbalken verfügbar. `previousLabel`, `nextLabel` und `paginationLabel` erlauben eigene Beschriftungen. `showPosition: true` macht die numerische Anzeige sichtbar. Die Position wird auch bei ausgeblendeter Anzeige für assistive Technik ausgegeben.

Die Steuerung liegt als eigenes Element neben der Bühne im Slider-Markup. Ein Projekt kann `.sk-slider__controls` per CSS innerhalb von `.sk-slider` positionieren.

Die selektive Installation des Sliders bringt Button und darüber Icon mit. Eigene Folienkomponenten müssen im Projekt verfügbar sein. Die Beispielbilder liegen als reine Entwicklungsressourcen unter `assets/preview/`.

## 4. Optionale Section Components

| ID | Funktion |
|---|---|
| header | Logo und Navigation |
| footer | Navigation, Kontaktdaten, rechtliche Links |
| hero | Seiteneinstieg mit Text, Bild und CTA |
| text-image | Flexible Text-Bild-Anordnung |
| card-grid | Raster mehrerer Cards |
| feature-grid | Leistungen und Vorteile |
| testimonial | Bereich mit Kundenstimmen |
| logo-grid | Kunden-/Partnerlogos |
| faq | Fragen und Antworten, möglichst auf Basis von Accordion |
| contact | Kontaktinformationen und Formular |
| cta | Handlungsaufforderung |
| stats | Kennzahlen |

Die IDs und Zuordnungen sind Arbeitskonventionen; die fachliche Liste bleibt erweiterbar. Layouts und Pages bilden weitere Ebenen der Architektur, aber keine zusätzlichen Komponentenregistrierungen. Konkrete Layout- und Seitenvorlagen werden anhand des Referenzprojekts festgelegt.

## 5. Komposition und Formular

Beispiele: `card-grid` nutzt `card`; eine Card kann `image`, `button` und `icon` verwenden. Header und Footer können `navigation` nutzen. Nicht jedes HTML-Element muss eine Shorty-Komponente werden. Gemeinsame Ressourcen nicht duplizieren; vorhandene Kompositionsmechanismen nutzen, technische Grenzen gezielt am realen Beispiel prüfen.

Die fünf Formularelemente sind umgesetzt, einzeln installierbar und über reguläre Instanzen komponierbar. Der Styleguide zeigt repräsentative Beispiele gemeinsam unter **UI Components → Form Elements**. Im Inspector sind die Gruppe und jedes installierte Feld separat schaltbar.

Eigenständig wiederverwendbare Funktionseinheiten sind Komponenten. Unselbstständige Bestandteile sind Partials. Die visuelle Gruppierung ist von der technischen Komponentenarchitektur unabhängig. Jede übergeordnete Komponente kann ein natives HTML-Formular mit diesen Feldern verwenden. Eine eigenständige Form-Komponente entsteht erst bei konkretem funktionalem Bedarf, etwa für gemeinsame Validierung oder Fehlerbehandlung.

**Der Styleguide visualisiert die Wirkung des Quellcodes, nicht den Quellcode selbst.**

| Komponente | Eigenschaften zusätzlich zu `id`, `name`, `label`, `required` und `disabled` |
|---|---|
| Input | `type`, `placeholder`, `value`, `autocomplete`, `readonly`, `help`, `invalid`, `error` |
| Textarea | `placeholder`, `value`, `rows`, `readonly`, `help`, `invalid`, `error` |
| Select | `options` mit `value`, `label` und optionalem `disabled`, vorausgewähltes `value`, `help`, `invalid`, `error` |
| Checkbox und Radio | `value`, `checked` |

Für spätere Figma-to-HTML-Zuordnungen sind drei Unterschiede relevant. Die DOM-ID muss pro Feld eindeutig sein, während native Radios einer Gruppe exakt denselben `name` teilen. Auswahlwerte und sichtbare Labels sind getrennte Daten. Fehler und Hilfetexte sind zusätzliche Inhalte, die das Template über `aria-describedby` mit dem Feld verknüpft. `readonly` gehört nur zu Input und Textarea. Die Schemas bleiben beim jeweiligen Typ im bestehenden Component Contract. Die Darstellung eines Fehlers per Instanzdaten setzt keine JavaScript-Validierung oder Übermittlung voraus.

## 6. Qualitätsanforderungen

Responsive, zugängliche und semantische Darstellung, zentrale Tokens, vorhandener JSON-Schema-Vertrag, geeignete Beispiele auf der Komponenten-Page, möglichst wenige Abhängigkeiten. Keine separate Metadatenarchitektur. Varianten über vorhandene Schemas und Instanzdaten; keine unnötigen Spezialkomponenten, wenn eine generische Komponente ausreicht.

## 7. Priorisierung

Zuerst Foundation, dann Formular/UI als Kompositions-Praxistest, danach Rich Text, Image, Card und Accordion. Anschließend die für eine vollständige Referenzwebsite erforderlichen Section Components. Weitere Komponenten werden bedarfsorientiert ergänzt; das Inventar ist kein verpflichtender Umfang für die erste Veröffentlichung.
