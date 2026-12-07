# Container fertigstellen

Stand: Version 0.58. Die gemeinsame Grundlage bleibt der Container; Tutorials kommen erst nach der Abnahme der fertigen Spiele.

| Bereich | Stand | Noch zu prüfen |
| --- | --- | --- |
| Joystick, Uwe, Schneeschaufeln | Vom Nutzer auf Mobilgerät und PC bestätigt. | Optionales grünes Häkchen für fertige Schneebahnen. |
| Räume, Größen, Kollisionen, Laufwege, Kistenlager | Vom Nutzer bestätigt. | Keine erneute Umgestaltung geplant. |
| Materialspiel | Begrenzte Züge, Warnung ab fünf/drei Zügen, zentrale Gewinn-/Verlustanzeige und Wiederholung nach Niederlage. | Warnung, Ergebnisfenster und sichere Abstände auf dem echten iPhone abnehmen. |
| Pfandspiel | Sechs Level-4-Flaschen je Kiste, schneller Generator mit zufälligen Level-2-Flaschen, 60 aktive Sekunden, zentrale Ergebnisse. | Menschliche Spielzeit und Schwierigkeit testen; eigener Raumhintergrund als nächste Textur. |
| Album | Neue Pfeile, sichere Ränder, scharfe Schatten, einheitliche Mannschaftstitel, Bund rechts auf der Rückseite, optionaler Rückseitentext. | Neue Darstellung auf dem iPhone abnehmen. |
| Dekoration und Fundstücke | Transport bestätigt; Ablagehinweise nur mit getragenem Karton. BH ohne Weltmarker/rote Box. Roter Schlüssel mit rückwärts geschriebener Notiz. | Eigene dezente Deko-Ablagetextur; Schlüsselposition und Notiz ansehen. |
| Abschluss | Einmalige Belohnungen, Story-Sperre nach Erfolg und Freispiel nach Pokalfinale geprüft. | Gesamtdurchgang, danach kurze überspringbare Tutorials. |

## Testen ohne erneutes Training

Menü → Container-Test starten bereitet einen restaurierten Container mit offenen Material-/Pfandaufgaben vor. Der bisherige Spielstand wird einmal separat gesichert. Erneutes Starten des Tests überschreibt diese Sicherung nicht. Menü → Ursprünglichen Spielstand laden stellt ihn wieder her.

Im Test und nach dem Pokalfinale bietet das Menü Wiederholungen von Fenster, Schnee, Material und Pfand. Im normalen Storyverlauf sind abgeschlossene Material-/Pfandspiele gesperrt; Belohnungen werden nicht doppelt vergeben. Den Entwicklungs-Testzugang vor der öffentlichen Adventsveröffentlichung entfernen.

## Pfand-Balance

Automatische Erzeugung alle 600 ms, 65 % Chance auf Level 2, ansonsten Level 1. Vier manuelle Berührungen beschleunigen eine Erzeugung; mehrere Finger werden unabhängig angenommen. Beide Kisten behalten sechs Flaschen. Eine einzelne Sorte erzeugt höchstens den tatsächlich benötigten Flaschenwert.

500 modellierte Runden ohne manuelles Beschleunigen, mit einer Verschmelzung oder Abgabe alle 650 ms, dauerten 37–47 Sekunden. Das prüft die technische Erreichbarkeit des 60-Sekunden-Ziels, ersetzt aber keine echte Mobil-Spielrunde. Bei geschlossenem Spiel oder verstecktem Browser pausieren Uhr und Generator. Aktive Runden werden mit Restzeit gespeichert.

## Grenzen

Die Wirtschaft und Aufgabenreihenfolge bleiben Grundlage. Das Computer-Easter-Egg folgt separat. Andere Kartenbereiche bleiben während dieses Container-Durchgangs unverändert. Der Container gilt erst nach dem gemeinsamen Mobil-Durchgang und den abschließenden Tutorials als fertig.
