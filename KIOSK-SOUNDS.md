# Kiosk-Sounds – Vorgaben für die nächsten Originalaufnahmen

Zielordner: assets/sounds/ im Desktop-Texturordner. Die folgenden Namen sind vereinbarte Vorschläge; die Dateien sind noch nicht vorhanden oder eingebunden. Erst nach dem Upload gezielt abgleichen. Klick, allgemeiner Erfolg/Fehlschlag und vorhandene Flaschengeräusche können weiterverwendet werden.

| Dateiname | Gewünschter Inhalt | Aufnahmelänge |
| --- | --- | --- |
| kiosk_grill.ogg | Dezentes Brutzeln auf dem Grill, ohne Ende/Klingel | 2–4 Sekunden, nahtlos wiederholbar |
| kiosk_fryer.ogg | Leises Blubbern/Zischen der Fritteuse | 2–4 Sekunden, nahtlos wiederholbar |
| kiosk_ready.ogg | Kurzer freundlicher Hinweis: Essen fertig | 0,3–0,6 Sekunden |
| kiosk_burnt.ogg | Kurzer Warnhinweis: Essen verbrannt | 0,4–0,8 Sekunden |
| kiosk_plate.ogg | Leises Ablegen/Schieben eines Papptellers | 0,1–0,3 Sekunden |
| kiosk_customer_happy.ogg | Kurze zufriedene Reaktion, möglichst ohne Sprache | 0,4–0,8 Sekunden |
| kiosk_customer_leave.ogg | Kurze enttäuschte Reaktion, ohne aggressiven Alarm | 0,4–0,8 Sekunden |

Grill und Fritteuse brauchen keine 30-/27-Sekunden-Datei: wiederholbare kurze Schleifen werden passend zum tatsächlichen Gerätezustand gestartet und beendet. Mehrere Portionen dürfen später keine acht gleichzeitig laufenden Grillgeräusche erzeugen. Bei Pause, Hinweis, Ergebnis oder Verlassen müssen die Schleifen stoppen.

## Tatsächliche Spielzeiten

| Gerät | Bis fertig | Ab fertig bis verbrannt | Ab Einlegen bis verbrannt |
| --- | --- | --- | --- |
| Grill/Wurst | 6 Sekunden | weitere 24 Sekunden | 30 Sekunden |
| Fritteuse/Pommes | 7 Sekunden | weitere 20 Sekunden | 27 Sekunden |
| Kühlschrank/Bier | 4 Sekunden | verbrennt/verdirbt nicht | entfällt |

Die Zeiten gelten pro belegtem Platz und laufen im Hinweis oder bei einer Verlassen-Bestätigung nicht weiter. Fertiges Essen bleibt im Balken voll; Grün wechselt über Orange und Rot zu Dunkelrot. Acht Grillplätze und beide Pommeskörbe haben eigene Teilbalken. Die Zusatzanzeige nennt die früheste verbleibende Zeit bis zum Verbrennen, damit die Warnung nicht ausschließlich von Farbe abhängt.

## Bereits abgeschlossen

Tribüne: normales ui_click.ogg beim Fund, trash.ogg bei Ankunft in der Tonne, clean.ogg ausschließlich beim abschließenden Glanzwischen. Erfolgston nur einmal beim Ergebnisfenster.
