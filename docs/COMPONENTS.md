# Shorty Starter-Kit – Komponenten-Inventar

Stand: 01.12.2026 · Planungsstand, keine Implementierungsvorgabe für alle Komponenten gleichzeitig

## 1. Foundation (verpflichtend)

Globale Design-Tokens, Reset, Typografie, Grid/Container und zentraler Style-Einstieg; zusätzliche Layoutstyles nur bei Bedarf. Dazu die Komponenten `button` und `icon`. Die Foundation ist Teil des Starter-Kits, nicht mit dem Shorty-Core zu verwechseln.

| Komponente | Umfang |
|---|---|
| button | Primary, Secondary, Outline, Ghost; Größen, Icon, Disabled; semantisch Link oder Button nach Anwendungsfall |
| icon | Wiederverwendbare SVG-Icons, Größen und Farben; zugängliche Beschriftung bei Bedarf |

Button und Icon sind als Foundation umgesetzt und erscheinen im Styleguide unter **UI Components**. Die Standardvorschau zeigt fünf Button-Darstellungen und drei Größen sowie je ein Beispiel der sechs Icons. Zusätzliche Funktionen wie Icon-only-Buttons und abweichende Icon-Größen oder -Farben bleiben über reguläre Instanzdaten verfügbar.

## 2. Optionale UI Components

| ID | Funktion |
|---|---|
| input | Text, E-Mail, Passwort, Telefon, Nummer |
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
| slider | Wiederverwendbare Slider-Mechanik für Bilder, Cards, Zitate oder Inhalte; konkrete Komposition technisch prüfen |
| video | Lokale/externe Videos |
| table | Tabellarische Inhalte |
| quote | Einzelnes Zitat/Kundenstimme |
| form | Zusammensetzung vorhandener Formularelemente |
| gallery | Responsive Bildergalerie |
| navigation | Wiederverwendbare Navigation für Header, Footer oder weitere Bereiche |
| section-heading | Sektionsüberschrift mit optionaler Einführung |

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

Formularelemente bleiben einzeln verwendbar. `form` kombiniert sie zu einer vollständigen Eingabemaske. Der Showcase zeigt ein realistisches Formular mit Input, Select, Textarea, Checkbox, Radio, Buttons, Labels, Hilfetexten, Tooltip und exemplarischen Fehler-/Erfolgszuständen. Die einzelnen Elemente können zusätzlich isoliert gezeigt werden.

V1 liefert nur visuelle Darstellung, semantisch korrektes HTML und notwendiges UI-Verhalten. Keine eigene JS-Formularvalidierung, kein Versand, Backend oder API. Fehlerzustände werden über Beispieldaten dargestellt; die bestehende JSON-Schema-Validierung der Komponentendaten bleibt aktiv. Interaktive Komponenten wie Slider, Dropdown und Accordion benötigen dagegen funktionierendes UI-Verhalten.

## 6. Qualitätsanforderungen

Responsive, zugängliche und semantische Darstellung, zentrale Tokens, vorhandener JSON-Schema-Vertrag, geeignete Beispiele auf der Komponenten-Page, möglichst wenige Abhängigkeiten. Keine separate Metadatenarchitektur. Varianten über vorhandene Schemas und Instanzdaten; keine unnötigen Spezialkomponenten, wenn eine generische Komponente ausreicht.

## 7. Priorisierung

Zuerst Foundation, dann Formular/UI als Kompositions-Praxistest, danach Rich Text, Image, Card, Accordion und Slider. Anschließend die für eine vollständige Referenzwebsite erforderlichen Section Components. Weitere Komponenten werden bedarfsorientiert ergänzt; das Inventar ist kein verpflichtender Umfang für die erste Veröffentlichung.
