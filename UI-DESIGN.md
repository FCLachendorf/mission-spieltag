## Stand 0.37 - Gemeinsame Fussballoberflaeche

football-scene.css gibt Dribbeln, Trainingstorschuss und Finale eine gemeinsame volle Buehne mit kompakten Pixelanzeigen. Zielphasen bleiben X, Y und gruener Kraftbereich. Nicht eingefuehrt: direktes Zielen im Tor; Nutzer hat die bisherigen Stopps ausdruecklich gewaehlt. Hintergrund nutzt vorhandene eigene Gras-/Schneebilder. Drei sichtbare Laufspuren, perspektivische Hindernisse, Spielfigur von hinten mit Ball und Tor am Ende. Pierre nur als Heimkeeper, Gegenpart weiterhin Platzhalter bis weitere Spieler folgen. Keine neue Zuschauertextur angefordert.

# GUI und Containerdetails - Stand 0.32

Aktuell: Sticker-Zoom auf Wunsch entfernt. Eigene Seitentextur mit Titeln in der oberen schwarzen Box. Vorladen aller Heftdateien beim Betreten; Seitenwechsel erst nach fertigem Laden und Decoding. Die neue U-Bank steht hinten rechts, Tisch und Wandfundstueck sind eingebaut. Geisterhinweise nach vier Sekunden ohne Eingabe zeigen nur die Bedienung, ohne Fortschritt zu erzeugen. Die folgenden aelteren Abschnitte dokumentieren vorherige Versionen.

Abgeschlossen: eigenes Heft auf dem Tisch mit Vorder-/Rückcover, vier Innenseiten als zwei Doppelseiten, 26 lokale Sticker mit festen Klebeversätzen, Pfeile/Wischen/Tastatur, Sticker-Vergrößerung und Fehlerbehandlung. Eigene BH-Wandtextur und Fundstückansicht. Separate album_closed-Textur ist nicht erforderlich.

Gemeinsame Pixelrahmen, Buttonzustände, eckige Interaktionsklammern am Objekt und segmentierte Haltefortschritte sind umgesetzt. Schriften bleiben Minecraftia und RasterForge. Keine neuen Pflicht-GUI-Texturen nötig.

Nächste visuelle Prüfung: Querformat 640×360 und 844×390, Touchflächen, Bildgrößen im Heft, Lesbarkeit und Übersicht der bestehenden HUD-Elemente. Die Spiel-/Navigationslogik ist getestet; eine vollständige visuelle Handyprüfung ist noch offen.

Noch vor weiteren Stadionfunktionen: Rückmeldungen zum neuen Heft und den Markierungen einarbeiten, HUD-Abstände und Aufgabenanzeige im praktischen Handytest abstimmen. Danach Verkaufsstand und weitere Ausbauten.

## Verwendete Dateien

- `assets/album/cover_front.png`, `cover_back.png`: 288×384, unverändert.
- `assets/album/normal cards/` und `shiny/`: 26 unterschiedliche Sticker; Reihenfolge siehe README.md.
- `assets/props/bra_wall.png`: 64×208, Seitenverhältnis erhalten.

## Ergänzung 0.22

Druckvorlagen und eingeklebte Karten sind getrennte Ebenen. BH-Wanddarstellung auf ein Drittel der Figurenhöhe reduziert. Dekoboxen haben Kollision und Tiefenverdeckung. Als nächste freiwillige Bild-Ergänzungen sind eine einzelne Papierseite, Tisch und L-Bank unter ASSETS.md spezifiziert. Rückseitentext wird erst nach Auswahl gesetzt.

## Proportionen 0.24

Bank um 10 % verkleinert und an die rechte Wand geschoben. Figur nur im Innenraum um 35 % vergroessert. BH 64 Weltpixel hoch an der rechten Wand; Tisch und Wandobjekt werden von der Bank nicht mehr ueberzeichnet. Vollstaendig sortierte Kategorien zeigen automatisch gefuellte Regale. Keine neuen Texturen erforderlich.

## Laufwege 0.25

