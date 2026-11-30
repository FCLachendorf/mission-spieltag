# Grafikbedarf fuer die neue Spielmechanik

Nicht alles auf einmal zeichnen: zuerst Wagen und Torrueckseite, danach Torwart und Kiosk. Alle PNGs transparent, gleicher Stil und Blickwinkel wie die vorhandenen Assets. Vorhandene fertige Bilder bleiben nutzbar.

| Prioritaet | Pfad unter assets/ | Zeichenflaeche | Hinweis |
|---|---|---|---|
| 1 | props/line_marker_up.png, line_marker_down.png | jeweils 96x96 | Nach oben/unten schiebbarer Kreidewagen. Gemeinsamer Bodenkontakt der Kreideausgabe bei (48,84), damit die Spur nicht springt. |
| 1 | props/goal_large_back.png | 224x128 | Dasselbe grosse Tor von hinten, passend zum bestehenden goal_large.png. |
| 2 | characters/keeper/keeper_idle.png | 128x96 | Eigener Torwart, frontal, anderer Trikotsatz. Figur mittig, Fussanker (64,86). |
| 2 | characters/keeper/keeper_dive_left.png, keeper_dive_right.png | jeweils 128x96 | Links/rechts springen; gemeinsame Zeichenflaeche, kein automatisches Zuschneiden. |
| 2 | characters/keeper/keeper_save_high.png, keeper_save_low.png | jeweils 128x96 | Oben/unten parieren, passend zu den drei Zielhoehen. |
| 3 | minigames/kiosk/sausage_raw.png, sausage_cooked.png, sausage_burnt.png | jeweils 64x64 | Nur Wurst, ohne Teller und Pommes. |
| 3 | minigames/kiosk/fries_raw.png, fries_cooked.png, fries_burnt.png | jeweils 64x64 | Pommes einzeln bzw. als Portion; gleiche Position in allen drei Bildern. |
| 3 | minigames/kiosk/beer_warm.png, beer_cold.png | jeweils 32x64 | Gleiche Flasche; kalt durch dezente Kondensation statt grossen Effekten. |
| 3 | minigames/kiosk/grill.png, fryer.png | jeweils 128x96 | Leere Stationen, Lebensmittel werden separat aufgelegt. |
| 3 | minigames/kiosk/fridge.png | 96x128 | Getraenkekuehlung; Flaschen nicht fest mit einzeichnen. |
| 4 | buildings/stand.png | ca. 384x192 | Echte Zuschauertribuene, frontal und leicht von oben. Die vorhandene bench.png ist die Auswechselbank. |
| 4 | minigames/final/crowd.png | ca. 384x128 | Dichte Fans in Rot/Schwarz hinter dem Tor, transparent, keine Torpfosten einzeichnen. |

Noch nicht vorhandene Dateien werden nicht als Pflichtgrafiken geladen. Diese Liste beschreibt die naechste Integration; 0.29 nutzt vorhandene eigene Bilder als vorlaeufige Stations-, Fan- und Torwartdarstellung. Eine zweite Toransicht wird nicht durch falsches Spiegeln ersetzt.
