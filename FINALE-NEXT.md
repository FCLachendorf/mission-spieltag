# Nächster Umbau: Elfmeterschießen

Diese Datei beschreibt die nächste Baustufe. 0.107 schließt die Aufstellung ab; die folgenden Änderungen an der eigentlichen Partie sind noch nicht eingebaut.

## Reihenfolge der Umsetzung

1. Szene mit den vorhandenen Originalgrafiken aufbauen: leicht erhöhter Blick hinter den Schützen, nach hinten schmaler werdendes Spielfeld, Torlinie und Torfüße an demselben Bodenanker. Toröffnung, Ballzielpunkte und Keeperfüße nutzen dieselbe Geometrie. Die aktuelle Darstellung verwendet Torbild y60 bis etwa y289, Toröffnungs-Unterkante y265 und Bodenlinie y278; diese voneinander unabhängigen Werte verursachen sichtbare Unstimmigkeiten.
2. Tiefenwirkung: Schütze steht näher an der Kamera, entsprechend größer. Beim Anlaufen zum Ball wird er kleiner. Bodenschatten bleibt an den Füßen. Ball am Elfmeterpunkt zuerst zeichnen, dann den nahen Schützen darüber; mit zunehmender Entfernung korrekte Tiefenreihenfolge statt dauerhaftem Vordergrundball. Beide Teams nutzen denselben Maßstab.
3. Fanganimation mit den vorhandenen sechs Keeperposen neu abstimmen: kurze Bereitschaft/Abdruckphase, seitliche Bewegung, gestreckte Fangpose, Landung/Halten. Pro Pose sauberer Fuß- und Handkontaktanker. Der bisherige sofortige Austausch der Standpose plus lineares Verschieben bis zum Ziel wirkt schwebend; nicht durch weitere zufällige Skalierung kaschieren.
4. Zwei klar getrennte Raster: eigene Schüsse 3×3, eigener Keeper 3 Spalten × 2 Höhen. Der gegnerische Keeper deckt genau eines der neun Felder ab; die reine Änderung der Feldzahl darf nicht versehentlich seine Abdeckung vergrößern. Für den eigenen Keeper vor dem gegnerischen Schuss eine Ecke auswählen und anschließend mit „Bereit“ bestätigen; Auswahl bis dahin änderbar. Kein kurzer, unklarer Reaktionstest. Ein kurzes, lesbares Anlauf-Indiz kann die Vorabwahl unterstützen; ohne Hinweis bleibt sie eine bewusste Ecke-Vorhersage. Nicht heimlich nach der Wahl die gegnerische Schussrichtung anpassen.
5. Erst danach Balance und vollständige Ergebnis-/Wiederantrittsprüfung. Bestehende Spielstände, Endstände und bezahlte Antritte erhalten; gespeicherte alte 15-Feld-Partien beim Fortsetzen kontrolliert umstellen.

## Was dafür bereits vorliegt

- Tor `props/goal_large_front.png` (224×128), Ball, Rasen und Winterumgebung.
- Alle 20 Feldspieler mit 64×128-Stand-/Gehansichten, dazu TuS-Figur.
- Pierre und Markus mit Stand-, Seitensprung-, Hoch- und Tiefpose in den vorhandenen nativen Abmessungen; Gegner mit eigenen Abmessungen. Nicht auf ein gemeinsames starres Bildrechteck pressen.
- Schuss-, Netz- und Pfostengeräusche. Keine neuen Duplikate nötig.

Für die erste korrigierte Szene ist keine zusätzliche Zeichnung erforderlich. Erst nach der visuellen Abnahme fehlende Zwischenphasen zeichnen. Falls der Fußkontakt mit den Gehbildern zu uneindeutig bleibt: zunächst zwei Schussphasen von hinten für genau einen Testspieler auf derselben 64×128-Leinwand und mit gleicher Fußposition entwerfen; anschließend auf die übrigen Personen übertragen. Nicht vorsorglich 20 komplette Animationssätze anfertigen.

## Sinnvolle Sounds als nächster Beitrag

| Datei unter assets/sounds/ | Länge | Inhalt |
| --- | --- | --- |
| `crowd_loop.ogg` | 20–30 s, sauberer Loop | Ruhiges Zuschauergemurmel hinter dem Tor; ohne Musik und ohne dauernden Jubel. |
| `crowd_cheer.ogg` | 1–3 s | Kurzer deutlicher Jubel für FC-Tor beziehungsweise gehaltenen Elfmeter. |
| `crowd_groan.ogg` | 1–2 s | Enttäuschtes „Oh/Ah“ für vergebenen Schuss oder Gegentor. |
| `keeper_save.ogg` | 0,2–0,5 s | Kurzer Ball-/Handschuhkontakt. Optional gegenüber dem Publikumspaket. |

Gelächter nur als seltenes, optionales Spaßereignis, nicht bei jedem Fehlschuss. Sonst wirkt der Rückschlag unnötig strafend und das dauernde Lachen nutzt sich schnell ab. Jubel und Raunen haben Priorität. OGG passt zum bestehenden Spiel; vorhandene WAV-Dateien können beim Import konvertiert werden.
