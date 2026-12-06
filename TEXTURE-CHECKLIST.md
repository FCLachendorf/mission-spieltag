## Stand 0.45 - Naechstes Zeichenpaket fuer das Materialspiel

Die konkrete Liste mit Dateinamen, Pixelgroessen und dem Raster fuer fuenf Regalboeden steht in [SORTING-TEXTURES.md](SORTING-TEXTURES.md). Zuerst Hintergrund und ein leeres Regal zeichnen, dann die fuenf Material-Icons. Texte und Effekte werden im Spiel erzeugt. Die Grafikdateien muessen fuer den aktuellen Teststand noch nicht vorliegen.

Computer, Kuehlschrank und Heizung aus dem Desktop-Quellordner sind seit 0.44 eingebaut. Die folgenden Abschnitte dokumentieren aeltere Staende.

## Stand 0.43 - Goods-Sort-Variante und Raum-Props eingebaut

- Erhalten: tiles/container_floor_storage_1.png und container_floor_storage_2.png; feste Mischung mit der bisherigen Grundtextur. _1.png ist aktuell pixelgleich zur Grunddatei; fuer eine dritte Optik spaeter nur diese Datei aendern. _2.png unterscheidet sich an 168 Pixeln.
- Erhalten/eingebaut: props/fridge.png, heating.png und window.png. Kuehlschrank dient als Platz fuer den spaeteren PC, die Heizung steht dazwischen unter dem Fenster.
- computer_table.png ist uebernommen, wird auf Wunsch zugunsten des vorhandenen Kuehlschranks nicht aufgestellt.
- Materialpuzzle nutzt vorhandene shelf_empty.png, ball.png, kit.png, cone_red.png, cone_yellow.png und box.png. Keine neuen Zeichnungen dafuer erforderlich.
- Materialboden nochmals +22 Prozent; Treffpunktboden nochmals +15 Prozent; Treffpunktbreite -5 Prozent; Pfandkisten am Containerboden +30 Prozent.
- Naechster Entwurf: das vom Nutzer geplante Pfand-Minispiel. Die PC-Funktion ist ein optionaler spaeterer Insider und hat keine Story-Sperre.

## Stand 0.42 - Innenraum-Masse angepasst

- Materialraum schmaler und gesamter Innenraum weniger tief.
- Materialboden im Spiel +22 Prozent, Treffpunktboden +11 Prozent; Originaldateien bleiben erhalten.
- Sitzbank -15 Prozent; Dekokisten inklusive getragener Ansicht +20 Prozent.
- Halbtransparente Wandfortsetzung am Durchgang aus vorhandener Wandgrafik; keine weitere Textur erforderlich.
- Fuer dieses Update keine neuen PNGs noetig. Die konkreten ueberarbeiteten Minispielentwuerfe und das neue Container-Feature sind der naechste Arbeitsschritt.

## Stand 0.41 - Gelieferte Randsteine vollstaendig integriert

- Erhalten und verwendet: paving_border_top.png, paving_border_bottom.png, paving_border_left.png, paving_border_right.png.
- Erhalten und verwendet: paving_border_topleft.png, paving_border_topright.png, paving_border_bottomleft.png, paving_border_bottomright.png.
- Innenecken verwenden das jeweils diagonal gegenueberliegende Eckbild. Keine weiteren i-Eckbilder und keine Umbenennung erforderlich.
- Aktualisiert: paving_01.png, container_floor_meeting.png und props/bench_side.png.
- Die bestehende container_wall.png reicht fuer den aktuellen Innenraum mit schmalen Seitenstegen und niedriger Vorderkante. Die spaeter im Verlauf konkretisierte Acht-Teile-Wand ist eine moegliche eigene grafische Verfeinerung, kein Pflichtpaket fuer diesen Stand.
- Objekt-Schatten und der echte Dekokisten-Stapel werden aus den vorhandenen Grafiken dargestellt. Dafuer keine neuen Texturen notwendig.
- Naechster Schritt: die konkreten neuen Minispielentwuerfe und das zusaetzliche Container-Feature beschreiben, bevor weitere Grafiken angefordert werden.

Die folgenden Zeichenanfragen dokumentieren vorherige Planungsstaende. Die oben als vorhanden/in Arbeit genannten Teile bitte nicht nochmals zeichnen.

## Stand 0.40 - Naechstes Zeichenpaket: Wandtiefe und Pflasterabschluss

Die neuen Bankansichten und alle 17 geaenderten/neuen PNGs sind uebernommen. Die Seitenbank steht links am Hauptplatz mit der Oeffnung zum Rasen. Der Container hat zunaechst eine sichtbare Wandoberkante, unterschiedliche Seitenhelligkeit, Sockelkante und schmale pixelige Bodenschatten. Fuer den endgueltigen Abschluss brauchen wir folgende sechs Dateien unter assets/tiles/:

