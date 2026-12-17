# Finale – Stand 0.107, 16.12.2026

Die bisherige 0.100-Auswahl wurde erweitert. Aktueller Ablauf:

1. Kiosk abschließen → zur Auswechselbank bei (190, 492).
2. Auf der Original-Taktiktafel mindestens fünf Schützen und anschließend Pierre oder Markus wählen. Links/rechts bleibt die Welt sichtbar, die Tafel selbst ist deckend. Ganze Tafel und Inhalt scrollen gemeinsam. Originale Drehphasen führen zur Rückseite. Profilkreis aus gui/profil_circle.png, optisch zentrierte Minecraftia-Nummern, Original-Auswahltextur und kein Keeper-Haken. Einmal festgelegte, global identische Kartenreihenfolge mit gemischten Wertfarben, auch nach erneutem Öffnen; die Auswahlreihenfolge bleibt davon unabhängig. Zwei kompakte Schützen pro Zeile auf einer seit 0.105 um 10 % verkleinerten Tafel (im Handy-Querformat seit 0.106 nochmals 18 % kleiner), Porträts mit sichtbarem Kragen und farbige Werte. Beschriftete Bewertungen mit Rot-Grün-Skala; Zähler 0/5 bis 20/5 oben rechts. Seitliche Sammelheft-Pfeile wechseln bei unveränderter Scrollposition die Seite; die Drehung dauert 275 ms. Markus oben und Pierre unten neben den fest in der Rückseite eingezeichneten Toren. Verlassen steht auf beiden Seiten unten links; ein kurzer Tipp auf den dunklen Hintergrund schließt ebenfalls, ein Scroll-Wischen nicht. Beide Keeperwerte stehen linksbündig unter dem Namen in getrennten Abschnitten. Die einmalige Anleitung erklärt die Liste; kein Hinweisbutton oder Seitenzähler in der Auswahl.
3. „Aufstellung steht“ speichert nur die vorbereitete Aufstellung und schließt die Tafel. Kein direktes Finale und keine Abbuchung. Zielring und Pfeil führen zum oberen Elfmeterpunkt bei (450, 255).
4. Erst dort startet der Antritt. FC-Wappen schlägt von oben ein, dann VS, danach TuS von unten; roter/schwarzer und grüner/schwarzer Hintergrund, VS und „Pokal-Finale – Elfmeterschießen“. Das Intro bleibt stehen, bis der Nutzer „Elfmeterschießen starten“ drückt; auch Escape startet es nicht. Der Hintergrund zeigt echte Spielpixel und dezente rotierende Pixelstrahlen ab der unteren Mitte. Der Startbutton steht groß und mittig unter dem Titel. Reduzierte Bewegung wird berücksichtigt.
5. Schießen und Halten wechseln sich ab. Nach dem entschiedenen Match erscheint die Abschlusskarte automatisch.

## Wiederantritt und freies Spielen

Erster Antritt kostenlos. Nach einer Niederlage zunächst 25 Vereinstaler pro neuem Antritt, erst am Elfmeterpunkt abgezogen. Neuaufstellen oder Abbrechen an der Bank kostet nichts. Das neu angelegte Match, die Aufstellung und die Abbuchung werden gemeinsam gespeichert, bevor das Intro erscheint. Ein Neuladen im Intro oder ein fortgesetztes Match kostet kein zweites Mal. Bei Speicherfehler keine neue Buchung.

Nach einer Niederlage bleibt insbesondere das Training erreichbar: weitere Dreierserien bringen je 15 Taler. Zu wenig Geld führt nicht in eine Sackgasse. Nach dem ersten Pokalsieg bleibt freies Spielen dauerhaft offen, inklusive kostenloser weiterer Finalantritte; ein verlorenes späteres Freundschaftsfinale entzieht diese Freigabe nicht.

Entwurf (`penaltySelection`), nächste bestätigte Aufstellung (`cupPreparedLineup`) und laufende Aufstellung (`cupLineup`) sind getrennt. Laufende Partien werden am Punkt fortgesetzt. Bei Gleichstand folgen übrige Personen in Listenreihenfolge, erst nach allen 20 wird wiederholt.

## Abschlusskarte

Original-Storyhintergründe gui/credits_loss.png und gui/credits_win.png, blau für Niederlage und rot/gold für Sieg. PNG-Export in 1080×1920, zusätzlich Teilen über das native Freigabemenü, wo Datei-Sharing verfügbar ist. Sonst Download. Kein automatischer Instagram-Post. Die zuletzt abgeschlossene Karte ist über „Meine Abschlusskarte“ erneut verfügbar.

