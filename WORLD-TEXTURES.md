# Boden, Schilder und Zielmarkierung – Zeichenauftrag ab 0.76

Zuerst die Bodenübergänge bearbeiten. Rasen, Schnee, Wege und Pflaster sind bereits vorhanden. Die auffällige hohe weiße Kante entsteht vor allem durch die bisherigen Schneerand-Grafiken; mehr Bäume allein beseitigen sie nicht. Die Außenform des Rasens ist zusätzlich eine Frage des Kartenaufbaus.

## 1. Drei flache Schnee-Grundformen

Diese drei neuen PNGs genügen für einen ersten vollständigen Satz. Weitere Richtungen können beim einmaligen Vorberechnen der Geländeoberfläche gedreht werden. Die neuen Namen vermeiden, dass der vorhandene Satz vor der Abnahme verloren geht.

| Datei unter assets/tiles | Größe | Zeichnung |
| --- | --- | --- |
| snow_soft_top.png | 32 × 32 | Schnee reicht deckend bis an den oberen Bildrand. Richtung unten läuft er als flacher, unregelmäßiger Saum in Transparenz aus. Untere Hälfte überwiegend transparent. |
| snow_soft_outer_tl.png | 32 × 32 | Schnee an oberem und linkem Rand; die freie Bodenfläche liegt unten rechts. Eine flache, leicht gerundete Außenecke. |
| snow_soft_inner_tl.png | 32 × 32 | Kleine Schneeecke oben links, übrige Fläche transparent. Sie schließt einen nach innen laufenden Bodenwinkel. |

Palette und Körnung von snow.png übernehmen. Der Schnee soll wie aufliegende Reste wirken: unregelmäßige 1–3-Pixel-Ausläufer und einzelne transparente Lücken statt eines hohen Walls. Keine dunkle durchgehende blaue Kontur, keine weichen verschwommenen Schatten. An den seitlichen Anschlüssen auf gleiche Schneehöhe achten, damit sich die Stücke aneinanderreihen lassen. Die transparente Innenseite zeigt später wahlweise Rasen, Erde oder Pflaster.

Am besten zuerst nur snow_soft_top.png liefern. Damit können Stärke, Höhe und Anschluss an die vorhandene Schneekachel geprüft werden; danach die beiden Ecken im gleichen Stil zeichnen.

Optional später: snow_scatter_01.png und snow_scatter_02.png, je 64 × 64 transparent. Flache Schneeflecken, dazwischen viel freie Fläche, unregelmäßiger Rand. Sie lockern größere Bodenränder auf, ohne einen weiteren hohen Schneehaufen darzustellen.

## 2. Gemeinsames Schild

Datei assets/props/sign_board.png, 96 × 64, transparente PNG. Schlichtes verwittertes Vereinsschild aus Holz, gegebenenfalls mit rotem Rahmen, etwas Schnee oben und einem oder zwei Pfosten. Frontal wie die übrigen Weltobjekte.

Die Beschriftungsfläche x8/y8, Breite 80, Höhe 24 möglichst ruhig und frei lassen. Keine Wörter einzeichnen: MATERIAL, AUSBAU, DEKORIEREN und RASENHEIZUNG setzt der Code passend hinein. Pfosten und Standfläche dürfen bis y64 reichen. Kein großer Boden- oder Weichzeichnerschatten in der Datei.

Bis diese Grafik vorhanden ist, sind die bisherigen grünen Code-Schilder entfernt. Dieselben Stellen verwenden die vorhandene handgezeichnete Pfeilgrafik als einheitliche Markierung.

## 3. Begehbare Zielzone

| Datei unter assets/gui | Größe | Zeichnung |
| --- | --- | --- |
| objective_ring.png | 64 × 32 | Flaches Oval in Bodenperspektive, Mitte vollständig transparent. Unterbrochener Kreide-/Markierungsrand in Creme oder warmem Gelb, etwa 2 Pixel stark. Kein Text und kein futuristischer Sockel. |
| objective_marker.png (optional) | 24 × 32 | Kleine nach unten zeigende Raute oder Pfeilspitze, passend in Creme/Gold mit dezenter roter oder dunkler Kante. Hintergrund transparent. |

Ring und schwebendes Zeichen getrennt halten: Der Ring bleibt am Boden, nur das Zeichen kann leicht auf und ab gehen. Ein Standbild pro Datei reicht. Bis dahin funktionieren bereits ein einfacher gepunkteter Bodenring und der vorhandene gelbe Richtungspfeil; die neue Grafik ersetzt später die Ringzeichnung.

Priorität: Schnee-Grundformen → Schild → Zielring. Das zusätzliche schwebende Zeichen und Schneeflecken sind freiwillige Ergänzungen.