| Datei | Zeichenflaeche | Motiv und Ausrichtung |
| --- | --- | --- |
| container_wall.png | 32 x 64 | Vorhandene Rueckwand ueberarbeiten: oben 8 px sichtbare Oberkante, darunter 48 px helle Containerpaneele, unten 8 px dunklere Sockelleiste. Links/rechts nahtlos wiederholbar. Keine fest eingezeichneten Moebel oder Bodenschatten. |
| container_wall_side.png | 16 x 32 | Seitenwand als schmaler Wandsteg, vertikal wiederholbar. Leicht sichtbare Wanddicke; wird fuer rechts gespiegelt und passend abgedunkelt. |
| container_wall_corner.png | 32 x 64 | Hintere linke Verbindung zwischen Rueckwand und Seitensteg. Gleiche Hoehen wie container_wall.png; fuer rechts gespiegelt. |
| paving_border_top.png | 32 x 32 | Gerade obere Pflasterkante, Pflasterseite unten. Nur 4-6 px breite Abschluss-/Bordsteinkante zeichnen; Umfeld und Innenflaeche transparent. |
| paving_border_tl_corner.png | 32 x 32 | Passende aeussere Ecke oben links, Pflaster auf der unteren/rechten Seite. |
| paving_border_itl_corner.png | 32 x 32 | Passende innere Ecke in derselben Ausrichtung wie snow_border_itl_corner.png. |

Die drei Pflastermotive werden im Spiel gedreht, sodass du keine zwoelf Einzelvarianten zeichnen musst. Dafuer neutrale Beleuchtung verwenden; gerichtete Bodenschatten kommen im Spiel dazu. Kein Schnee, Rasen oder Weg fest in die Pflasterkante zeichnen. Es sind transparente Auflagen, keine gefuellten Bodentiles. Das eigentliche Pflaster bleibt mit 24 Weltpixeln kleiner als das 32er-Kartenraster; Abschlusskanten bleiben im 32er-Raster, damit sie an Ecken und Weganschluessen passen. Der Abschluss ist flach/begehbar und erzeugt keine neuen Barrieren.

Danach: Terrainanbindungen im Handytest abnehmen, dann den laengeren Trainingsparcours und den Schussbereich mit demselben Boden-/Randstil fertig gestalten. Die bestehende X-/Y-/Kraftfolge bleibt erhalten. Aktuell keine weiteren Trainingsgrafiken zeichnen, bevor diese Bodenbausteine im Spiel geprueft sind.

## Stand 0.39 - Alle Schnee-Innenecken erhalten

- Alle zwoelf border-Dateien aus tiles aktualisiert; ihre Transparenz wird beibehalten.
- Neu integriert: snow_border_itl_corner.png, snow_border_itr_corner.png, snow_border_ibl_corner.png und snow_border_ibr_corner.png (je 32x32).
- Pflastergrafik unveraendert, im Spiel mit 24x24 statt 32x32 dargestellt.
- Vorhandene Stangenbilder im Spiel ca. 20 Prozent groesser dargestellt; kein neues Zeichnen noetig.
- Fuer diesen Stand keine weiteren Pflichtgrafiken.

## Stand 0.38 - Boden- und Schneerandpaket eingebaut

- Erhalten: tiles/paving_01.png, container_floor_storage.png, container_floor_meeting.png (je 32x32), container_wall.png (32x64).
- Erhalten: snow_border_top/bottom/left/right.png und snow_border_tl/tr/bl/br_corner.png (je 32x32).
- grass-worn.png ist fuer abgenutzte Trainingsstellen integriert; snow.png aktualisiert.
- Alle Dateinamen bleiben unveraendert. t/b/l/r stehen fuer top/bottom/left/right.
- Fuer diesen Stand keine weiteren Pflichtgrafiken. Zuerst Vorplatz, Platzkanten und Innenraum im Handytest beurteilen.
- Innenecken sind in diesem Paket nicht enthalten. Die vorhandenen Aussenkanten reichen fuer die rechteckigen Flaechen; Wege bleiben an ihren Anschluessen offen. Fuer spaetere stark verwinkelte Bodenformen koennen vier Innenecken folgen.

## Stand 0.37 - Neue Fussballgrafiken eingebaut

- Erhalten: props/goal_large_front.png und props/goal_large_back.png.
- Erhalten: characters/penalty/fc/pierre_idle_1.png, pierre_idle_2.png, pierre_dive_left.png, pierre_dive_right.png, pierre_save_high.png und pierre_save_low.png. Dateinamen und Zeichenflaechen bleiben unveraendert.
- Pierre ist der FCL-Heimkeeper. Weitere Spieler koennen spaeter unter derselben Struktur folgen.
- Die Zuschauer werden auf Wunsch erst nach Fertigstellung des Minispiels bearbeitet. Aktuell keine neue Pflichtgrafik.
- Prioritaet ist der praktische Test der langen Drei-Spuren-Runde und der bestehenden X-/Y-/Kraftfolge. Kiosk bleibt unveraendert.

## Erhalten und eingebaut in 0.32

Wurst-Zweierpackung, Pommesbeutel, einzelne fertige Wurst/Pommes, leere Papierschale, sechs Leergut-Kistenvarianten, Fensterlandschaft sowie je vier Dampf-/Rauchbilder sind eingebaut. Die vorhandenen Dateinamen werden verwendet; nichts umbenennen oder nochmals zeichnen. Alle 151 Quell-PNGs wurden auf Aktualisierungen geprueft.

