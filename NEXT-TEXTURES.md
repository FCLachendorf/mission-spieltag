# Eingebaute neue Texturen – Version 0.54

Alle fuenf gelieferten PNGs sind eingebaut und werden unveraendert verwendet.

| Datei unter assets/ | Gelieferte Groesse | Verwendung |
| --- | --- | --- |
| gui/uwe_bubble.png | 96 x 64 | Uwes Textfeld, 8-Pixel-Rahmen, dunkle Schrift |
| gui/uwe_bubble_tail.png | 16 x 16 | Linker Anschluss zu Uwe, zweifach dargestellt |
| gui/direction_arrow.png | 16 x 16 | Original zeigt nach oben; dreht sich zum naechsten Fundstueck im aktuellen Bereich |
| gui/coin.png | 32 x 32 | Geldanzeige oben mittig |
| props/corner_flag.png | 48 x 128 | Vier Spielfeldecken am Spieltagsfeld, halbe Groesse, Stangenfuss als Anker |

## Pruefen

- Uwe-Button: komplette Sprechblase, Zipfel und dunkler Text; Spielwelt bleibt sichtbar.
- Oben mittig: Taler-Icon neben dem Geldbetrag.
- Vor dem Einsammeln aller Items: Pfeil beim Spieler. Er verschwindet in unmittelbarer Naehe eines Fundstuecks, in Innenraeumen und bei offenen Dialogen.
- Spieltagsfeld: vier Eckfahnen auf den Linien-Ecken, unabhaengig vom Ausbau.
- Menue > GUI ansehen: neue Texturen im direkten Vergleich.

Training und Materialtransport werden erst nach dem Einsammeln aller Fundstuecke aus Containerhof, Trainingsfeld und Spieltagsfeld freigeschaltet. Bestehende Trainingsaufbauten bleiben gespeichert, sind bei unvollstaendiger Sammlung bis dahin gesperrt.