Gespeicherte Werte pro Ergebnis: Endstand, Sieg/Niederlage, Finalversuch, aktive Spielzeit, erspielte Taler aus Aufgaben/Training, Trainingstore, gewählter Keeper und Spielfigur. Ergebniswerte werden beim Abschluss eingefroren und durch spätere Trainingsrunden oder Wiederholungen nicht verändert.

Aktive Zeit zählt sichtbares Spiel einschließlich Aufstellung und Intro, pausiert bei verborgenem Tab, im Einstellungsmenü, in GUI-Prüfansicht und auf der Ergebnisansicht. Sie endet mit dem ersten Pokalsieg. Regelmäßig und bei Spielaktionen gespeichert. Für ältere Spielstände ohne bisherige Zeitmessung lautet die Kennzeichnung „Spielzeit seit Update“; alte Spielzeit wird nicht erfunden. Beim späteren Startbildschirm den Beginn ausdrücklich auf „Spiel starten“ legen.

Talerzahl meint die tatsächlich erspielten Aufgaben-/Trainingsbelohnungen vor Ausgaben, ohne Test-Startguthaben, Migrationsgutschrift oder PC-Einsätze/-Auszahlungen. Auf der Karte entsprechend beschriftet.

## Grafikstand

182 relevante Dateien mit Desktop-Quelle per SHA-256 abgeglichen: 86 neue und 11 geänderte Bilder übernommen. Alle 20 Personen mit acht 64×128-Posen. Sörens Ordner heißt `sören`, Tobis Ordner `tobias`; IDs bleiben kompatibel `soren`/`tobi`. Jetzt auch alle 20 im vorhandenen Spielfiguren-Menü und Kiosk-Gästepool. Neuer Startbildschirm bleibt eigener nächster Schritt.

Pierre und Markus haben je sechs aktuelle Keeperposen: Stand 80×120, Seite 120×100, hoch 80×160, tief 80×100. Gemeinsame normalisierte Fuß-/Handanker und Faktor 1,25. Gegnerkeeper weiter mit eigenständigen 64er-/96er-Metadaten; seine Maße werden nicht aus Pierre abgeleitet. Desktop unverändert.

Am 16.12. ausdrücklich korrigiert: Alle Bewertungen sind ein Gag. Für alle Schützen gelten identisches Zieltempo, 55 Pixel Kontrollhalbbereite und 650 ms Flugzeit. Seit 0.109 haben beide Keeper dieselbe vier Sekunden lange Vorabwahl nach dem Pfiff und decken genau eines von sechs Feldern ab. Körpergröße verändert nur die Zeichnung. Weder Werte noch fiktive Zehn-Elfmeter-Bilder beeinflussen das Ergebnis. Pierre 7,8/10 und Markus 5/10 bleiben reine Anzeigewerte.

## Danach

Szenenumbau und 9/6-Mechanik sind seit 0.108 eingebaut: Das Schiessen bleibt wie beim Training, das interne 3x3-Raster ist unsichtbar. Beim Halten gibt es sechs sichtbare Felder und eine viersekundige Auswahl nach dem Pfiff. Details und verbleibende Grafikbeitraege: siehe FINALE-NEXT.md. Die vorhandenen Abschluss-Hintergründe sind eingebaut. Anschließend den Start vollständig überarbeiten. Verbindliche offene Punkte stehen in `LAUNCH-CHECKLIST.md`, Texturvorgaben in `PENALTY-TEXTURES.md`.

## Stilkorrektur 0.102

Original-Profilkreis und fünf Tafelframes sind eingebaut. Die Rückseite enthält die beiden festen Tore samt Treffermarken; es werden keine zusätzlichen Tore darüber gezeichnet. Seit 0.104 auch eigene Auswahlgrafik, beschriftete Werte, Zähler oben rechts, VS, Wappeneinschlag-Sound, Abschlusskarten und Icon. Hände entfallen. Nur die Welt um die Tafel bleibt sichtbar.

15 zusätzliche Winterpflanzen um das Spielfeld, außerhalb von Feld, Toren, Ausbauten, Arbeitszielen, Wegzufahrt und Lampen. Keine zusätzliche Kollision. Pflanzen bleiben mit ihrer gesamten Grafik innerhalb der 960×864-Stadionkarte. Neue/alte Fundstücke werden weiterhin gegen verdeckte Positionen geprüft.

Aktuelle Zeichenaufträge einschließlich Maße stehen vollständig in PENALTY-TEXTURES.md. Keine neue generische Tafel, keine neue Zahlenserie und keine neue Kopfserie zeichnen.
