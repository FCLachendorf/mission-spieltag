# Figuren – Test mit Julio ab 0.89

Aktuelle Originale: assets/characters/penalty/fc/julio_front_s.png, julio_front_w.png, entsprechend back, left und right. Acht einzelne Bilder, keine Animationsstreifen. Die Dateinamen und der Desktop-Quellordner bleiben vorerst erhalten.

WORLD_CHARACTER in game.js enthält Ordner, Namen, Dateimaße, Fußpunkt, sichtbare Körperhöhe und gewünschte Spielhöhe. Damit lassen sich auch Figuren mit mehr transparentem Platz und anderen Dateihöhen proportional einpassen. Julio ist 64×128 mit sichtbaren Zeilen 7 bis 119; Fußpunkt 120. Seine sichtbare Körperhöhe bleibt mit 40,425 Weltpixeln gleich der bisherigen Figur. Innen wird der bisherige Größenfaktor verwendet. Im Trainingslauf gilt dieselbe Normalisierung auf die bisherige Laufhöhe.

Für weitere Personen empfiehlt sich ein Ordner pro Figur:

| Beispielordner | Einheitliche Dateien |
| --- | --- |
| assets/characters/players/julio/ | front_s.png, front_w.png, back_s.png, back_w.png, left_s.png, left_w.png, right_s.png, right_w.png |

Stand und Gehpose einer Richtung sollten dieselbe Leinwand, Körperhöhe und Fußhöhe haben. Transparenter Hintergrund, keine eingebauten Werkzeuge. Schaufel und andere gehaltene Gegenstände werden separat gezeichnet. Zusätzliche Torwartposen können später in einem eigenen Unterordner keeper liegen.

Die spätere Figurenauswahl und zusätzliche NPCs sind nicht Teil dieses Tests. Vor einer Übernahme weiterer Figuren zuerst Julio in Welt, Innenraum, Training und mit gehaltenen Gegenständen abnehmen.
