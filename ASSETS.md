# Texturen-Checkliste – Mission Spieltag

Stand 0.14. Dateien unter `assets/` ablegen. PNG, transparenter Hintergrund, keine weichen Skalierungsfilter. Größen sind Zeichenflächen in Pixeln; bei größerem Motiv bitte zusätzliche transparente Ränder nennen. Gebäude und große Gegenstände aus derselben leicht erhöhten Perspektive wie der Container. Bodenanker jeweils unten mittig am sichtbaren Motiv.

## Schon vorhanden – bitte nicht erneut zeichnen

- [x] Zwei Winterbäume und drei Winterbüsche (unterschiedliche Zeichenflächen unterstützt).
- [x] Drei Schneehaufen in `environment/` und fünf Schneeflocken in `particles/`.
- [x] Container-Zustände, Garage, Fenster-Minispiel mit Hammer und Lappen.
- [x] Spieler mit und ohne Schaufel, Gehbilder.
- [x] Bälle, Hütchen, Trikot, Materialkiste, Schaufel und Regal.
- [x] Leere und gefüllte grüne/gelbe Pfandkisten.
- [x] `props/line_marker.png` (96×96) und `props/training_dummy.png` (64×128). Für kommende Platzaufgaben bereit; noch keine neue Aufgabe damit umgesetzt.

## Paket 1 – Trainingsfeld vorbereiten (als Nächstes)

Mit vorhandenen Hütchen, Aufstellfigur und Kreidewagen lässt sich bereits viel programmieren. Diese Ergänzungen machen Start und fertigen Zustand klarer:

- [x] `props/pole_bundle.png` – 64×64: gebündelte Trainingsstangen zum Abholen im Geräteraum.
- [x] `props/training_pole.png` – 32×64: einzelne aufgestellte Stange, Fuß unten mittig.
- [x] `props/goal_small.png` – 128×96: kleines Trainingstor, transparentes Netz; kein Hintergrundrasen.
- [x] `props/ball_bag_empty.png` und `props/ball_bag_filled.png` – 64×64: Ballnetz bzw. Ballsack am Geräteraum.

Zielmarkierungen, Fortschrittsbalken und Kreidelinien werden zunächst im Code gezeichnet. Dafür brauchst du keine Einzelbilder. Spielfelder werden vor diesen Aufgaben längs ausgerichtet.

## Paket 2 – Verkaufsstand aufbauen

Erst nach Paket 1 nötig. Je Gebäudezustand gleiche Zeichenfläche und exakt gleicher Standort:

- [ ] `buildings/kiosk_worn.png` – 192×160: geschlossener, unfertiger Verkaufsstand.
- [ ] `buildings/kiosk_restored.png` – 192×160: fertiger Stand mit offener Ausgabe und Ablage.
- [ ] `props/cup_empty.png` – 32×32: leerer Becher.
- [ ] `props/cup_full.png` – 32×32: gleicher Becher gefüllt, identische Position.
- [ ] `props/sausage_plate.png` – 32×32: Bratwurst auf Pappteller, ohne Markenaufschrift.

Geplante Verwendung: Stand herrichten und eine kurze Bestellrunde spielen. Keine dauernd wiederholte Schneeschaufelpflicht.

## Paket 3 – Das fertige Lachtstadion

- [ ] `buildings/stand_worn.png` – 256×160: kleines unfertiges Tribünenelement.
- [ ] `buildings/stand_restored.png` – 256×160: gleiches Element mit fertigen Sitz-/Stehplätzen.
- [ ] `environment/floodlight_off.png` – 64×192: Flutlichtmast, Licht aus.
- [ ] `environment/floodlight_on.png` – 64×192: identischer Mast mit leuchtenden Lampen; Lichtschein macht der Code.
- [ ] `props/goal_large.png` – 192×128: großes Tor für die Stirnseite des längs liegenden Platzes.
- [ ] `props/bench.png` – 96×64: Vereinsbank, passend zu den vorhandenen Gebäuden.

## Später optional – keine Voraussetzung

- [ ] `environment/fence_horizontal.png` – 64×64: wiederholbares waagerechtes Zaunstück.
- [ ] `environment/fence_vertical.png` – 32×64: entsprechendes senkrechtes Stück.
- [ ] `props/team_photo_frame.png` – 64×48: Rahmen für Mannschaftsbilder im Container; Bildinhalt separat.
- [ ] Eigenes Sammelheft: erst Seitenformat und Bedienung gemeinsam festlegen, danach Cover und Seiten zeichnen.

