# Texturabgleich vor jedem Upload

Quelle: C:\Users\strik\Desktop\1x\Advent 2026 FC Lachendorf\4. Advent - Minispiel Browser\assets

Abgleich im Projektordner mit `node check-assets.cjs`. Ausgabe nennt die Anzahl geprüfter Bilder, veränderte vorhandene Dateien und neue Bilder. Der Check liest nur und kopiert nichts automatisch.

Vor jedem Veröffentlichen alle PNG-, JPG-, JPEG-, WebP- und SVG-Dateien rekursiv über ihren relativen Pfad mit den Projektassets vergleichen. Dateiinhalt per SHA-256 vergleichen, nicht nur Änderungsdatum oder Dateigröße. Veränderte bestehende Texturen übernehmen; neue Dateien prüfen und den passenden vorhandenen Funktionen zuordnen. Neue Inhalte nicht ungeprüft als neue Spielfunktion einbauen.

Anschließend betroffene Ansichten erneut im Browser prüfen, einschließlich Transparenz, Zuschnitt und Bedienelementen. Cache-Version mit der Veröffentlichung erhöhen. Im Status festhalten, wie viele Dateien geprüft und welche Änderungen übernommen wurden. Keine Quelldateien auf dem Desktop verändern.
