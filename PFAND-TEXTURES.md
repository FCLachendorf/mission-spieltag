# Pfandspiel: Zeichenpaket und Ablauf
Stand 0.48. Gruen = Bierflaschen, Gelb = Softdrinkflaschen.

## Aktueller Prototyp
5x5-Raster. Zwei Generator-Buttons erzeugen jeweils eine Level-1-Flasche ihrer Farbe. Gleiche Farbe UND gleiche Stufe verschmelzen, bis Level 5. Level 5 in die passende Kiste ziehen oder zuerst antippen und dann die Kiste antippen. Ziel: je sechs Level-5-Flaschen. Ohne Zeitlimit; Rueckgaengig und Neustart verfuegbar. Fortschritt wird gespeichert. Welt pausiert. Die 40 Taler gibt es einmalig; alte bereits erledigte Pfandaufgaben bleiben erledigt.

Bis zur Lieferung eigener Grafiken wird die vorhandene leere Flasche mit einer farbigen Stufenplakette verwendet. Es werden keine zehn Duplikate davon angelegt.

## Zehn unterschiedliche Flaschentexturen
Ablage im Desktop-Quellprojekt: assets/minigames/deposit/
Je Datei 32 x 64 Pixel, transparenter Hintergrund, frontal leicht von oben wie die Kioskflaschen. Keine Zahlen oder Rahmen hineinzeichnen; Level und Zugehoerigkeit entstehen in der UI.

| Datei | Motiv |
| --- | --- |
| beer_1.png | Kleine gedrungene braune Flasche, schlichtes weisses Etikett |
| beer_2.png | Kurze gruene Flasche, breiter Bauch, helles Etikett |
| beer_3.png | Klassische braune 0,5-l-Form, rot-weisses Etikett |
| beer_4.png | Schlanke gruene Langhalsflasche, gold-weisses Etikett |
| beer_5.png | Markante braune Buegelflasche, kraeftiges creme-rotes Etikett; Buegel offen |
| soft_1.png | Kleine klare Wasserflasche, blau-weisses Etikett |
| soft_2.png | Gruene Zitronenlimonadenflasche, gruen-weisses Etikett |
| soft_3.png | Klare Orangenlimonadenflasche, grosses orangefarbenes Etikett |
| soft_4.png | Gerade klare Colaflasche, rotes Etikett |
| soft_5.png | Markante geschwungene Colaflasche, rotes Etikett und passendes Halsband |

Alle sind leere Rueckgabeflaschen: Glas transparent beziehungsweise braun/gruen getoent, kein Getraenkeinhalt. Keine verschlossenen Kronkorken; beim Buegelverschluss offen darstellen. Die Motive kennzeichnen Spielstufen innerhalb der zwei Merge-Reihen, die Getraenke werden nicht physisch gemischt.

Licht links oben, dunkle Pixelkontur, warme Palette passend zu Kiosk und Inventar. Sichtbare Flasche moeglichst innerhalb x5–26, y3–59, Auflagepunkt y59. Form und Etikett sollen auch ohne lesbaren Markentext unterscheidbar bleiben. Alle zehn Dateien teilen dieselbe Zeichenflaeche und denselben Auflagepunkt. Keine grossen eingebrannten Bodenschatten.

## Kisten
Vorhandene props/deposit_crate_green_0.png und yellow_0.png zeigen leer. *_empty_1.png bis *_empty_6.png zeigen jeweils die Zahl leerer Rueckgabeflaschen. Diese werden im Pfandspiel und in den Weltstapeln gemeinsam referenziert. Keine neuen Kistenzeichnungen noetig.
Vier Weltstapel mit insgesamt zehn Kisten: untere Kisten vor Abschluss leer, obere zeigen den Fortschritt; nach Abschluss alle gefuellt.

## Dauer
Eine Level-5-Flasche braucht 16 Level-1-Flaschen und 15 Verschmelzungen. Zwoelf Ziel-Flaschen bedeuten 192 Erzeugungen, 180 Verschmelzungen und zwoelf Einlagerungen: 384 Aktionen ohne Umraeumen. Fuer eine kurze Story koennte man spaeter Level 4 als Abgabeziel nutzen (192 Aktionen) oder einen schnelleren Generator einbauen. Version 0.48 setzt zunaechst den beschriebenen Level-5-Ablauf um.