## Partikel und GUI

Aktuell keine neuen Partikel erforderlich. Windrichtung, Böen und individuelle Bewegung entstehen im Code. Die fünf Schneeflocken reichen. Staub, Funken oder Schneespritzer erst ergänzen, wenn eine konkrete Aktion sie braucht.

Auch ein komplettes GUI-Paket lohnt sich erst nach den nächsten Aufgaben: Dann stehen benötigte Fenster, Symbole und Größen fest. Die vorhandenen Fonts bleiben.

## Synchronisieren

Die lokalen Quelldateien sind maßgeblich. In 0.14 wurden alle 61 Quelldateien gegen GitHub geprüft und 17 neue/geänderte Dateien übernommen. Schneehaufen liegen jetzt nur unter `assets/environment/` im Repository. Asset-URLs haben eine Versionskennung, damit geänderte Bilder neu geladen werden.

## Uwe (0.16)

- [x] `characters/uwe/uwe_neutral.png`, `uwe_explain.png`, `uwe_point.png`, `uwe_think.png`, `uwe_happy.png`: jeweils 156×192, transparent. Als Dialogfiguren eingebaut. Weitere Laufanimationen sind dafür nicht erforderlich.

## Dekotransport (0.17)

Drei Boxen mit Lichterkette, Kugeln und Girlanden nutzen vorerst die vorhandene Materialkiste mit verschiedenfarbigen Bändern und eigener Beschriftung. Keine neuen Pflichttexturen. Individuelle Kistenbilder können später ergänzt werden.

## Training und Anrufe (0.18)

Trainingsstangen (Bündel 64×156, einzeln 16×156), Ballsack leer/voll (96×96), Kleintor (96×64) und Aufstellfigur (64×128) sind vorhanden. Materialtransport und Stationsaufbau verwenden diese Bilder. Keine neuen Pflichttexturen für den nächsten Slalom-/Torschuss-Schritt. Flutlicht an/aus, Großtor und Bank sind ebenfalls synchronisiert, aber noch nicht als Stadionausbau spielbar.

## Optionale Dekoration (0.19)

- [x] `props/decoration_1.png`, `decoration_2.png`, `decoration_3.png`: 128×128. Eigene Boxen mit Lichterkette/Kugeln, Zuckerstangen, Kränzen/Girlanden ersetzen die Materialkisten-Platzhalter. Alle drei im Treffpunkt hinter der Sitzbank; getrennte Außenablagen.
- [x] Kleintor-Textur für die Schussübung ohne Torwart verwendet. Für die nächste Ballführungsmechanik keine neue Pflichttextur erforderlich.

## GUI und Insider als nächstes (ab 0.20)

Keine neuen Trainings- oder Pflicht-Buttontexturen nötig. Für den Abschluss der Containerdetails: `props/album_closed.png` (32×32, transparent), `album/cover.png` (eigenes Cover im ursprünglichen Hochformat) und `props/bra_wall.png` (64×64, transparent). Genaue Reihenfolge und GUI-Umfang in UI-DESIGN.md.

## Sammelheft und Fundstück (0.21)

- [x] `album/cover_front.png` und `album/cover_back.png`, 288×384. Originale Cover einschließlich Tischobjekt verwendet; `album_closed.png` ist nicht nötig.
- [x] 26 Sticker aus `album/normal cards/` und `album/shiny/`, dazu die bereitgestellten leeren Karten unter `album/empty cards/` übernommen. p19 normal aus dem bisherigen Vereins-Repository ergänzt.
- [x] `props/bra_wall.png`, 64×208: Originalformat unterstützt, Wandansicht und Inspektion.
- [x] Vorder-/Rückseite, Doppelseiten, Wischen, begrenzte Pfeilnavigation, feste Klebeversätze, Sticker-Großansicht und Ladefehler-Behandlung.

## Eingebaut in 0.23

- `album/page_background.png`: 288x384, mit oberer Titelbox; Ueberschriften werden dort daruebergelegt.
- `props/meeting_table.png`: 172x64, Originalformat und transparente Raender beruecksichtigt.
- `props/meeting_bench.png`: 172x96, U-Form mit freiem Innenbereich; hinten rechts im Treffpunkt mit getrennter Tiefenzeichnung der Lehne und Seitenarme.

