# Texturen für die Spielerauswahl

## Aktuell 0.101: Abschluss-Hintergründe

Alle Figuren sind jetzt vollständig. Kreisporträts und Taktiktafel funktionieren ohne weitere Texturen. Für die spätere Abschlussgestaltung zwei PNGs in **1080×1920** liefern: `assets/minigames/finale/credits_win.png` in Rot/Gold und `assets/minigames/finale/credits_loss.png` in Blau. Noch nicht automatisch geladen, erst nach Lieferung gezielt integrieren.

Keine Zahlen, Namen, Ergebnisse oder Statistiken in die Hintergrunddateien zeichnen. Der aktuelle variable Aufbau verwendet: Titel oben etwa y=100–240; Wappenbereich y=295–645; Ergebnisüberschrift/Endstand y=700–950; Datenfeld x=85–995, y=980–1540; Abschlusszeilen y=1600–1830. Dort ruhige Flächen lassen. Ein gestalteter Rahmen und Deko an den Rändern sind möglich. Die aktuelle Codegestaltung ist vorläufig, der Aufbau lässt sich mit dem späteren Entwurf abstimmen.

Die folgenden älteren Porträt-/Menüvorschläge bleiben optional; fehlende Spielergesichter gibt es jetzt nicht mehr.

Das Menü funktioniert mit den vorhandenen Figuren und gezeichneten Kreisen/Nummern. Eigene Texturen sind eine gestalterische Ergänzung.

| Priorität | Datei / Vorschlag | Maße | Inhalt |
| --- | --- | --- | --- |
| Optional | `assets/characters/penalty/fc/<name>/portrait.png` | 64×64 PNG, transparent | Nur Kopf und etwas Hals, frontal, mittig. Gesicht vollständig innerhalb der mittleren 48×48 Pixel halten, außen Luft für runden Zuschnitt. Keine Kreisumrandung, Zahl oder Schrift einzeichnen. |
| Optional | `assets/minigames/penalty/setup_background.png` | 640×360 PNG | Ruhiger Hintergrund einer winterlichen Auswechselbank oder Kabine, rote/schwarze FC-Akzente. Mitte ruhig/dunkel halten, damit die Spielerliste lesbar bleibt. Keine Namen, Werte oder Buttons einzeichnen. |
| Später | `assets/minigames/penalty/player_row.png` | 384×64 PNG | Eine leere, schlichte Zeile im gewünschten Pixelstil. Rand mit 6 Pixeln Abstand, Mitte ohne Symbole oder Text. Erst nach Abnahme des grundsätzlichen Menüs nötig. |

Die vorhandenen Frontansichten liefern jetzt alle 20 Kreisporträts. Eigene separate Porträts und Hintergründe sind noch nicht angeschlossen; nach Lieferung gezielt prüfen und einbinden.

Die Kreisform, transparente rote Auswahlfläche und Zahlen 1–20 entstehen im Code. Auch Weiter (grau/rot), Zurück, Namen und Bewertungen bleiben dynamisch. Keine zwanzig einzelnen Nummernvarianten zeichnen.
