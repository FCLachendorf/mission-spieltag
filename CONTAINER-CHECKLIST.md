# Container: Kontrollliste ab Version 0.59

## Bereits bestätigt

- Joystick, Uwes Sprechblase und Schneeschaufeln auf Mobilgerät und PC.
- Größen der Raumobjekte, Laufwege, Kollisionen und das Kistenlager.
- Materialspiel funktioniert sauber; Grundidee und Bedienung sind angenommen.
- Pfandspiel ist mit je sechs Flaschen innerhalb von 60 Sekunden machbar (Nutzertest: Desktop etwa acht, mobil etwa 18 Sekunden übrig).
- Album-Unterlage und Blättern sowie Dekokarton-Transport funktionieren.
- Transparente Vorschau der Dekokartons bleibt als Ablagehilfe. Keine zusätzliche Ablagematten-Textur nötig.

## Jetzt der Reihe nach prüfen

| Schritt | Wo? | Kontrollpunkt |
| --- | --- | --- |
| 1. Pfand abschließen | Menü → Container-Test starten → Pfandspiel | Neue 90 Sekunden: mit kurzen Spam-Phasen machbar, ohne Beschleunigen nicht vollständig. Beide Kisten behalten sechs Flaschen. Einmal gewinnen und einmal Zeit ablaufen lassen; Ergebnisfenster und Wiederholen prüfen. |
| 2. Gemeinsame Bedienung | Material- und Pfandspiel, besonders iPhone quer | Verlassen und Hinweis stehen identisch unten links und bleiben außerhalb der Displayrundung. Pfand-Hinweis markiert ein passendes Paar, eine Level-4-Abgabe oder den Beschleuniger. Material unter fünf/drei Zügen ansehen. |
| 3. Treffpunkt und Album | Hintere rechte Bankecke, Tisch, Fundstück | Schlüssel auf dunklem Kissen halten: NESEL TOR RUN. Keine Überschneidung mit dem späteren PC-Platz. Album-Pfeile, Rückseite, Schließen und BH-Text prüfen. |
| 4. Zusammenhängender Ablauf | Beide Räume, beide Türen, Deko draußen | Kartons oben vom Stapel nehmen, durchtragen und abstellen; Vorschau nur mit getragenem Karton. Nach Neuladen bleiben Fortschritt, Geld und Platzierungen erhalten. Erfolgreiche Material-/Pfandspiele während der Story gesperrt. |
| 5. Computer | Erst nach Abnahme der Punkte 1–4 | Computer-Easter-Egg separat planen und umsetzen. Wirtschaft und Anschluss an die Story gemeinsam festlegen. |
| 6. Tutorials und Abschluss | Alle fertigen Container-Spiele | Kurze überspringbare Einführungen erst nach der Spielabnahme erstellen. Danach ein gesamter Mobil-Durchgang. |

## Testzugang und Fortschritt

Menü → Container-Test starten sichert den eigenen Fortschritt einmal separat und bereitet den restaurierten Container mit offenen Spielen vor. Erneuter Teststart behält diese ursprüngliche Sicherung. Menü → Eigenen Spielstand wiederherstellen lädt sie zurück. Im Test und nach dem Pokalfinale lassen sich Fenster, Schnee, Material und Pfand wiederholen; Belohnungen bleiben einmalig. Den Entwicklungs-Testzugang vor dem öffentlichen Adventsstart entfernen.

## Aktuelle Pfand-Balance

90 aktive Sekunden; automatische Ladung 1.900 ms; 75 % Chance auf Level 2, ansonsten Level 1. Ein Klick gibt 25 % Ladung. Mehrere Finger werden unabhängig angenommen. Je Sorte wird nur der benötigte Flaschenwert erzeugt.

Ohne manuelle Beschleunigung passen höchstens 47 Erzeugungen in die Runde: Selbst ausschließlich Level 2 ergäbe nur 94 statt der benötigten 96 Level-1-Werte. Beschleunigen ist damit tatsächlich nötig. 500 Modelle mit einer Kombination/Abgabe je 650 ms und vier einzeln gezählten 120-ms-Klicks etwa alle vier Sekunden: 71–86 Sekunden, Median etwa 78 Sekunden. Das ist eine technische Balanceprüfung, keine Zusage für menschliches Spieltempo.

Uhr und Generator pausieren bei geschlossenem Spiel oder verstecktem Tab. Laufende 0.58-Spielstände erhalten die zusätzlichen 30 Sekunden, ohne ihren Fortschritt zu verlieren; bereits verlorene Runden bleiben verloren. Die Restzeit neuer Runden bleibt beim Neuladen erhalten.

## Animationen am PC

Schneefall und Wackeln respektieren prefers-reduced-motion. Das Menü zeigt an, ob das Gerät reduzierte Bewegung meldet. Bei reduzierter Bewegung bleiben Farbe, größere Ziffern und !!! als Warnungen erhalten; Schnee und Wackeln entfallen. Kein globaler Effekt wird gegen die Geräteeinstellung erzwungen.

Andere Kartenbereiche werden während dieses Container-Durchgangs nicht umgestaltet. Der Container gilt erst nach Abnahme, Computer-Schritt und Tutorials als abgeschlossen.
