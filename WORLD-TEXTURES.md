# Boden – Korrektur 0.89

Die vertikalen Originale path_soft_top/mid/bottom am oberen Stromkastenweg werden nicht mehr gespiegelt. Reihenfolge von oben nach unten beibehalten, Unterlage Gras, darüber der Originalweg und transparente Schneeauflagen. Die frühere Interpretation der Kantenausrichtung war falsch. Originaldateien unverändert.

## Vorheriger Stand

# Boden – Stand 0.88

path_soft_top/mid/bottom bilden den vertikalen Grasabschluss am oberen Stromkasten-Zugangsweg. Der Weg ist dort drei Kacheln hoch. Reihenfolge oben nach unten exakt top → mid → bottom; Laufzeitspiegelung legt die weiche Kante zur tatsächlichen Grasfläche links vom Weg. Originaldateien bleiben unverändert. Gras liegt unten, weicher Weg darüber, transparente Schneeauflagen oben. Nur diese drei Spielfeldkacheln erhalten den neuen Abschluss nach Einschalten der Heizung. Der Hofweg neben dem Container bleibt path, der untere Spielfeldeingang behält left/middle/right.

Alle zwölf relevanten Wegkacheln im Browser pixelgenau gegen die jeweiligen Originalschichten geprüft. Pflasterkomposition weiterhin separat validiert.

## Vorheriger Stand

# Boden – Korrektur 0.87

Die Gras-Unterlage des weichen Wegabschlusses ausschließlich auf die drei Kacheln des vorgesehenen Spielfeldeingangs begrenzt. Der ebenfalls drei Kacheln breite Hofweg rechts neben dem Container bleibt vollständig aus path aufgebaut, mit Schnee darüber. Trainingswege ebenfalls unverändert. Keine neuen Wegdateien erforderlich.

Original-Kabel- und Tribünengrafiken: MINISPIEL-TEXTUREN.md.

## Vorheriger Stand

# Boden und Spielfeld – Stand 0.86

Auftauphase jetzt mit 36 statt 18 Inseln aus denselben neun Originalen. Großformen weiterhin nur je einmal. Keine neuen Schneeinseln nötig. Rund 37 Prozent der gesamten Platzfläche sind dabei mehrheitlich deckend mit Schnee belegt; weiche Ränder zusätzlich. Nach der Tribünenreinigung verschwinden die Inseln vor dem Kreiden.

Stromkasten gegenüber 0.85 weitere 40 Prozent größer (87,36 Weltpixel Breite) mit passender Bodenkollision. Rechte Umgebungsgruppe an den Rand versetzt, sodass kein Baum oder hoher Schneehaufen den Kasten verdeckt. Linke Gruppe ebenfalls weiter nach außen: keine Kronen oder Haufen mehr auf dem Feld oder über der Kreidelinie. Vorhandene Wege und Pflaster bleiben erhalten.

Nord-/Süd-Kreidewagen ohne zusätzliche Drehung und genau mittig vor der Figur. Radpunkt für Kreide und geparkter Marker unverändert gekoppelt. Neue Minispiel-Texturen: MINISPIEL-TEXTUREN.md.

## Vorheriger Stand

# Boden und Spielfeld – Stand 0.85

Weicher Eingang jetzt exakt drei 32×32-Kacheln breit. Reihenfolge: Gras, path_soft_left/middle/right, Schneeauflagen. Auch an Schneeecken kein deckender Weggrund über den weichen Pfad gelegt. Originaldateien bleiben unverändert.

Die neun snow_isle-Varianten sind in Originalgröße auf der Zwischenstufe des Hauptplatzes verteilt. 18 Stellen, die zwei großen Inseln je einmal, kleine Varianten häufiger. Keine zusätzliche Tau-Textur nötig. Nach der Tribünenreinigung ist der Platz frei.

Stromkasten 20 Prozent größer, rechts neben dem oberen rechten Flutlicht. Zugang und Pflasterpodest ergänzt. Vor der Tribüne liegt zur Platzseite ein längerer Pflasterstreifen mit Anschluss an den bisherigen Vorplatz.

Begehbare Tribüne noch offen: sichtbarer mittiger Aufgang in der Weltgrafik fehlt. Erst diese Treppe bzw. ein passendes separates Treppenstück liefern; danach Mittelzugang freigeben, Seiten und hintere Kante sperren. Die Minispielgrafiken bleiben davon getrennt.

## Vorheriger Stand

# Boden und Hof - Stand 0.84

Gelieferte path_soft_left/middle/right.png (32×32) am Übergang vom Weg zum Rasen eingebaut. Pflaster samt Rändern und Schnee unverändert. Neue Bank und Stromkasten verwenden die Originalgrafiken.

Für die Zwischenphase nach Einschalten der Heizung wäre tiles/grass_thaw.png sinnvoll: 32×32, transparente PNG mit unregelmäßigen Schneeresten, überwiegend durchsichtiger Fläche und nahtlos wiederholbar. Kein eingebautes Grün und kein Schatten; die vorhandenen Rasenstreifen liegen darunter. Bisherige Zwischenphase nutzt eine Schnee-/Rasenmischung, nach Tribünenabschluss bleibt der Rasen frei.

