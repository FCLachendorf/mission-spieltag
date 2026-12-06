# Zeichenpaket: Material sortieren
Stand 0.45. Dies ist der Auftrag fuer die naechsten Grafiken; aktuell funktioniert das Spiel weiterhin mit vorhandenen Gegenstaenden und gezeichneten Regalboeden.

Ziel: dieselbe warme Pixelart wie Fenster und Kiosk, mit echter Perspektive, dunklen Konturen, gut lesbaren Gegenstaenden und dezenten rot-schwarzen FC-Akzenten. Kein Text in die Grafiken zeichnen. Dateinamen exakt verwenden.

Ablage im Desktop-Quellprojekt: assets/minigames/material-sort/

| Datei | Pixelgroesse | Inhalt |
| --- | --- | --- |
| background.png | 320 x 180 | Materialraum aus frontaler Spielperspektive: helle Containerwand oben, grauer Boden unten, dezente Gebrauchsspuren. Keine Regale, Gegenstaende, Texte oder Buttons; alles kommt separat davor. |
| shelf_empty.png | 96 x 192 | EIN leeres Regal, frontal mit leichter sichtbarer Oberseite wie im Spiel. Fuenf Boeden, jeder mit drei freien Plaetzen. Dunkles Metallgestell, warme graubraune Boeden; transparente Umgebung. Keine Items oder Beschriftungen. |
| item_ball.png | 64 x 64 | Ein einzelner Fussball, transparent. |
| item_kit.png | 64 x 64 | Ein einzelnes rot-schwarzes Trikot, transparent. |
| item_cone_red.png | 64 x 64 | Ein einzelnes rotes Trainingshuetchen, transparent. |
| item_cone_yellow.png | 64 x 64 | Dasselbe Trainingshuetchen in Gelb, transparent; gleiche Silhouette. |
| item_box.png | 64 x 64 | Eine kleine Materialkiste, transparent. |
| slot_selected.png | 32 x 32 | Optional: dezenter goldener Rahmen mit transparenter Mitte fuer den ausgewaehlten Ablageplatz. |

## Zuerst zeichnen
background.png und shelf_empty.png bringen den groessten Unterschied. Die fuenf Items koennen danach einzeln ersetzt werden. slot_selected.png ist optional; Auswahl und Erfolgsanimation funktionieren bereits ohne neue Grafik.

## Regal-Raster (damit Grafik und Interaktion zusammenpassen)
96 x 192 Pixel insgesamt. Seitliche Pfosten: x0–5 und x90–95. Nutzbare Innenbreite: x6–89, drei gleich breite Spalten von 28 Pixeln (x6–33, x34–61, x62–89). Fuenf Gegenstandsflaechen: y8–35, y44–71, y80–107, y116–143, y152–179. Direkt unter jedem Bereich liegt ein vier Pixel hoher Regalboden (y36–39, y72–75, y108–111, y144–147, y180–183). Obere/untere Abschlusskante in den verbleibenden Pixeln. Das fertige Regal wird dreimal verwendet; keine drei Varianten notwendig. Dieses feste Raster wird beim Einbau der gelieferten Grafik in die Slotpositionen uebernommen.

## Gegenstaende
Alle fuenf Dateien haben dieselbe 64er-Zeichenflaeche. Sichtbares Motiv innerhalb x8–55 und y8–55; unterster Auflagepunkt bei y55. Trikot darf hoeher/schmaler, Ball runder und Huetchen schmaler sein; keine zufaelligen grossen transparenten Aussenraender. Licht von links oben; leichte Kontaktdunkelheit am Objektfuss, keinen grossen Schlagschatten auf die transparente Umgebung malen. Hintergrund wirklich transparent, kein Schachbrett einzeichnen. Keine weichgezeichneten oder geglaetteten Raender.

## Was automatisch entsteht
Texte, Restzuege, Fortschritt, Buttons, Hinweise, Drag-Groesse, Schatten und die Animation bei drei gleichen Gegenstaenden werden im Spiel erzeugt. Dafuer keine fertigen Screenshots oder Grafikvarianten fuer jede Kombination zeichnen.
