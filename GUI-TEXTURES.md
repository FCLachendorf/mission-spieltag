# GUI-Zeichenpaket – gemeinsame Grundlage
Stand: nach Version 0.50. Ablage aller neuen PNGs im Desktop-Quellprojekt unter assets/gui/.

Dieses Paket ist fuer Hauptspiel, Uwe-Dialoge, Einstellungen und alle Minispiele gedacht. Bitte zuerst die elf Dateien dieser Liste zeichnen. Es sind kleine wiederverwendbare Bauteile, keine fertigen Screenshots.

## Stilvorschlag
Warme Pixelart passend zu Fenster, Kiosk und Inventar. Dunkelgruene Flaechen, cremefarbene Schrift aus dem Spiel, warme gold/beige Kanten. FC-Rot fuer wichtige Aktionen. Wenig Dekoration, klare Silhouetten, leicht erhabene Rahmen und dezente harte Schatten nach rechts unten. Ein bis zwei Pixel grosse abgestufte Ecken; keine weichgezeichneten Raender oder Fototexturen.

Die Farben sind eine konkrete gemeinsame Ausgangsbasis:
| Verwendung | Farbe |
| --- | --- |
| Dunkle Aussenkontur | #101B17 |
| Hauptflaeche | #20382B |
| Vertiefte Flaeche | #15271F |
| Warme Rahmenkante | #A88E59 |
| Lichtkante | #E7CB83 |
| Rote Hauptaktion | #9C3442 |
| Creme fuer spaetere Schrift und Symbole | #FFF0CE |
| Harter Schatten | #0C1511 |

Schrift und Symbole NICHT in die Rahmen zeichnen. Leichte Farbvariationen innerhalb dieser Palette sind fuer Pixelstruktur moeglich; keine grossen zufaelligen Kratzer im Mittelteil.

## Elf Dateien
Alle Abmessungen sind Originalpixel, PNG mit Transparenz ausserhalb der Form. Die Mitte von Fenstern, Buttons und Slots ist gefuellt.

| Datei | Groesse | Zeichenauftrag | Feste Raender |
| --- | --- | --- | --- |
| panel_main.png | 48 x 48 | Hauptrahmen: dunkelgruene gefuellte Flaeche, warme doppelte Kante, dezentes Relief. Fuer grosse Dialoge und kleine HUD-Felder. | 8 px an jeder Seite |
| panel_inset.png | 32 x 32 | Vertiefter Unterrahmen fuer Aufgabenfelder, Statistiken und Hilfetexte. Dunkler als Hauptpanel, schmalere optische Kante. | 8 px an jeder Seite |
| button_primary.png | 48 x 24 | Roter wichtiger Button, leicht erhaben, heller oben/links und dunkel unten/rechts. Ohne Text oder Icon. | 6 px an jeder Seite |
| button_primary_pressed.png | 48 x 24 | Derselbe rote Button gedrueckt: flacher, obere Kante dunkler, untere Lichtkante schmaler. Gleiche Zeichenflaeche und Aussenform. | 6 px an jeder Seite |
| button_secondary.png | 48 x 24 | Dunkelgruener normaler Button, gleiches Rahmenmotiv und gleiche Form wie der rote Button. | 6 px an jeder Seite |
| button_secondary_pressed.png | 48 x 24 | Derselbe gruene Button gedrueckt, passend zum roten gedrueckten Zustand. | 6 px an jeder Seite |
| slot_empty.png | 32 x 32 | Leeres Ablagefeld: dunkle, leicht vertiefte Mitte mit zurueckhaltendem Rand. Keine Gegenstaende, Zahlen, Auswahlmarkierung oder Regalgrafik. | 4 px an jeder Seite |
| progress_track.png | 48 x 16 | Waagerechter leerer Balkenrahmen mit dunkler Vertiefung. Innenraum genau x4–43 und y4–11. Keine Fuellung und keine Zahlen hineinzeichnen. | 4 px an jeder Seite |
| progress_fill.png | 16 x 8 | Gold/beige Balkenfuellung, oben leicht heller, unten dunkler. Bis an alle vier Bildkanten gefuellt, ohne Rahmen oder transparente Aussenraender. Links und rechts nahtlos wiederholbar. | Keine festen Endkappen |
| joystick_base.png | 64 x 64 | Runde dunkelgruene Grundplatte fuer den beweglichen Touch-Joystick, weiche Abstufung aus harten Pixelstufen, dezenter heller Rand. Kreis exakt mittig, transparente Umgebung. | Keine Skalierung als Rahmen |
| joystick_knob.png | 24 x 24 | Passender heller Daumenknopf: creme/beige, dunkle Kontur, leicht erhaben. Kreis exakt mittig, transparente Umgebung. | Keine Skalierung als Rahmen |

## Wie die festen Raender funktionieren
Du zeichnest jeweils das komplette kleine Bauteil. Wir schneiden die Datei im Code gedanklich in neun Bereiche: vier Ecken, vier Kanten und die Mitte. Ecken behalten ihre Form; die Kanten und die Mitte werden passend zum Inhalt erweitert. Deshalb brauchen wir zum Beispiel keinen eigenen Rahmen fuer jede Fensterbreite.

