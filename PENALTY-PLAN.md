# Finale – Stand 0.101, 16.12.2026

Die bisherige 0.100-Auswahl wurde erweitert. Aktueller Ablauf:

1. Kiosk abschließen → zur Auswechselbank bei (190, 492).
2. Auf einer halbtransparenten Taktiktafel mindestens fünf Schützen und anschließend Pierre oder Markus wählen. Alle 20 vollständig gestalteten Figuren sind verfügbar. Welt und Bank bleiben sichtbar. Reihenfolge/Nummerierung wie bisher.
3. „Aufstellung steht“ speichert nur die vorbereitete Aufstellung und schließt die Tafel. Kein direktes Finale und keine Abbuchung. Zielring und Pfeil führen zum oberen Elfmeterpunkt bei (450, 255).
4. Erst dort startet der Antritt. FC-Wappen fliegt von links, TuS-Wappen von rechts ein; roter/schwarzer und grüner/schwarzer Hintergrund, VS und „Pokal-Finale – Elfmeterschießen“. Intro etwa 3,9 Sekunden, überspringbar. Reduzierte Bewegung wird berücksichtigt. In einem versteckten Tab pausiert das Intro.
5. Schießen und Halten wechseln sich ab. Nach dem entschiedenen Match erscheint die Abschlusskarte automatisch.

## Wiederantritt und freies Spielen

Erster Antritt kostenlos. Nach einer Niederlage zunächst 25 Vereinstaler pro neuem Antritt, erst am Elfmeterpunkt abgezogen. Neuaufstellen oder Abbrechen an der Bank kostet nichts. Das neu angelegte Match, die Aufstellung und die Abbuchung werden gemeinsam gespeichert, bevor das Intro erscheint. Ein Neuladen im Intro oder ein fortgesetztes Match kostet kein zweites Mal. Bei Speicherfehler keine neue Buchung.

Nach einer Niederlage bleibt insbesondere das Training erreichbar: weitere Dreierserien bringen je 15 Taler. Zu wenig Geld führt nicht in eine Sackgasse. Nach dem ersten Pokalsieg bleibt freies Spielen dauerhaft offen, inklusive kostenloser weiterer Finalantritte; ein verlorenes späteres Freundschaftsfinale entzieht diese Freigabe nicht.

Entwurf (`penaltySelection`), nächste bestätigte Aufstellung (`cupPreparedLineup`) und laufende Aufstellung (`cupLineup`) sind getrennt. Laufende Partien werden am Punkt fortgesetzt. Bei Gleichstand folgen übrige Personen in Listenreihenfolge, erst nach allen 20 wird wiederholt.

## Abschlusskarte

Vorläufig im Code gestaltete Storykarte, blau für Niederlage und rot/gold für Sieg. PNG-Export in 1080×1920, zusätzlich Teilen über das native Freigabemenü, wo Datei-Sharing verfügbar ist. Sonst Download. Kein automatischer Instagram-Post. Die zuletzt abgeschlossene Karte ist über „Meine Abschlusskarte“ erneut verfügbar.

Gespeicherte Werte pro Ergebnis: Endstand, Sieg/Niederlage, Finalversuch, aktive Spielzeit, erspielte Taler aus Aufgaben/Training, Trainingstore, gewählter Keeper und Spielfigur. Ergebniswerte werden beim Abschluss eingefroren und durch spätere Trainingsrunden oder Wiederholungen nicht verändert.

Aktive Zeit zählt sichtbares Spiel einschließlich Aufstellung und Intro, pausiert bei verborgenem Tab, im Einstellungsmenü, in GUI-Prüfansicht und auf der Ergebnisansicht. Sie endet mit dem ersten Pokalsieg. Regelmäßig und bei Spielaktionen gespeichert. Für ältere Spielstände ohne bisherige Zeitmessung lautet die Kennzeichnung „Spielzeit seit Update“; alte Spielzeit wird nicht erfunden. Beim späteren Startbildschirm den Beginn ausdrücklich auf „Spiel starten“ legen.

Talerzahl meint die tatsächlich erspielten Aufgaben-/Trainingsbelohnungen vor Ausgaben, ohne Test-Startguthaben, Migrationsgutschrift oder PC-Einsätze/-Auszahlungen. Auf der Karte entsprechend beschriftet.

## Grafikstand

182 relevante Dateien mit Desktop-Quelle per SHA-256 abgeglichen: 86 neue und 11 geänderte Bilder übernommen. Alle 20 Personen mit acht 64×128-Posen. Sörens Ordner heißt `sören`, Tobis Ordner `tobias`; IDs bleiben kompatibel `soren`/`tobi`. Jetzt auch alle 20 im vorhandenen Spielfiguren-Menü und Kiosk-Gästepool. Neuer Startbildschirm bleibt eigener nächster Schritt.

Pierre und Markus haben je sechs aktuelle Keeperposen: Stand 80×120, Seite 120×100, hoch 80×160, tief 80×100. Gemeinsame normalisierte Fuß-/Handanker und Faktor 1,25. Gegnerkeeper weiter mit eigenständigen 64er-/96er-Metadaten; seine Maße werden nicht aus Pierre abgeleitet. Desktop unverändert.

Bewertungen und erste Balance bleiben in `penalty-roster.js`: Sicherheit → Markierungstempo und Kontrollzone, Kraft → Flugzeit und Gegnerreichweite, Keeperwert/Größe → Reaktionsfenster, Reichweite und Grafik. Eine Zehn erzeugt kein automatisches Tor. Pierre 7,8/10 und 1,61 m; Markus 5/10 und 1,67 m.

## Danach

Noch nötig: Nutzerabnahme des eigentlichen Elfmeterschießens und der Paraden, weitere Balance, individuelle Abschluss-Hintergründe. Anschließend den Start vollständig überarbeiten. Verbindliche offene Punkte stehen in `LAUNCH-CHECKLIST.md`, Texturvorgaben in `PENALTY-TEXTURES.md`.
