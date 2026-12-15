# Minispiel-Texturen - Stand 0.93

Alle Pflichtgrafiken für Stromkasten und Tribüne vorhanden. Drei neue Tonnen unter assets/minigames/grandstand: bin_paper.png, bin_cobweb.png und bin_dirt.png (je 48×60). Originalfarben und Inhalt unverändert. Anzeige groß links neben der Tribüne, mit getrenntem Suchsymbol daneben und Anzahl darunter.

Stromkasten: vorhandenes 320×180-background/frame, fünf 64×32-Start-/Endpaare und 2×8-Kabel. electric.ogg während des Haltens, shock.ogg bei falscher Verbindung. Stärkerer blauer Fehlerausbruch entsteht im Code; keine weitere Funken-/Blitztextur nötig.

Tribüne: je fünf paper_1/2-, cobweb_1/2- und dirt_1/2-Funde. Größere unsichtbare Treffflächen bleiben unabhängig von der sichtbaren Bildgröße bedienbar. 48 zusätzliche Requisiten, darunter 24 neutrale/hellere Becher, Teller, Flaschen und Torwarthandschuhe aus bereits vorhandenen Grafiken. Native Objektproportionen bleiben durch object-fit erhalten. Vier Fußbälle auf Laufwegen, keine Wagen oder Ballsäcke auf Sitzen.

Glanzabschluss nutzt stand_front.png hinter dem schrägen Glanzstreifen und die bestehenden sparkle_1/2/3-Pixelsterne. clean.ogg ausschließlich beim abschließenden Glanzwischen, ui_click beim Fund und trash.ogg bei Ankunft in der Tonne. Success bleibt ausschließlich beim Ergebnisfenster. Native minigames/grandstand/vignette.png über der Szene, unter Tonnen und Buttons; ignoriert Zeigereingaben.

Tribünenbedienung und Heizungsrunde vom Nutzer abgenommen. Keine weiteren Pflichtgrafiken dafür. Die 15 neuen TuS-Rasendorf-Dateien unter characters/penalty/tus/ sind übernommen, einschließlich Wappen und sechs Torwartposen. Als Nächstes Kiosk gemäß KIOSK-PLAN.md; vorhandene Teller zunächst im Spiel vergrößern, keine neue Tellertextur nötig.
