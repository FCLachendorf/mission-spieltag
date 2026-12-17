# Finale - Stand 0.112

Der finale Ablauf ist jetzt durchgehend verbunden: geuebte Schusssteuerung, Viersekunden-Keeperwahl nach dem Pfiff, Landung, Ergebnisphase und Pixelblende in Vereinsfarben zum naechsten Versuch. Die Blende schliesst/oeffnet ueber 420 ms. Geometrie, 9/6-Felder und Spielregeln bleiben aus 0.109 erhalten.

## Atmosphaere

Vier Banden bleiben in fester Reihenfolge board_1 bis board_4. Dahinter liegt genau eine grosse Crowd-Flache mit deckungsgleicher Vorder-/Hinterreihe, ohne gekachelte Mini-Gruppen. Gemeinsamer Massstab und leicht versetzte Spruenge. Crowd ist gegenueber 0.111 um 20 Prozent verkleinert. An freien Seiten setzt sich der dunkle Stadionhintergrund fort; kein Kacheln oder Wiederholen der Figuren. Banden um 24 Szenenpixel abgesenkt, damit die Figuren mehr Raum bekommen.

Gerichtete Silhouettenschatten fuer Tor, Schuetzen und Keeper, Kontakt-/Bodenschatten fuer Banden und Ball. Der Ballschatten folgt dem Bodenpfad, nicht der Ballhoehe. Licht-/Schattenrichtung einheitlich. Die 420-ms-Uebergaenge zeigen Dunkelrot plus FC-Wappen fuer den kommenden FC-Schuss und Dunkelgruen plus TuS-Wappen fuer den kommenden TuS-Schuss.

## Abschluss

1. Nach dem entscheidenden Versuch endet zuerst die Keeperlandung und die Ergebnisphase. Es folgt keine weitere Schuetzenwechsel-Blende.
2. Beim Sieg erscheint der Originalpokal fuer 1,8 Sekunden gross in der Bildmitte, mit Siegessound, Konfettikanonen von beiden Bildschirmraendern und anschliessendem fortlaufenden Regen aus allen 15 gelieferten Sprites. Danach gratuliert Uwe; der Pokal bleibt ueber seinem Dialog-Hintergrund sichtbar. Bei Niederlage reagiert Uwe ohne Siegeskonfetti oder Pokalmoment.
3. Erst nach Uwes Dialog erscheint die vorhandene Storykarte als Popup ueber dem weiter sichtbaren, abgedunkelten Finale. Download, Teilen und Rueckkehr rechts. Exportieren schliesst das Popup nicht; Konfetti und Publikum laufen bis zur Rueckkehr weiter.
4. Nach Rueckkehr endet der Regen und Uwe bedankt sich. Nach einem Sieg nennt er Freispiel und freie Erkundung. Nach einer ersten Niederlage verweist er auf Training und den bezahlten Wiederantritt; keine versehentliche kostenlose Freischaltung.

Die drei Abschlussphasen ceremony/card/thanks werden pro Finalversuch gespeichert und nach Neuladen fortgesetzt. Ergebniswerte und bezahlter Antritt werden dabei erhalten. Historisches Oeffnen der letzten Karte startet weder einen neuen Versuch noch einen zweiten Pflichtdialog. Verborgene Tabs pausieren Partikel und Loops; Geraeuschregler und reduzierte Bewegung werden respektiert. Maximal 210 Konfettiteile gleichzeitig.

## Grafikstand

Der gelieferte Originalpokal trophy.png ist eingebaut, unveraendert in 96x96 statt der zuvor vorgeschlagenen 96x128. Er ersetzt im Siegesmoment das vorlaeufige FC-Wappen. Die Originalvignette (320x180) liegt ueber der Szene und unter HUD/Bedienung/Konfetti. Aktuell fehlen fuer diesen Abschnitt keine Pflichtgrafiken oder Sounds.

Als naechster optionaler Feinschliff bieten sich eine kurze Netzreaktion nach Treffern und kleine Absprungpartikel am Keeper an. Erst nach Nutzerentscheidung umsetzen. Danach echte Handyabnahme und Startbildschirm/Charakterwahl aus LAUNCH-CHECKLIST.md.
