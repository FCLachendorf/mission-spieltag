# Fehlende Texturen nach Stand 0.53

Diese Dateien sind im Desktop-Quellordner noch nicht vorhanden. Bitte die folgenden Motive zeichnen; der Text bleibt im Spiel dynamisch. Keine fertigen Screenshots und keine Varianten fuer jeden Text.

## Jetzt wichtig: Uwe und Richtungshinweis
| Ablage unter assets/ | Originalgroesse | Zeichenauftrag |
| --- | --- | --- |
| gui/uwe_bubble.png | 96 x 64 | Nur der gefuellte Sprechblasenkoerper mit Pixelrahmen, ohne Uwe, Schrift, Buttons oder Zipfel. Ecken/Randdetails innerhalb der aeusseren 8 Pixel. Ruhige Mitte fuer unterschiedlich lange Texte. Transparenz nur ausserhalb der Form. |
| gui/uwe_bubble_tail.png | 16 x 16 | Separater Zipfel, Spitze nach LINKS, rechter Rand schliesst an den Sprechblasenkoerper an. Gleiche Fuell- und Konturfarben wie uwe_bubble.png; Umgebung transparent. |
| gui/direction_arrow.png | 32 x 32 | Dezenter einzelner Richtungspfeil, Spitze nach RECHTS. Mittelpunkt bei 16/16, sichtbares Motiv etwa x4–27 und y7–24. Ohne Text oder Hintergrundkasten, transparente Umgebung. Wir drehen ihn zur Zielrichtung. |

Beide Sprechblasenteile sollen zur gelieferten rot-braunen GUI passen. Eine hellere cremefarbene Mitte ist ebenfalls moeglich; dann wird die Schrift beim Einbau passend dunkel gesetzt. Farbe/Pixelkontur des Zipfels exakt mit dem Koerper abstimmen.

Der Koerper wird als skalierbarer Rahmen verwendet: Ecken bleiben erhalten, Kanten und Mitte werden erweitert. Der Zipfel bleibt separat, damit er nicht ueber die gesamte linke Kante gezogen wird. Solange diese Grafiken fehlen, verwendet nur der kleine untere Textkasten den bestehenden Panelrahmen. Der gesamte Bildschirm bleibt transparent. Der bisher aus Linien gezeichnete Zipfel entfaellt.

Den alten aus Dreiecken gezeichneten Suchpfeil gibt es in 0.53 vorerst nicht. Die Fundmarkierungen auf der Minimap bleiben. Nach Lieferung von direction_arrow.png wird genau diese Grafik verwendet.

## Weitere sinnvolle Dateien
| Ablage unter assets/ | Originalgroesse | Zeichenauftrag |
| --- | --- | --- |
| gui/coin.png | 32 x 32 | Einzelne Taler-Muenze fuer die mittige Geldanzeige, transparent, ohne Zahlen. Goldfarben mit Pixelkontur; Rot/Schwarz kann als kleines Vereinsdetail vorkommen. |
| props/corner_flag.png | 32 x 64 | Eine Eckfahne frontal leicht von oben, rot-schwarzes Tuch, schlanker Mast. Unterster Auflagepunkt bei y61, transparente Umgebung. Kein Flutlicht und kein grosses Bodenstueck. |

Eine Eckfahnengrafik reicht fuer alle vier Ecken; Richtung kann beim Platzieren gespiegelt werden. Flutlichter stehen seitlich ausserhalb des Spielfelds. An den Ecken werden bis zur Lieferung keine provisorischen Fahnen erfunden.

## Vorhandene Dateien
Die elf GUI-Bauteile, alle Flaschen, Regale, beide Tore und Flutlichtmasten sind vorhanden. Diese bitte nicht neu zeichnen. In diesem Update werden keine neuen Ersatzbilder generiert.

## Stadion-Anpassungen in 0.53
Unteres Tor gegenueber 0.52 um 23 Weltpixel nach oben (rund 50 sichtbare Pixel bei der Desktop-Skalierung). Hintere Kollision folgt der verschobenen Netzkante. Oberer Zugangsweg, Eintritt und Rueckweg haben gemeinsam x640 als Mitte; der Weg liegt auf x608..671 statt x448..511. Containerhof-Anschluss bleibt auf dessen lokalem Weg.