## Erhalten und eingebaut in 0.31

- Kreidewagen: line_marker_up.png, line_marker_down.png und aktualisierte Seitenansicht vorhanden und richtungsabhaengig integriert. Nicht erneut zeichnen.
- Gruene Kisten: alle Fuellstaende von deposit_crate_green_0.png bis deposit_crate_green_filled_6.png vorhanden und verwendet.
- Kiosk: vorhandene Figur vorlaeufig als Gast, Bildbestellungen aus den vorhandenen Teller-/Flaschenbildern. Separate Gastvarianten koennen spaeter ergaenzt werden; fuer diesen Test ist keine neue Pflichtgrafik erforderlich.

Die folgenden Abschnitte dokumentieren aeltere Zeichenanfragen. Bereits als integriert genannte Dateien werden nicht nochmals benoetigt.

## Kiosk-Update 0.30

Der eigene gesamte Innenraum und alle bisher hochgeladenen Prozess-/Teller-/Flaschenbilder sind integriert. Separate Grill-, Fritteusen- und Kuehlschrankbilder aus der urspruenglichen Liste werden fuer diesen Ansatz nicht mehr benoetigt. Die Geraete sind Teil des 320x180-Hintergrunds. Die Lebensmittel-Overlays bleiben ebenfalls 320x180 und behalten ihre Originalposition.

Aktuelle Kiosk-Dateien: kiosk_inside.png, kiosk_inside_trash.png, kiosk_sausage.png, kiosk_sausage_overcooked.png, kiosk_fries.png, kiosk_fries_overcooked.png, cup_full.png, cup_full_cold.png, cup_empty.png, sausage_plate.png, fries_plate.png und sausage_fries_plate.png unter minigames/kiosk/. Diese Namen sind unterstuetzt, kein Umbenennen notwendig.

Weitere Kiosk-Art ist fuer diesen Test nicht erforderlich. Roh-/Zwischenzustaende oder Kundenbilder koennen nach dem Bedienungstest folgen. Die aeltere Liste darunter beschreibt die vorherige Planung.

# Grafikbedarf fuer die neue Spielmechanik

Nicht alles auf einmal zeichnen: zuerst Wagen und Torrueckseite, danach Torwart und Kiosk. Alle PNGs transparent, gleicher Stil und Blickwinkel wie die vorhandenen Assets. Vorhandene fertige Bilder bleiben nutzbar.

| Prioritaet | Pfad unter assets/ | Zeichenflaeche | Hinweis |
|---|---|---|---|
| 1 | props/line_marker_up.png, line_marker_down.png | jeweils 96x96 | Nach oben/unten schiebbarer Kreidewagen. Gemeinsamer Bodenkontakt der Kreideausgabe bei (48,84), damit die Spur nicht springt. |
| 1 | props/goal_large_back.png | 224x128 | Dasselbe grosse Tor von hinten, passend zum bestehenden goal_large.png. |
| 2 | characters/keeper/keeper_idle.png | 128x96 | Eigener Torwart, frontal, anderer Trikotsatz. Figur mittig, Fussanker (64,86). |
| 2 | characters/keeper/keeper_dive_left.png, keeper_dive_right.png | jeweils 128x96 | Links/rechts springen; gemeinsame Zeichenflaeche, kein automatisches Zuschneiden. |
| 2 | characters/keeper/keeper_save_high.png, keeper_save_low.png | jeweils 128x96 | Oben/unten parieren, passend zu den drei Zielhoehen. |
| 3 | minigames/kiosk/sausage_raw.png, sausage_cooked.png, sausage_burnt.png | jeweils 64x64 | Nur Wurst, ohne Teller und Pommes. |
| 3 | minigames/kiosk/fries_raw.png, fries_cooked.png, fries_burnt.png | jeweils 64x64 | Pommes einzeln bzw. als Portion; gleiche Position in allen drei Bildern. |
| 3 | minigames/kiosk/beer_warm.png, beer_cold.png | jeweils 32x64 | Gleiche Flasche; kalt durch dezente Kondensation statt grossen Effekten. |
| 3 | minigames/kiosk/grill.png, fryer.png | jeweils 128x96 | Leere Stationen, Lebensmittel werden separat aufgelegt. |
| 3 | minigames/kiosk/fridge.png | 96x128 | Getraenkekuehlung; Flaschen nicht fest mit einzeichnen. |
| 4 | buildings/stand.png | ca. 384x192 | Echte Zuschauertribuene, frontal und leicht von oben. Die vorhandene bench.png ist die Auswechselbank. |
| 4 | minigames/final/crowd.png | ca. 384x128 | Dichte Fans in Rot/Schwarz hinter dem Tor, transparent, keine Torpfosten einzeichnen. |

Noch nicht vorhandene Dateien werden nicht als Pflichtgrafiken geladen. Diese Liste beschreibt die naechste Integration; 0.29 nutzt vorhandene eigene Bilder als vorlaeufige Stations-, Fan- und Torwartdarstellung. Eine zweite Toransicht wird nicht durch falsches Spiegeln ersetzt.
