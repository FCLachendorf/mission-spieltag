## Stand 0.50 - Alle Flaschentexturen eingebaut

Die acht gelieferten PNGs beer_1.png bis beer_4.png (48x96) sowie soft_1.png bis soft_4.png (32x96) sind unveraendert unter assets/minigames/deposit/ eingebaut. Jede Farbe und Stufe hat ihre eigene Grafik, auch beim Ziehen. Keine Umzeichnung auf die frueher angefragten 32x64 notwendig. Die bisherige einheitliche Platzhalterflasche und der Sepiafilter fuer Softdrinks entfallen. Kein weiterer Flaschen-Zeichenauftrag offen.

Die folgenden Angaben dokumentieren den bisherigen Entwurf; gelieferte Grafiken haben Vorrang. Naechster gestalterischer Schritt nach dem Pfandspiel: gemeinsame GUI-Grundlage gemaess GUI-PLAN.md.

# Pfandspiel: Zeichenpaket und Ablauf
Stand 0.49. Gruen = Bierflaschen, Gelb = Softdrinkflaschen.

## Aktueller Ablauf
5x5-Raster, zwei Merge-Reihen mit jeweils vier Leveln. Nur gleiche Farbe UND gleiche Stufe verschmelzen. Level 4 in die passende Kiste ziehen oder zuerst antippen und dann die Kiste antippen. Ziel: je sechs Level-4-Flaschen. Ohne Zeitlimit; Rueckgaengig und Neustart verfuegbar. Fortschritt wird gespeichert. Welt pausiert. Die 40 Taler gibt es einmalig; alte bereits erledigte Pfandaufgaben bleiben erledigt.

Ein gemeinsamer Generator laedt in vier Sekunden. Ein Klick gibt 25 Prozent Ladung dazu, also ungefaehr vier Klicks fuer eine sofortige neue Flasche. Bier/Softdrink wird zufaellig gewaehlt und als naechste Flasche angezeigt. Bei vollem Raster wartet die volle Ladung, ohne Material zu verlieren. Keine Erzeugung bei geschlossenem Spiel, in versteckten Tabs oder waehrend eines Ziehvorgangs. Die Materialmenge ist auf den tatsaechlichen Bedarf begrenzt, damit nach einer vollen Kiste kein nutzloser Ueberschuss erzeugt wird.

Bis zur Lieferung eigener Grafiken wird die vorhandene leere Flasche mit einer farbigen Stufenplakette verwendet. Es werden keine Duplikate davon angelegt.

## Acht unterschiedliche Flaschentexturen
Ablage im Desktop-Quellprojekt: assets/minigames/deposit/
Je Datei 32 x 64 Pixel, transparenter Hintergrund, frontal leicht von oben wie die Kioskflaschen. Keine Zahlen oder Rahmen hineinzeichnen; Level und Zugehoerigkeit entstehen in der UI.

| Datei | Motiv |
| --- | --- |
| beer_1.png | Kleine gedrungene braune Flasche, schlichtes weisses Etikett |
| beer_2.png | Kurze gruene Flasche, breiter Bauch, helles Etikett |
| beer_3.png | Klassische braune 0,5-l-Form, rot-weisses Etikett |
| beer_4.png | Schlanke gruene Langhalsflasche, gold-weisses Etikett |
| soft_1.png | Kleine klare Wasserflasche, blau-weisses Etikett |
| soft_2.png | Gruene Zitronenlimonadenflasche, gruen-weisses Etikett |
| soft_3.png | Klare Orangenlimonadenflasche, grosses orangefarbenes Etikett |
| soft_4.png | Klare Colaflasche, rotes Etikett |

Fuenfte Stufen entfallen. Alle sind leere Rueckgabeflaschen: Glas transparent beziehungsweise braun/gruen getoent, kein Getraenkeinhalt und keine verschlossenen Kronkorken. Die Motive kennzeichnen Spielstufen innerhalb der zwei Merge-Reihen.

Licht links oben, dunkle Pixelkontur, warme Palette passend zu Kiosk und Inventar. Sichtbare Flasche moeglichst innerhalb x5–26, y3–59, Auflagepunkt y59. Form und Etikett sollen auch ohne lesbaren Markentext unterscheidbar bleiben. Alle acht Dateien teilen dieselbe Zeichenflaeche und denselben Auflagepunkt. Keine grossen eingebrannten Bodenschatten.

## Kisten im Materialraum
Vorhandene props/deposit_crate_green_0.png und yellow_0.png zeigen leer. *_empty_1.png bis *_empty_6.png zeigen jeweils die Zahl leerer Rueckgabeflaschen. Diese werden im Pfandspiel und in den Weltstapeln gemeinsam referenziert. Keine neuen Kistenzeichnungen noetig.
Sechs gruene Stapel unten links und fuenf gelbe unten rechts, gemischte Zwei-, Drei- und Viererstapel: insgesamt 37 Kisten. Mitte, Regale, Durchgang und Ausgaenge bleiben erreichbar. Untere Kisten sind vor Abschluss leer, obere zeigen den Fortschritt; nach Abschluss alle gefuellt.

## Dauer und alte Spielstaende
Eine Level-4-Flasche braucht acht Level-1-Flaschen und sieben Verschmelzungen. Zwoelf Ziel-Flaschen bedeuten 96 Erzeugungen, 84 Verschmelzungen und zwoelf Einlagerungen. Die Erzeugungen passieren automatisch oder werden mit Klicks beschleunigt.
Alte Level-5-Flaschen werden zu Level 4, alle bereits eingelagerten Flaschen bleiben gezaehlt. Alte abgeschlossene Pfandaufgaben bleiben abgeschlossen.
