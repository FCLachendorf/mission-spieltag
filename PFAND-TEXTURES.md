# Pfandspiel: Texturen und Ablauf

Stand 0.60. Grün = Bier, Gelb = Softdrinks. Alle acht Flaschentexturen aus assets/minigames/deposit sind eingebaut. Vorhandene Kistengrafiken werden gemeinsam mit den Weltstapeln verwendet; keine doppelten Dateien nötig.

## Ablauf

5×5-Raster, zwei Sorten mit jeweils vier Leveln. Nur gleiche Sorte und gleiche Stufe verschmelzen. Level 4 in die passende Kiste ziehen oder zuerst antippen und anschließend die Kiste antippen. Ziel bleibt je sechs Level-4-Flaschen.

Der Generator lädt automatisch in 1.900 ms. Ein Klick gibt 25 % Ladung dazu, auch mehrere Finger können ihn beschleunigen. Die nächste Sorte und Stufe werden angezeigt. Neue Flaschen sind mit 75 % Wahrscheinlichkeit Level 2, sonst Level 1. Die Erzeugung berücksichtigt den restlichen Bedarf je Sorte; es entsteht kein wertloser Überschuss. Bei vollem Raster bleibt die volle Ladung erhalten.

Neue Runden beginnen mit 60 Sekunden aktiver Spielzeit. Nach Niederlagen folgen 70, 80 und höchstens 90 Sekunden. Versteckte Tabs und geschlossene Dialoge pausieren; Ziehen pausiert nicht. Bei Ablauf zentrale rote Ergebnisanzeige mit Wiederholen/Verlassen, bei Erfolg grüne Anzeige mit Rückkehr zum Container. Keine sichtbaren Rückgängig-/Neustart-Buttons während einer Runde. Fortschritt und Restzeit bleiben gespeichert. Alte laufende Spielstände ohne Uhr bekommen beim Umstieg 90 Sekunden; bereits erledigte Aufgaben bleiben erledigt.

Alte laufende Runden behalten ihre Restzeit, einschließlich bestehender 90-Sekunden-Runden. Die Anzahl verlorener Versuche bleibt gespeichert; Verlassen einer aktiven Runde zählt nicht als Niederlage.

25 Taler einmalig. Erfolgreich abgeschlossene Story-Spiele sind bis zum Pokalfinale nicht erneut spielbar. Danach und im Container-Test gibt es freie Wiederholungen ohne erneute Auszahlung.

## Hintergrund und Statusgrafik

Der gelieferte eigene Hintergrund minigames/deposit/background.png ist eingebaut. Keine zusätzliche Raumzeichnung nötig. Vorhandener GUI-Rahmen mit grüner/roter Fläche für die Ergebnisse. gui/status_success.png markiert fertige Schneebahnen. Die transparente Karton-Vorschau bleibt; keine Deko-Ablagematte nötig.

## Bestehende Grafiken

beer_1.png bis beer_4.png und soft_1.png bis soft_4.png bleiben bei 32×64 transparent, gemeinsamer Auflagepunkt, keine eingebrannten Zahlen. Keine fünften Level. Grüne und gelbe Kisten mit null bis sechs leeren Pfandflaschen liegen in props und werden direkt referenziert.

Im Materialraum stehen sechs grüne und fünf gelbe Stapel unten, gemischte Zwei-, Drei- und Viererstapel. Vor Abschluss überwiegend leer, danach gefüllt. Größen, Positionen, Laufwege und Kollisionen wurden vom Nutzer bestätigt.

## Zeitprüfung

500 modellierte Runden mit einer Kombination/Abgabe alle 650 ms und einer Vierer-Klickserie etwa alle vier Sekunden: 71–86 Sekunden, Median etwa 78 Sekunden. Ohne Beschleunigen ist die automatische Flaschenmenge grundsätzlich zu klein. Das betrifft die unterstützte 90-Sekunden-Stufe. Zusätzlich wird eine schnelle 60-Sekunden-Runde geprüft; echte Schwierigkeit auf dem iPhone bleibt gemeinsam abzunehmen.

## Bedienung ab 0.60

Verlassen fragt während einer laufenden Runde nach. Die Runde bleibt samt Uhrstand gespeichert. Hinweis zeigt eine halbtransparente Vorführung mit vorhandenen Flaschen beziehungsweise Zeigefinger und pausiert Uhr und Generator. Tippen, Enter oder Ablauf der kurzen Vorführung setzen das Spiel fort. Es werden keine echten Flaschen bewegt.