Tisch samt Heft nach unten versetzt. Moebelkollisionen umfassen die sichtbaren Fussbereiche und beruecksichtigen eine elliptische Standflaeche. Gang hinter dem Tisch, beide Seitenwege und alle Innenraumaktionen mit Wegsuche und Bewegungsregression geprueft.

## Bankdetails 0.26

Hintere Bankfuesse und Boxen gehoeren zur hinteren Zeichenebene; nur die beiden Seitenarme verdecken die Figur im Gang. Tisch 10 % groesser, Heft und Kollision passend nachgefuehrt, rechter Laufweg bleibt frei.

## Mobile Training und Innenraum 0.27

Trainingsfeld nutzt die volle Buehnenbreite. Gleichmaessige Canvas-Transformation mit passender Pointer-Ruecktransformation; kompakte Kopf-/Fusszeilen. Kraftmarker und Wertung haben dieselbe X-Position, unabhaengig von der Fingerhoehe bei aktivem Ziehen. Regale mit Inhalt 50 % groesser an der Rueckwand, Tisch 18 Weltpixel hoeher.

## Spieltagsabschluss 0.28

Vor dem Art-Durchgang ist die funktionale Hauptgeschichte bis zum Torwart-Finale geschlossen. Kiosk und Stadion nutzen die vorhandenen eigenen Texturen. Minispiel-Hintergruende, Kraft-/Zielanzeigen und Torwartfigur werden gemeinsam ueberarbeitet. Derzeit vorhandene Spielertextur als Torwart; keine Behauptung einer fertigen Torwartanimation.

## Neuaufbau der Spieltagsmechaniken 0.29

Kiosk mit drei Stationen und Kundenauswahl statt zweier Halteaufgaben. Kreidewagen mit bewegungsabhaengiger Abdeckung derselben Linien, die schwach angezeigt werden. Pokalfinale mit unsichtbaren 5x3-Zonen, abwechselnden Rollen, TuS Lachendorf und unabhaengigem Bot. Torwart startet zentriert; Gegnerziele werden nicht nach dem Spielerklick veraendert. Vorhandene Figur-/Essensbilder sind weiterhin Platzhalter fuer die noch benoetigten eigenen Minispieltexturen. Keine fertige visuelle Abnahme behauptet.

## Kiosk-Szene 0.30

Alle Scene-Hotspots beziehen sich auf die unveraenderte Zeichenflaeche 320x180. Die Overlays nutzen denselben Rahmen in 16:9. Kundenkarten liegen im schwarzen Fenster; Bierkuehlung links, Tellerablage links vom Grill, Rueckgabeflaschen daneben, volle/leere Kiste unten, Muelleimer unten links. Maus/Touch haben dieselben Koordinaten; Tastaturaktivierung der Hotspots ist ebenfalls moeglich. Menue-Vorschau hat eigene Rundendaten ohne Aufgabenbelohnung.

## Kiosk 0.31

Eigener Stil in kiosk-scene.css, nach den bisherigen Oberflaechenregeln geladen. Keine zentrierte, verkleinerte Szenenbox. Szenenkoordinaten werden auf die volle aktuelle Browserflaeche abgebildet. Gaeste/Sprechblasen im Fenster, drei Teller links am Grill, Zutaten unten rechts, volle Kisten links und Leergut rechts. Handzustand als ausdrueckliche Anzeige, ohne Stellplatz unten rechts. Blick-/Interaktionskontrolle in Chrome mit drei Viewportgroessen und Touch-Emulation durchgefuehrt. Gaeste verwenden vorerst die bestehende Spielfigur.

## Kiosk 0.32

Drei Kuehlschrankspalten und zwei explizite Pommeskorb-Ziele. Einzelne Grillplaetze werden nach Zustand gezeichnet; die Lebensmittel-PNGs bleiben unveraendert. Neue leere Papierschalen ersetzen Platzhalterumrisse. Kistenbilder inklusive Leerflaschenvarianten sind mit ihren sichtbaren Raendern in die Faecher eingepasst. Winterlicher Fensterhintergrund und eigene Pixel-Dampf-/Rauchbilder ergaenzen die Szene.
