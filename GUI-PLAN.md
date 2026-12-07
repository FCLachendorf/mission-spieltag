## Aktueller Schritt: GUI-Zeichenpaket

Die konkrete Dateiliste mit Groessen, Randbreiten und Zeichenreihenfolge steht in [GUI-TEXTURES.md](GUI-TEXTURES.md). Elf wiederverwendbare Bauteile, vorhandener Auswahlrahmen und vorhandene Schriften. Zuerst drei stilbestimmende Dateien erstellen; darauf die Pfandspiel-Referenz aufbauen und anschliessend alle Oberflaechen vereinheitlichen. In diesem Schritt wird die bestehende Spiellogik nicht geaendert.

# Gemeinsames GUI – naechster Arbeitsschritt

Nach Fertigstellung des Pfandspiels soll das gesamte GUI eine verbindliche gestalterische Basis erhalten. Diese Vorgabe ist fuer Hauptspiel und kuenftige Minispiele gedacht.

## Gemeinsame Grundlage
- Vorhandene Pixelart und Vereinsfarben: dunkles Gruen fuer gut lesbare Flaechen, warmes Creme fuer Text, Rot/Schwarz als FC-Akzente. Die genaue Palette wird zusammen am Entwurf festgelegt.
- RasterForge fuer Ueberschriften, Minecraftia fuer Fliesstext und kleine Beschriftungen; feste Schriftstufen, auch im Handy-Querformat gut lesbar.
- Einheitliche Fensterrahmen, Ecken, Schatten und Hintergrundabdeckungen.
- Eine Buttonfamilie mit Normal-, Hover-, Fokus-, Gedrueckt- und Deaktiviert-Zustand.
- Einheitliche Auswahlrahmen, Fortschrittsbalken, Zaehler und Belohnungsanzeige.
- Touchbedienung mit ausreichend grossen Trefferflaechen und nachvollziehbarem Feedback.

## Zuerst eine Referenzansicht abstimmen
Pfandspiel als konkrete Referenz: Titel/Zurueck, zwei Zielkisten mit Fortschritt, Raster, Generator, Hinweiszeile und Abschlussansicht. Daran werden Farben, Groessen, Abstaende und Interaktionszustaende festgelegt. Bereits gelieferte Spritegrafiken bleiben unveraendert.

## Danach auf alle Oberflaechen uebertragen
Haupt-HUD, Uwe-Dialoge, Einstellungen, Fensterreparatur, Regalsortieren, Pfandspiel, Kiosk, Training/Elfmeter und Sammelheftnavigation. Wiederkehrende Regeln als gemeinsame CSS-Variablen und Klassen statt voneinander abweichender Einzelwerte. Minispiel-Layout und Spiellogik bleiben pro Spiel eigenstaendig.

## Ergebnis
Ein sichtbarer GUI-Baukasten mit Beispielansicht und dokumentierten Regeln, den der Nutzer fuer neue Spiele und eigene Grafikentwuerfe verwenden kann. Neue GUI-Texturen werden erst nach diesem Referenzentwurf konkret angefragt.
