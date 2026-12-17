# Finale - Stand 0.110

Der finale Ablauf ist jetzt durchgehend verbunden: geuebte Schusssteuerung, Viersekunden-Keeperwahl nach dem Pfiff, Landung, Ergebnisphase und Pixelblende in Vereinsfarben zum naechsten Versuch. Die Blende schliesst/oeffnet ueber 420 ms. Geometrie, 9/6-Felder und Spielregeln bleiben aus 0.109 erhalten.

## Atmosphaere

Vier originale Banden in fester Reihenfolge board_1 bis board_4 fuellen die sichtbare Breite. Crowd vorne und hinten teilen denselben Ursprung und Massstab; ihre Spruenge sind zeitlich versetzt. Je Bande wird der passende Crowd-Ausschnitt wiederholt. Zustand 1 beim Warten, Zustand 2 nach einem FC-Tor, einer Parade und beim Sieg. Keine der neuen Dateien wurde umgezeichnet.

## Abschluss

1. Nach dem entscheidenden Versuch endet zuerst die Keeperlandung.
2. Uwe jubelt mit dem Nutzer oder reagiert auf die Niederlage. Beim Sieg: FC-Wappen als vorlaeufiges Siegesmotiv, Siegessound, Konfettikanonen von beiden Bildschirmraendern und anschliessender fortlaufender Regen aus allen 15 gelieferten Sprites. Niederlagen bleiben ohne Siegeskonfetti.
3. Erst nach Uwes Dialog erscheint die vorhandene Storykarte als Popup ueber dem weiter sichtbaren, abgedunkelten Finale. Download, Teilen und Rueckkehr rechts. Exportieren schliesst das Popup nicht; Konfetti und Publikum laufen bis zur Rueckkehr weiter.
4. Nach Rueckkehr endet der Regen und Uwe bedankt sich. Nach einem Sieg nennt er Freispiel und freie Erkundung. Nach einer ersten Niederlage verweist er auf Training und den bezahlten Wiederantritt; keine versehentliche kostenlose Freischaltung.

Die drei Abschlussphasen ceremony/card/thanks werden pro Finalversuch gespeichert und nach Neuladen fortgesetzt. Ergebniswerte und bezahlter Antritt werden dabei erhalten. Historisches Oeffnen der letzten Karte startet weder einen neuen Versuch noch einen zweiten Pflichtdialog. Verborgene Tabs pausieren Partikel und Loops; Geraeuschregler und reduzierte Bewegung werden respektiert. Maximal 210 Konfettiteile gleichzeitig.

## Noch benoetigte Originalgrafik

Nur der Pokal selbst fehlt derzeit: assets/minigames/penalty/trophy.png, 96 x 128 px, transparent. Goldener Pokal von vorn oder leicht schraeg, optional rot/schwarze Baender, ohne Text oder variablen Spielstand. Rund 6-8 Pixel freien Rand einplanen. Bis zur Lieferung wird bewusst das vorhandene FC-Wappen gezeigt. Weitere Crowd-, Banden-, Partikel- oder Audiodateien werden fuer diesen Schritt nicht benoetigt.

Danach echte Handyabnahme von Ton, Animationen und Bedienung; anschliessend Startbildschirm/Charakterwahl aus LAUNCH-CHECKLIST.md.
