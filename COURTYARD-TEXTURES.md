# Containerhof – Texturen und Platzierung ab 0.82

Vor dem Container ist rechts vom Weg zum Spieltag eine gepflasterte Sitzecke vorbereitet. Dort passt eine Bierzeltgarnitur hinein. Der Streifen direkt vor beiden Türen und der Weg nach rechts zum Training bleiben Transport- und Laufwege. Der frühere beige Balken auf der Hauptpflasterfläche war eine provisorisch gezeichnete Bank; sie ist entfernt.

Eine Garnitur genügt für den ersten Entwurf. Tisch und Bänke getrennt zeichnen, damit die Figur korrekt davor und dahinter laufen kann. Die erwachsene Spielfigur ist außen ungefähr 32×48 Weltpixel groß. Alle Bilder als transparente PNG, ohne eingebauten Boden, große Schlagschatten oder Beschriftung. Perspektive und Pixelgröße an den übrigen Weltobjekten orientieren. Schnee sparsam an Außenkanten und Beinen, Sitz- und Tischflächen überwiegend benutzbar lassen.

| Priorität | Datei unter assets/props | Leinwand | Zeichnung |
| --- | --- | --- | --- |
| Zuerst | courtyard_table.png | 96×64 px | Langer waagerechter Holztisch einer Bierzeltgarnitur, sichtbare Oberseite und dunkle Metallbeine. |
| Zuerst | courtyard_bench_back.png | 96×32 px | Zugehörige schmale Bank für die hintere Tischseite, aus derselben Kameraperspektive. |
| Zuerst | courtyard_bench_front.png | 96×32 px | Zugehörige Bank für die vordere Tischseite. Bei identischer Ansicht darf dieselbe Bankdatei für beide Seiten dienen. |
| Optional danach | courtyard_bin.png | 32×48 px | Kleiner wetterfester Mülleimer, zum Beispiel dunkles Metall, etwas Schnee am Rand. |
| Optional danach | courtyard_planter.png | 48×48 px | Niedriger Pflanzkübel mit wintergrünem Busch; kleiner Akzent an der Sitzecke. |

Die vorgeschlagenen Leinwände sind Zielgrößen für ungefähr unvergrößerten Einsatz. Objektränder nicht abschneiden; bei anderer Bildgröße bleibt die Darstellung proportional. Noch keine neuen Dateien im Ladeplan; erst gelieferte Bilder prüfen und einbauen. Tisch und Bänke werden mit passenden kleinen Bodenkollisionen und Tiefensortierung ergänzt.

Vorhandene vier Winterbäume, drei Büsche, Schneegruppen und zwei Zaunrichtungen reichen für die zusätzliche Hofumgebung. Dafür sind keine neuen Baum- oder Schneetexturen nötig. Für Pflaster ebenfalls nichts neu zeichnen: Boden, Pflasterrand und Schneeauflagen verwenden unveränderte 32×32-Kacheln. Optionaler Weg-zu-Rasen-Anschluss bleibt separat in WORLD-TEXTURES.md beschrieben.

## Anschließend: notierte Innenraumkorrekturen

- Alte rechteckige Bodenmarkierungen durch die vorhandenen Zielringe, Partikel und Marker ersetzen; nur die aktuelle Aufgabe deutlich hervorheben.
- Transparenten Trennwand-Durchgang nach oben um die sichtbare Figurenhöhe erweitern und die obere Durchgangskante mit Figur vollständig prüfen.
- Rückwand auf gleicher Raumhöhe zusammensetzen, Sockelleiste nur einmal am unteren Rand; für die darüberliegende Fläche den Wandteil ohne Sockel verwenden.
- Halb verdeckten Boden-Schriftzug FUNDSTÜCK entfernen.

Diese Innenraumpunkte werden nach dem Außenbereich umgesetzt. Keine zusätzlichen Innenraumgrafiken anfordern, bevor die vorhandene Wandtextur geprüft wurde.
