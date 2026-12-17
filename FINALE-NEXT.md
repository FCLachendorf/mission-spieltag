# Finale - Stand 0.111

Der finale Ablauf ist jetzt durchgehend verbunden: geuebte Schusssteuerung, Viersekunden-Keeperwahl nach dem Pfiff, Landung, Ergebnisphase und Pixelblende in Vereinsfarben zum naechsten Versuch. Die Blende schliesst/oeffnet ueber 420 ms. Geometrie, 9/6-Felder und Spielregeln bleiben aus 0.109 erhalten.

## Atmosphaere

Vier Banden bleiben in fester Reihenfolge board_1 bis board_4. Dahinter liegt genau eine grosse Crowd-Flache mit deckungsgleicher Vorder-/Hinterreihe, ohne gekachelte Mini-Gruppen. Gemeinsamer Massstab und leicht versetzte Spruenge. Crowd darf oben und seitlich aus dem Bild ragen. Banden um 24 Szenenpixel abgesenkt, damit die Figuren mehr Raum bekommen.

Gerichtete Silhouettenschatten fuer Tor, Schuetzen und Keeper, Kontakt-/Bodenschatten fuer Banden und Ball. Der Ballschatten folgt dem Bodenpfad, nicht der Ballhoehe. Licht-/Schattenrichtung einheitlich. Die 420-ms-Uebergaenge zeigen Dunkelrot plus FC-Wappen fuer den kommenden FC-Schuss und Dunkelgruen plus TuS-Wappen fuer den kommenden TuS-Schuss.

## Abschluss

1. Nach dem entscheidenden Versuch endet zuerst die Keeperlandung.
2. Uwe jubelt mit dem Nutzer oder reagiert auf die Niederlage. Beim Sieg: Originalpokal als Siegesmotiv, Siegessound, Konfettikanonen von beiden Bildschirmraendern und anschliessender fortlaufender Regen aus allen 15 gelieferten Sprites. Niederlagen bleiben ohne Siegeskonfetti.
3. Erst nach Uwes Dialog erscheint die vorhandene Storykarte als Popup ueber dem weiter sichtbaren, abgedunkelten Finale. Download, Teilen und Rueckkehr rechts. Exportieren schliesst das Popup nicht; Konfetti und Publikum laufen bis zur Rueckkehr weiter.
4. Nach Rueckkehr endet der Regen und Uwe bedankt sich. Nach einem Sieg nennt er Freispiel und freie Erkundung. Nach einer ersten Niederlage verweist er auf Training und den bezahlten Wiederantritt; keine versehentliche kostenlose Freischaltung.

Die drei Abschlussphasen ceremony/card/thanks werden pro Finalversuch gespeichert und nach Neuladen fortgesetzt. Ergebniswerte und bezahlter Antritt werden dabei erhalten. Historisches Oeffnen der letzten Karte startet weder einen neuen Versuch noch einen zweiten Pflichtdialog. Verborgene Tabs pausieren Partikel und Loops; Geraeuschregler und reduzierte Bewegung werden respektiert. Maximal 210 Konfettiteile gleichzeitig.

## Grafikstand

Der gelieferte Originalpokal trophy.png ist eingebaut, unveraendert in 96x96 statt der zuvor vorgeschlagenen 96x128. Er ersetzt im Siegesmoment das vorlaeufige FC-Wappen. Aktuell fehlen fuer diesen Abschnitt keine Pflichtgrafiken oder Sounds.

Als naechster optionaler Feinschliff bieten sich eine kurze Netzreaktion nach Treffern und kleine Absprungpartikel am Keeper an. Erst nach Nutzerentscheidung umsetzen. Danach echte Handyabnahme und Startbildschirm/Charakterwahl aus LAUNCH-CHECKLIST.md.
