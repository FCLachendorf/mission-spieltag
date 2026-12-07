# Pfandspiel: Texturen und Ablauf

Stand 0.58. Grün = Bier, Gelb = Softdrinks. Alle acht Flaschentexturen aus assets/minigames/deposit sind eingebaut. Vorhandene Kistengrafiken werden gemeinsam mit den Weltstapeln verwendet; keine doppelten Dateien nötig.

## Ablauf

5×5-Raster, zwei Sorten mit jeweils vier Leveln. Nur gleiche Sorte und gleiche Stufe verschmelzen. Level 4 in die passende Kiste ziehen oder zuerst antippen und anschließend die Kiste antippen. Ziel bleibt je sechs Level-4-Flaschen.

Der Generator lädt automatisch in 600 ms. Ein Klick gibt 25 % Ladung dazu, auch mehrere Finger können ihn beschleunigen. Die nächste Sorte und Stufe werden angezeigt. Neue Flaschen sind mit 65 % Wahrscheinlichkeit Level 2, sonst Level 1. Die Erzeugung berücksichtigt den restlichen Bedarf je Sorte; es entsteht kein wertloser Überschuss. Bei vollem Raster bleibt die volle Ladung erhalten.

60 Sekunden aktive Spielzeit. Versteckte Tabs und geschlossene Dialoge pausieren; Ziehen pausiert nicht. Bei Ablauf zentrale rote Ergebnisanzeige mit Wiederholen/Verlassen, bei Erfolg grüne Anzeige mit Rückkehr zum Container. Keine sichtbaren Rückgängig-/Neustart-Buttons während einer Runde. Fortschritt und Restzeit bleiben gespeichert. Alte laufende Spielstände ohne Uhr bekommen beim Umstieg 60 Sekunden; bereits erledigte Aufgaben bleiben erledigt.

25 Taler einmalig. Erfolgreich abgeschlossene Story-Spiele sind bis zum Pokalfinale nicht erneut spielbar. Danach und im Container-Test gibt es freie Wiederholungen ohne erneute Auszahlung.

## Noch zu zeichnen

| Datei unter assets/ | Größe | Motiv |
| --- | --- | --- |
| minigames/deposit/background.png | 320×180 | Ruhiger Lagerraum im vorhandenen Pixelstil. Freie Mitte, keine eingebauten Flaschen, Kisten, Raster, Buttons oder Texte. Die Bedienoberfläche liegt darüber. |

Bis dahin verwendet das Pfandspiel den vorhandenen Raumhintergrund des Materialspiels. Eigene Ergebnisboxen sind nicht nötig: vorhandener GUI-Rahmen mit grüner/roter Fläche.

## Bestehende Grafiken

beer_1.png bis beer_4.png und soft_1.png bis soft_4.png bleiben bei 32×64 transparent, gemeinsamer Auflagepunkt, keine eingebrannten Zahlen. Keine fünften Level. Grüne und gelbe Kisten mit null bis sechs leeren Pfandflaschen liegen in props und werden direkt referenziert.

Im Materialraum stehen sechs grüne und fünf gelbe Stapel unten, gemischte Zwei-, Drei- und Viererstapel. Vor Abschluss überwiegend leer, danach gefüllt. Größen, Positionen, Laufwege und Kollisionen wurden vom Nutzer bestätigt.

## Zeitprüfung

500 modellierte Runden mit einer Aktion alle 650 ms, ohne manuelle Generatorbeschleunigung: 37–47 Sekunden, Median etwa 42 Sekunden. Echtes Tempo, Übersicht und Schwierigkeit auf dem iPhone bleiben gemeinsam zu prüfen.