Bei panel_main.png liegen alle Ecken und Randdetails innerhalb der aeusseren acht Pixel. Der Bereich x8–39 / y8–39 ist die erweiterbare Mitte. Dort nur eine ruhige Grundflaeche oder eine sehr dezente wiederholbare Struktur zeichnen. Eine Grafik, die ueber die gesamte Fensterbreite laeuft, wuerde beim Vergroessern verzerrt.

Bei Buttons gilt dasselbe mit sechs Pixel Rand. Normaler und gedrueckter Zustand duerfen ihre Aussenabmessungen nicht veraendern; Textversatz und Tastendruckbewegung setzt das Spiel.

Bei progress_track.png wird vor allem der mittlere waagerechte Abschnitt erweitert. progress_fill.png liegt darin und wird entsprechend dem Fortschritt abgeschnitten. Eine zweite gruene oder rote Fuellung ist zunaechst nicht erforderlich; Zustandsfarben koennen im Code aus derselben Grafik abgeleitet werden.

## Vorhandenes weiterverwenden
assets/minigames/material-sort/slot_selected.png (16 x 16) ist bereits vorhanden. Dieser Rahmen bleibt als gemeinsame Auswahlmarkierung; bitte keine neue Kopie zeichnen. Die Auswahl liegt als transparente Ebene ueber slot_empty.png.

Beide Schriftdateien sind vorhanden: RasterForge fuer Titel, Minecraftia fuer sonstige Texte. Uwe-Portraets, Vereinslogo, Gegenstaende, Boden- und Szenengrafiken bleiben eigenstaendige vorhandene Assets.

## Keine zusaetzlichen Dateien fuer diese Zustaende
Hover, Tastaturfokus und deaktivierte Buttons werden im Code aus den Grundgrafiken dargestellt. Ebenso Texte, Zaehler, Levelplaketten, Fortschrittsprozente, dunkler Hintergrund hinter Dialogen, Erfolgseffekte und Aktions-Haltefortschritt. Fuer Schliessen, Zurueck und Pause reichen vorerst einheitliche Text-/Symbolbeschriftungen auf den gemeinsamen Buttons. So entsteht kein eigener Zeichenauftrag fuer jede einzelne Funktion.

## Reihenfolge
1. Zuerst panel_main.png, button_primary.png und button_secondary.png zeichnen. Diese drei definieren den Stil.
2. Danach die beiden gedrueckten Buttons, panel_inset.png und slot_empty.png.
3. Zum Schluss progress_track.png, progress_fill.png und die beiden Joystickteile.

Wenn die ersten drei Dateien vorliegen, bauen wir daraus die Pfandspiel-Referenzansicht. Dort stimmen wir Proportionen und Abstaende ab, bevor alle anderen Oberflaechen umgebaut werden.

## Anschliessende Umsetzung
Gemeinsame CSS-Variablen und Klassen fuer Rahmen, Schriftgroessen, Buttonzustaende, Abstaende und Zaehler. Touchflaechen mindestens 44 logische Pixel, Hauptaktionen vorzugsweise 48. Rasterhoehen, Szenen und Spiellogik bleiben pro Minispiel passend zum Inhalt.

Danach uebertragen wir die Grundlage auf Haupt-HUD und Minimap, Uwe, Einstellungen, Fenster-Minispiel, Regalsortieren, Pfandspiel, Kiosk und Training/Elfmeter. Das Sammelheft behaelt seine Seitengrafiken und bekommt dieselben Navigationsbuttons. Abschliessend entsteht eine Referenzseite mit Beispielbauteilen und allen Zustaenden als Vorlage fuer neue Minispiele.


## Ergebnisfenster - Zeichenvorgabe 0.119

Pflicht: assets/gui/result_panel.png, 192x112 Pixel, PNG mit Transparenz nur ausserhalb der Rahmenkontur. Gleiche Palette und Lichtkante wie button_primary/button_secondary, dunkles Weinrot beziehungsweise sehr dunkle Innenflaeche und feiner brauner Rahmen. Keine Schrift, Buttons, Zahlen oder fest eingebaute gruene Balken.

Acht Pixel Rand an allen Seiten fuer feste Ecken und dehnbare gerade Kanten. Innenflaeche ruhig und moeglichst gleichmaessig, damit sie sich verzerrungsfrei fuellen laesst. Wichtige Verzierungen nur in den Ecken; keine Dekoration quer ueber dehnbare Kanten. Mittig mindestens 160x80 Pixel frei halten. Text und vorhandene Buttons werden separat daruebergelegt. Ein Panel reicht fuer Sieg und Fehlschlag.

Optional: assets/gui/result_success.png und result_fail.png, je 24x24 Pixel, transparenter Hintergrund, dieselbe Palette. Kleiner Pixelhaken/Stern fuer Erfolg und kantiges Pixelkreuz fuer Fehlschlag. Keine zweiten Buttonvarianten erforderlich.

Stand 0.120: Nutzer liefert getrennte result_panel_sucess.png und result_panel_fail.png, beide 192x112. Vorhandene status_success.png/status_fail.png je 24x24 werden verwendet. Alle Dateinamen unveraendert. Keine neue Ergebnisgrafik mehr erforderlich. panel_main.png ebenfalls aktualisiert.
