# Finale - Stand 0.113

Der finale Ablauf ist jetzt durchgehend verbunden: geuebte Schusssteuerung, Viersekunden-Keeperwahl nach dem Pfiff, Landung, Ergebnisphase und Pixelblende in Vereinsfarben zum naechsten Versuch. Die Blende schliesst/oeffnet ueber 420 ms. Geometrie, 9/6-Felder und Spielregeln bleiben aus 0.109 erhalten.

## Atmosphaere

Vier Banden bleiben in fester Reihenfolge board_1 bis board_4. Dahinter liegt genau eine grosse Crowd-Flache mit deckungsgleicher Vorder-/Hinterreihe, ohne gekachelte Mini-Gruppen. Gemeinsamer Massstab und leicht versetzte Spruenge. Die vier gelieferten Crowd-Layer sind nativ 480x96 statt 320x96 breit. Bei normalen Bildschirmbreiten bleiben die Personen gleich gross wie in 0.112; die Gesamtflaeche deckt die sichtbare Breite mit leichtem seitlichem Ueberstand ab. Kein Kacheln oder Wiederholen der Ebenen. Banden um 24 Szenenpixel abgesenkt, damit die Figuren mehr Raum bekommen.

Gerichtete Silhouettenschatten fuer Tor, Schuetzen und Keeper, Kontakt-/Bodenschatten fuer Banden und Ball. Der Ballschatten folgt dem Bodenpfad, nicht der Ballhoehe. Licht-/Schattenrichtung einheitlich. Die 420-ms-Uebergaenge zeigen Dunkelrot plus FC-Wappen fuer den kommenden FC-Schuss und Dunkelgruen plus TuS-Wappen fuer den kommenden TuS-Schuss.

## Abschluss

1. Nach dem entscheidenden Versuch endet zuerst die Keeperlandung und die Ergebnisphase. Ein eigener Abschlusszeitpunkt ist vom naechsten Rundenwechsel getrennt: keine Vereinsblende, nur eine sanfte neutrale Abdunklung. Das eigene Schussergebnis und der Sieg werden erst beim sichtbaren Ballkontakt verbucht; kein allgemeiner gruener Erfolgsrahmen im Finale.
2. Beim Sieg erscheint der Originalpokal fuer 1,8 Sekunden gross in der Bildmitte, mit goldenen Pixelstrahlen, leichter Schwebeanimation und Pokalsieger-Titel darueber. Beim Eintritt von Uwe bleibt seine Bildschirmposition und Groesse erhalten. Uwes Sprechblase bleibt im Vordergrund. Vier Konfettikanonen (unten links/rechts und mittig links/rechts) starten zusammen 280 Teilchen zum oberen Rand. Alle 15 Sprites sind 60 Prozent groesser. Danach faellt fortlaufender Regen. Bei Niederlage folgt ein kurzer 900-ms-Abschlussmoment vor Uwe, ohne Siegeskonfetti.
3. Erst nach Uwes Dialog erscheint die vorhandene Storykarte als Popup ueber dem weiter sichtbaren, abgedunkelten Finale. Download, Teilen und Rueckkehr rechts. Exportieren schliesst das Popup nicht; Konfetti und Publikum laufen bis zur Rueckkehr weiter.
4. Nach Rueckkehr bedankt sich Uwe ueber der weiter animierten Finalszene. Erst beim Schliessen seines Dankes und Eintritt in das Freispiel beziehungsweise Vereinsgelaende enden Konfetti und Crowd. Nach einem Sieg nennt er Freispiel und freie Erkundung. Nach einer ersten Niederlage verweist er auf Training und den bezahlten Wiederantritt; keine versehentliche kostenlose Freischaltung.

Die drei Abschlussphasen ceremony/card/thanks werden pro Finalversuch gespeichert und nach Neuladen fortgesetzt. Ergebniswerte und bezahlter Antritt werden dabei erhalten. Historisches Oeffnen der letzten Karte startet weder einen neuen Versuch noch einen zweiten Pflichtdialog. Beim Neuladen waehrend eines noch fliegenden eigenen Balls setzt man direkt vor diesem Schuss mit demselben Keeperplan und ohne neue Antrittskosten fort. Verborgene Tabs pausieren Partikel und Loops; Geraeuschregler und reduzierte Bewegung werden respektiert. Maximal 520 Konfettiteile gleichzeitig. Ohne aktive Keeperwahl wird erst beim Fristende unsichtbar Feld 4 (unten Mitte) verwendet. Ausgewaehlte Ecken bleiben erhalten.

## Grafikstand

Der gelieferte Originalpokal trophy.png ist eingebaut, unveraendert in 96x96 statt der zuvor vorgeschlagenen 96x128. Er ersetzt im Siegesmoment das vorlaeufige FC-Wappen. Die aktualisierte Originalvignette (320x180) liegt ueber der Szene und unter HUD/Bedienung/Konfetti. Aktuell fehlen fuer diesen Abschnitt keine Pflichtgrafiken oder Sounds.

Als naechster optionaler Feinschliff bieten sich eine kurze Netzreaktion nach Treffern und kleine Absprungpartikel am Keeper an. Erst nach Nutzerentscheidung umsetzen. Danach echte Handyabnahme und Startbildschirm/Charakterwahl aus LAUNCH-CHECKLIST.md.