Alle drei Dateien sind integriert. Keine weiteren Pflichttexturen fuer diese Aenderungen erforderlich. Sticker-Zoom entfernt. Die folgende Liste beschreibt die urspruengliche Grafik-Anfrage, nicht noch fehlende Dateien.

## Papier und Innenmöbel - urspruengliche Anfrage

- [x] Gedruckte Stickerplätze: Die vorhandenen `album/empty cards/pXX_l.png` werden in 0.22 fest und gerade unter den leicht versetzten Stickerbildern angezeigt.
- [ ] `album/page_background.png` – 288×384, eine einzelne Buchseite. Helles, ruhiges Papier mit dezenter Randgestaltung. Ohne Stickerformen, Überschriften oder Seitenzahlen; diese werden im Code angeordnet. Der aktuelle Papierhintergrund funktioniert auch ohne eigene Textur.
- [ ] `props/meeting_table.png` – 128×96, transparent. Graue Tischplatte mit blauem Rand, leicht von oben gesehen, passend zum Tisch im echten Container. Keine Gegenstände einzeichnen; das Heft liegt als eigenes Objekt darauf.
- [ ] `props/meeting_bench.png` – 256×128, transparent. Ganze L-förmige Holzbank mit roten/schwarzen Kissen, gleiche Blickrichtung wie der bisherige Innenraum. Abweichende Zeichenfläche ist möglich; große transparente Ränder bitte vermeiden.

Nur eine fertige Variante je Möbelstück nötig. Kein neues GUI- oder Partikelpaket erforderlich. Ein Rückseitentext wird nach Auswahl im Code über die freie Coverbox gesetzt.

## Eingebaut in 0.28

- buildings/kiosk_worn.png und kiosk_restored.png: 204x156.
- props/sausage_plate.png: 96x64; cup_full.png/cup_empty.png: 32x96.
- props/bench.png: 176x96; goal_large.png: 224x128; line_marker.png: 96x96.
- environment/floodlight_off.png und floodlight_on.png: 64x192.

Eigene Torwartfigur und einheitliche Minispiel-Oberflaechen folgen nach dem vollstaendigen Handytest. Keine weiteren Pflichtdateien fuer den jetzt eingebauten Ablauf.

## Ergaenzung 0.29

Naechste Grafikrunde ist in TEXTURE-CHECKLIST.md konkretisiert. bench.png ist ausschliesslich Auswechselbank. Noch keine Tribuenentextur vorhanden. Kochstationen brauchen getrennte Roh-/Fertig-/Verbrannt-Zustaende; bisherige Teller-/Flaschenbilder bleiben vorlaeufige UI-Bilder.

## Eingebaut in 0.30

minigames/kiosk/: kiosk_inside.png, kiosk_inside_trash.png, kiosk_sausage.png, kiosk_sausage_overcooked.png, kiosk_fries.png, kiosk_fries_overcooked.png (alle 320x180); cup_full.png, cup_full_cold.png, cup_empty.png (32x96); sausage_plate.png, fries_plate.png, sausage_fries_plate.png (96x64). Kisten bleiben props/deposit_crate_green_filled.png und deposit_crate_green.png. Aktualisierte buildings/kiosk_worn.png und kiosk_restored.png (204x156) uebernommen.

## Eingebaut in 0.31

props/line_marker.png (aktualisiert), line_marker_up.png, line_marker_down.png, jeweils 96x96. props/deposit_crate_green_0.png und deposit_crate_green_filled_1.png bis filled_6.png, jeweils 64x64. Alle Varianten werden aktiv verwendet; alte Kistendateien bleiben fuer andere Spielobjekte erhalten. Die Lebensmittel-Overlays werden bei angebrochenen Chargen ausschnittweise gezeichnet, die Original-PNGs bleiben unveraendert.

## Eingebaut und aufgefrischt in 0.32

minigames/kiosk/background_window.png (320x180), empty_plate.png/fries.png/frozen_sausage.png (96x64), frozen_fries.png (64x96), sausage.png (96x32). props/deposit_crate_green_empty_1.png bis empty_6.png (64x64), particles/hot_1.png bis hot_4.png und smoke_1.png bis smoke_4.png (8x8). Aktualisiert: buildings/kiosk_worn.png, props/red_key.png, training_dummy.png und training_pole.png; die Stange ist jetzt 16x128.
