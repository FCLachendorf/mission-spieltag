# Boden, Schilder und Zielmarkierung – Stand 0.77

Die gelieferten Weltgrafiken sind eingebaut. Gerade weiche Schneekante zuerst an den oberen geraden Übergängen im Trainingsareal erproben. Ecken und andere Richtungen verwenden bis zur Abnahme den bisherigen Satz; der Boden ist noch nicht vollständig umgestellt.

## Gelieferte Grafiken

| Datei unter assets | Tatsächliche Größe | Verwendung |
| --- | --- | --- |
| tiles/snow_soft_top.png | 32×32 | Flacher Schnee oben, nach unten unregelmäßig transparent. Erste Vergleichskante am Trainingsfeld. |
| props/sign_board.png | 111×101 | Gemeinsames Holzschild mit Standfüßen. Wörter setzt der Code in die freie Holzfläche. |
| gui/objective_ring.png | 212×88 | Proportional auf 80 Weltpixel Breite verkleinert, Mitte transparent. |
| gui/objective_marker.png | 24×16 | Schwebende Raute über dem Zielring. |
| particles/halo_1.png bis halo_3.png | je 1×16 | Warme vertikale Lichtstreifen für den aufsteigenden Ringmantel. |
| particles/sparkle_1.png | 3×3 | Kleiner umlaufender und aufsteigender Partikel. |
| particles/sparkle_2.png | 3×5 | Zweite Partikelvariante. |
| particles/sparkle_3.png | 5×5 | Dritte Partikelvariante. |

environment/bush_snow_01.png und bush_snow_03.png aktualisiert. Beschriftung der Schilder nicht einzeichnen. Bodenschatten und Lichtbewegung entstehen im Code, ohne laufende Weichzeichner. Für die Weltvignette ist keine weitere Bilddatei erforderlich.

## Noch zwei Schnee-Grundformen

Erst nach Beurteilung der eingebauten geraden Kante im gleichen Stil ergänzen:

| Datei unter assets/tiles | Größe | Zeichnung |
| --- | --- | --- |
| snow_soft_outer_tl.png | 32×32 | Schnee deckt oberen und linken Rand; freie Bodenfläche unten rechts. Flache Außenecke, deren Übergänge zur geraden Kante passen. |
| snow_soft_inner_tl.png | 32×32 | Kleine Schneeecke oben links, übrige Fläche transparent. Sie schließt einen nach innen laufenden Bodenwinkel. |

Palette und Körnung von snow.png und gelieferter snow_soft_top.png übernehmen. Unregelmäßige 1–3-Pixel-Ausläufer und transparente Lücken statt hohem Wall. Keine durchgehende dunkle blaue Kontur und keine verschwommenen Schatten. Weitere Richtungen lassen sich beim Vorberechnen drehen; nicht einzeln zeichnen.

Optional später: snow_scatter_01.png und snow_scatter_02.png, je 64×64 transparent. Flache Schneeflecken mit viel freier Fläche, keine weiteren hohen Schneehaufen.

Trainingsspiel und Anleitung abgeschlossen. Neue PC-Grafiken für die spätere PC-Arbeit vorgemerkt.
