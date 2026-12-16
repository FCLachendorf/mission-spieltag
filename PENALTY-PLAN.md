# Elfmetervorbereitung – Stand 0.100, 16.12.2026

Nach der abgenommenen Kiosk-Schicht führen Aufgabenanzeige, Ring und Pfeil an die vorhandene FC-Auswechselbank. Dort öffnet sich die Vorbereitung. Der Menüeintrag „Elfmeter-Test: Auswahl an der Bank“ erstellt einen gesicherten Teststand nach dem Kiosk. „Eigenen Spielstand wiederherstellen“ verwendet dieselbe vorhandene Originalsicherung.

## Auswahl

1. Zuerst Schützen: alle 20 Personen, je Kreisporträt, Name, Elfmetersicherheit und Schusskraft. Antippen hängt die Person an die Reihenfolge. Halbtransparenter roter Kreis mit Nummer über dem Gesicht. Erneutes Antippen entfernt die Person; die übrigen Nummern rücken nach.
2. Mindestens fünf, höchstens alle 20. Weiter ist zuvor grau und deaktiviert, ab fünf rot. Die Liste scrollt unabhängig vom festen Footer.
3. Danach Torwart: Markus oder Pierre, mit Keeperwert und Größe. Beide können zusätzlich als Schützen ausgewählt werden. Zurück erlaubt Änderungen der Schützenreihenfolge.
4. Zum Finale übernimmt die Aufstellung. Der bestehende Finalstart gegen TuS Rasendorf folgt. In einer laufenden Partie führt die Bank direkt zum Fortsetzen; die Aufstellung bleibt fest.

Bei Gleichstand folgen zunächst alle noch nicht ausgewählten Personen in der angezeigten Listenreihenfolge. Erst nach allen 20 beginnt dieselbe Reihenfolge erneut. Diese Regel steht vor dem Weiterbutton. Dadurch muss auch bei einer Auswahl von fünf niemand vorzeitig zweimal schießen.

Auswahlentwurf (`penaltySelection`) und verwendete Aufstellung (`cupLineup`) werden getrennt gespeichert. Abbrechen behält den Entwurf und verändert kein Match. Ältere begonnene Partien ohne Aufstellung behalten ihr Ergebnis und erhalten eine kompatible Standardreihenfolge mit Pierre im Tor. Alle Bewertungen stehen zentral in `penalty-roster.js`.

## Vorgegebene Werte

1 = Elfmetersicherheit, 2 = Schusskraft. Alle folgenden Feldspielerwerte wurden vom Nutzer am 16.12.2026 genannt; keine Zufallswerte.

| Person | Sicherheit | Schusskraft |
| --- | ---: | ---: |
| Chrissi | 6 | 7 |
| Florian | 3 | 10 |
| Jamie | 8 | 7 |
| Julio | 1 | 4 |
| Lauro | 9 | 8 |
| Lewin | 9 | 5 |
| Malte | 7 | 6 |
| Markus | 5 | 5 |
| Pierre | 8 | 9 |
| Marvin | 2 | 6 |
| Mauritz | 1 | 7 |
| Niklas | 8 | 10 |
| Patto | 8 | 7 |
| Phillip | 7 | 6 |
| Samuel | 10 | 10 |
| Simon | 6 | 8 |
| Sören | 8 | 9 |
| Timo | 5 | 3 |
| Tobi | 5 | 6 |
| Yannick | 2 | 10 |

Pierre: Halten 7,8/10, Größe 1,61 m. Markus: Halten 5/10, Größe 1,67 m. Durchschnitt der Schützen: Sicherheit 5,9; Kraft 7,15. Zehnerskala, keine behauptete reale Trefferquote.

## Erste spielbare Balance

- Sicherheit: langsamere Richtungs-/Höhenmarkierung und breiterer grüner Kontrollbereich. Perfekte Werte ersetzen keine Eingabe; Kraftkontrolle und Torgrenzen bleiben nötig.
- Kraft: kürzere sichtbare Flugzeit (950 − 45 × Wert Millisekunden) und dadurch weniger Zeit für die Reichweite des gegnerischen Keepers. Gewertet werden der tatsächlich gestoppte Zielpunkt und die vor dem Schuss festgelegte gegnerische Sprungrichtung.
- Keeperwert: Reaktionsfenster (500 + 17 × Wert Millisekunden) und geometrische Reichweite. Körpergröße verändert Reichweite und proportional die Grafik. Keine nachträgliche Ergebnisänderung oder statistische Tor-Garantie.
- Auswahl der Person beeinflusst keine zufällige gegnerische Zielwahl. Grundlegende Fünferregel, vorzeitige Entscheidung und paarweise Entscheidung im Sudden Death bleiben erhalten.

## Texturen und offene Arbeit

Für die neue Auswahl gezielt 45 vorhandene Dateien mit dem Desktop-Quellordner per SHA-256 verglichen: 9 Änderungen und 18 neue Bilder übernommen. Je Front-Stand/Rücken-Stand/Rücken-Gang für 13 Personen geprüft; Markuss sechs aktualisierte Keeperposen zusätzlich übernommen. Keine Quelldateien verändert und kein übriger Texturabgleich.

Markus ist jetzt tatsächlich 80×120 im Stand, 120×100 seitlich, 80×160 hoch und 80×100 tief. Das ist Faktor 1,25 gegenüber den alten Metadaten; Zeichenmaßstab, Fuß- und Kontaktpunkte berücksichtigen diesen Faktor gemeinsam. Pierre verwendet fürs Porträt und Schießen seine neue Laufgrafik, fürs Halten vorerst die vorhandenen älteren Paraden. Seine Sprungdarstellung wird später gemeinsam überarbeitet; neue Keeperposen jetzt nicht pauschal anfordern.

13 eigene Frontansichten für die Auswahl vorhanden. Mauritz, Niklas, Patto, Samuel, Sören, Tobi und Yannick erscheinen bis zur Fertigstellung ihrer Bilder mit Initialen; sie bleiben voll spielbar. Die bestehende Auswahl der Weltfigur bleibt bei ihren sechs vollständig eingebundenen Sätzen. Für Simon wurden hier nur die drei benötigten neuen Ansichten übernommen, nicht alle acht Weltposen.

Zeichenvorschläge stehen in `PENALTY-TEXTURES.md`. Kreis, Auswahlüberlagerung, Zahlen, Namen und Werte werden im Menü gezeichnet. Noch offen: Nutzerabnahme auf dem echten Handy, Schwierigkeit im vollständigen Finale, Pierre-Paraden und spätere gestalterische Texturen.