Eigene Kreidelinien sind optional: zuerst ein waagerechtes chalk_stroke.png, 32×8 mit transparenter Umgebung und leicht unregelmäßigem weißem Strich. Später gedreht bzw. entlang der bestehenden Linien benutzt. Keine komplette Spielfeldgrafik zeichnen: Fahrstrecken, Kreise und Fortschritt bleiben in der bestehenden Geometrie, damit das Kreiden zuverlässig bleibt. Vor dem Feinschliff zunächst den neuen Ablauf abnehmen.

## Vorheriger Stand

# Boden und Hof – Stand 0.83

32×32-Bodenkomposition aus 0.82 unverändert. Holzzäune samt Bilddateien und Kollisionen entfernt. Der Hof bekommt einen Bierpongtisch nach der Dekoration und später eine einzelne Bierzeltbank; aktuelle Texturliste und optionale Schlussrunde in COURTYARD-TEXTURES.md.

## Vorheriger Stand

# Boden und Hof – Stand 0.82

Pflaster, Pflasterränder und sämtliche Schneeauflagen liegen unverändert im gemeinsamen 32×32-Raster. Die Alpha-Verschiebung aus 0.81 ist entfernt. Schnee wird genauso wie am Weg ohne Zuschneiden oder Verschieben über den Boden gelegt. Keine neuen Schnee- oder Pflastergrafiken nötig.

Texturvorschläge für Bierzeltgarnitur, optionalen Mülleimer und Pflanzkübel sowie die anschließenden Innenraumpunkte stehen in COURTYARD-TEXTURES.md.

## Vorheriger Stand

# Boden und Licht – Stand 0.81

Überarbeitete Desktop-Schneebilder mit GitHub abgeglichen: 20 gerade snow_soft-Varianten und sechs abweichende Eckbilder jetzt veröffentlicht. Pflasterrand bleibt durch eine vorberechnete Alpha-Verschiebung im transparenten Saum sichtbar; Reihenfolge Pflaster → Pflasterrand → Schnee. Keine weitere Bordsteingrafik nötig.

grass-worn_01.png und grass-worn_02.png variieren die Abnutzung auf den Weltkarten. Der perspektivische Trainingslauf bleibt auf Nutzerwunsch sauber. Flutlichtschein wird einmal vorbereitet, die Lampentextur bleibt unverändert.

Optional: assets/tiles/path_soft_top.png, 32×32, transparente PNG. Erdtextur passend zu path_01 oben deckend, nach unten unregelmäßig in Transparenz auslaufen lassen. Untere Hälfte überwiegend frei; kein eingebautes Grün und kein Schatten. Eine Richtung genügt zunächst. Erst nach Lieferung einbauen.

## Vorheriger Stand

# Boden, Schilder und Zielmarkierung – Stand 0.78

Der gelieferte Schnee-Satz ist vollständig eingebaut: snow_soft_top/bottom/left/right_01 bis 05 und die acht aktualisierten snow_border_*_corner.png. Weiche gerade Kanten und Eckbilder ersetzen die bisherigen erhöhten Ränder in allen Außenbereichen. Keine zusätzlichen Außen-/Innenecken mehr zeichnen. Die seitlichen Dateinamen beschreiben die gegenüberliegende Bodenseite; im Ladeplan bereits korrekt ausgeglichen.

| Gelieferte Gruppe unter assets/tiles | Einsatz |
| --- | --- |
| grass_01/02 | Helle Rasenstreifen mit dezenten Varianten. |
| grass_03/04 | Dunklere zusammenhängende Rasenstreifen, keine zufälligen dunklen Einzelkacheln. |
| grass-worn.png | Transparente Schmutzauflage über der jeweils gewählten Rasenfarbe. |
| path_01/02/03 | Stabile Wegvarianten. |
| paving_01/02/03 | Durchgehendes Fugenraster, auffällige Variante 03 ungefähr 2 Prozent. |
| container_floor_storage_01/02 | Dezente Varianten im Lagerboden. |

Alle neuen Kacheln 32×32. Position bestimmt die Variante; beim Laufen oder Neuladen wechselt sie nicht. Die gesamte Bodenfläche wird vorberechnet, keine neue Variantenberechnung pro sichtbarem Bild. Im Quellordner liegt derzeit nur eine grass-worn.png; separate _01/_02 werden erst verwendet, wenn vorhanden.

Holzschild sign_board.png proportional auf 44 Weltpixel Breite verkleinert, Schrift im Code. Gelieferter Zielring und Marker unverändert nutzbar. Keine zusätzliche Rahmenmarkierung im Ring; nach Abschluss dezenter Ring ohne Licht/Raute als Wiederholhinweis. Partikel und Ringlicht nur beim aktuellen Trainingsziel. Raute liegt vor Figur und Umgebung.

Keine weiteren Pflichtgrafiken für diesen Stand. Optional später flache Schneeflecken mit viel transparenter Fläche. Neue Soundliste in SOUND-PLAN.md.

