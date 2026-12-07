# Eingebaute Texturen – Version 0.55

Für die aktuellen Korrekturen sind keine neuen Zeichnungen nötig. Beide Fonts enthalten Ä, Ö, Ü, ä, ö, ü und ß. Sichtbare Spieltexte und die Namen gespeicherter Fundstücke verwenden die richtigen Umlaute.

| Datei unter assets/ | Originalgröße | Darstellung |
| --- | --- | --- |
| gui/uwe_bubble.png | 96 × 64 | Flexibles Textfeld mit unvergrößertem 8-Pixel-Rahmen und dunkler Schrift |
| gui/uwe_bubble_tail.png | 16 × 16 | Originalgröße, an der unteren Rahmenlinie links angeschlossen |
| gui/direction_arrow.png | 16 × 16 | Dreht sich zum nächsten Fundstück im aktuellen Gebiet |
| gui/coin.png | 32 × 32 | Geldanzeige oben mittig |
| props/corner_flag.png | 48 × 128 | Ein Drittel der Originalgröße; alle vier Fahnen zeigen nach rechts |

## Prüfen

- Uwe-Button: kleine Sprechblase mit Zipfel auf der unteren Linie. Die Spielwelt bleibt dahinter sichtbar.
- Oben mittig: Taler-Icon neben dem Geldbetrag.
- Beim Sammeln: Pfeil beim Spieler. Er verschwindet nahe am Fundstück, in Innenräumen und bei geöffneten Dialogen.
- Spieltagsfeld: kleinere Eckfahnen und Flutlichter außerhalb der vier Spielfeldecken.
- Menü → GUI ansehen: Texturen im direkten Vergleich.
- Materialsortieren: drei gleiche Gegenstände in einem Fach ergeben eine kurze Fach-Bestätigung. Sie verschwindet ohne nächsten Zug. Bei reduzierten Animationen erscheint der Haken kurz statisch.

Die zwölf Schneerand-Dateien aus dem Desktop-Quellordner sind aktualisiert. Die sechs zusätzlich gefundenen gelben Kistenvarianten mit gefüllten Getränkeflaschen sind ebenfalls im Repository verfügbar; das Pfandspiel verwendet weiterhin Kisten mit leeren Pfandflaschen.

Fundorte berücksichtigen jetzt die vollständige Ausdehnung von Baumkronen, Gebäuden, Schneehaufen und anderen großen Requisiten. Verdeckte, noch nicht eingesammelte Fundstücke alter Spielstände werden innerhalb desselben Gebiets versetzt. Bereits eingesammelte Gegenstände und Guthaben bleiben erhalten.

Training und Materialtransport werden weiterhin erst nach allen Fundstücken aus den drei Außenbereichen freigeschaltet.
