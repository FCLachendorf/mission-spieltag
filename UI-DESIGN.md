# Nächstes festes Arbeitspaket: GUI und Containerdetails

Nach dem Test von 0.20 folgt das GUI-Paket vor Verkaufsstand, Tribüne und weiteren Stadionfunktionen. Die Steuerungsarten stehen jetzt fest: Laufen, Halten, Dialog, Wischen, Dribbeln, Timing und Kraftverfolgung.

## Gemeinsamer Stil

- Minecraftia für Texte, RasterForge für Titel; Rot/Schwarz als Vereinsakzent, warme helle Flächen und dunkle Konturen.
- Eckige Pixelrahmen, einheitliche Abstände und Zustände: normal, gedrückt, fokussiert, gesperrt und fertig.
- Buttons mit mindestens 44 Pixeln Touchfläche; schmale Handys im Querformat (640×360 und 844×390) prüfen.
- Hauptaufgabe kompakt, Details bei Bedarf öffnen. Nebenaufgaben visuell getrennt, kein konkurrierendes Pflichtziel.
- Bereichsname, Taler, Minimap, gehaltenes Objekt und Menü erhalten feste Plätze.
- Interaktionen: deutliche Pixelmarkierung am Objekt, passende Aktionsbezeichnung und gut erkennbarer Haltefortschritt. Die bisherigen Bodenellipsen sind noch Prototypen.
- Reparatur, Training, Dialog und Sammelheft erhalten denselben Rahmen- und Buttonstil; spielbezogene Anzeigen bleiben auf das jeweilige Minispiel beschränkt.
- GUI zunächst in CSS/Canvas fertigstellen. Keine neuen Pflicht-Buttontexturen nötig.

## Containerdetails in diesem Paket abschließen

1. Sammelheft: eigene Welttextur und Cover; konsistente Blätteransicht, Seitennummern, Navigation, Laden/Fehlerzustände. Die Karten sind bereits echte Karten aus dem öffentlichen Vereins-Sammelheft-Repository.
2. BH: eigene Wandtextur statt gezeichneter Platzhalterform; richtiger Anker und Größe, mit passender kurzer Fundstück-Ansicht.
3. Prüfung: keine überlappenden Touchflächen, lesbare Umlaute, saubere Rückkehr ins Spiel, Pausen und gespeicherter Fortschritt.

## Dafür noch bereitstellen

| Datei | Vorschlag | Zweck |
|---|---|---|
| `assets/props/album_closed.png` | 32×32, transparent | Geschlossenes Sammelheft auf dem Tisch |
| `assets/album/cover.png` | Eigenes fertiges Cover, ursprüngliches Hochformat; gerne mindestens 512 Pixel breit | Große Heftansicht |
| `assets/props/bra_wall.png` | 64×64, transparent, inklusive Aufhängung | Insider an der Wand |

Erst nach diesem Paket geht es mit weiteren Stadionausbauten weiter. Die Heftkarten müssen nicht neu gezeichnet werden.
