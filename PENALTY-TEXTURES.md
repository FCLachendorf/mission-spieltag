# Texturen für die Spielerauswahl

Das Menü funktioniert mit den vorhandenen Figuren und gezeichneten Kreisen/Nummern. Eigene Texturen sind eine gestalterische Ergänzung.

| Priorität | Datei / Vorschlag | Maße | Inhalt |
| --- | --- | --- | --- |
| Optional | `assets/characters/penalty/fc/<name>/portrait.png` | 64×64 PNG, transparent | Nur Kopf und etwas Hals, frontal, mittig. Gesicht vollständig innerhalb der mittleren 48×48 Pixel halten, außen Luft für runden Zuschnitt. Keine Kreisumrandung, Zahl oder Schrift einzeichnen. |
| Optional | `assets/minigames/penalty/setup_background.png` | 640×360 PNG | Ruhiger Hintergrund einer winterlichen Auswechselbank oder Kabine, rote/schwarze FC-Akzente. Mitte ruhig/dunkel halten, damit die Spielerliste lesbar bleibt. Keine Namen, Werte oder Buttons einzeichnen. |
| Später | `assets/minigames/penalty/player_row.png` | 384×64 PNG | Eine leere, schlichte Zeile im gewünschten Pixelstil. Rand mit 6 Pixeln Abstand, Mitte ohne Symbole oder Text. Erst nach Abnahme des grundsätzlichen Menüs nötig. |

Zunächst helfen die noch fehlenden Figuren bzw. Köpfe von Mauritz, Niklas, Patto, Samuel, Sören, Tobi und Yannick mehr als zusätzliche Buttontexturen. Vorhandene Frontansichten reichen vorläufig für alle anderen Kreisporträts. Eigene Porträts und Hintergründe sind noch nicht angeschlossen; nach Lieferung gezielt prüfen und einbinden.

Die Kreisform, transparente rote Auswahlfläche und Zahlen 1–20 entstehen im Code. Auch Weiter (grau/rot), Zurück, Namen und Bewertungen bleiben dynamisch. Keine zwanzig einzelnen Nummernvarianten zeichnen.
