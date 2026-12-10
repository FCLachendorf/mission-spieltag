# Texturabgleich nach Bedarf

Quelle: C:\Users\strik\Desktop\1x\Advent 2026 FC Lachendorf\4. Advent - Minispiel Browser\assets

Abgleich im Projektordner mit `node check-assets.cjs`. Ausgabe nennt die Anzahl geprüfter Bilder, veränderte vorhandene Dateien und neue Bilder. Der Check liest nur und kopiert nichts automatisch.

Kein vollständiger Bildabgleich vor jedem Upload. Der Nutzer nennt die für die aktuelle Aufgabe neu erstellten oder geänderten Dateien. Nur diese gezielt prüfen und übernehmen. Er kündigt an, wenn weitere Änderungen außerhalb des aktuellen Bereichs berücksichtigt werden sollen; erst dann einen entsprechend erweiterten Abgleich ausführen.

Bei einem angeforderten Abgleich PNG-, JPG-, JPEG-, WebP- und SVG-Dateien über ihre relativen Pfade vergleichen. Dateiinhalt per SHA-256 prüfen, nicht nur Datum oder Größe. Neue Inhalte dem passenden Spielbereich zuordnen, keine ungeprüften Spielfunktionen daraus erfinden.

Anschließend betroffene Ansichten erneut im Browser prüfen, einschließlich Transparenz, Zuschnitt und Bedienelementen. Cache-Version mit der Veröffentlichung erhöhen. Im Status festhalten, wie viele Dateien geprüft und welche Änderungen übernommen wurden. Keine Quelldateien auf dem Desktop verändern.
