# Minispiel-Texturen – Stand 0.88

## Eingebaut und ausreichend

- electricity/background.png und frame.png (320×180): Hintergrund füllt den Bildschirm, Rahmen mit Anschlüssen proportional darüber.
- Fünf connector_start/end-Farbpaare (64×32), passende cable-Farbstreifen (2×8). Farben und Symbole aus den Originalgrafiken. Start und Ende jeweils sieben Quellpixel kürzen, gemeinsames Aufleuchten. Kleine blaue Fehlerfunken entstehen im Code; keine Blitzgrafik nötig.
- grandstand/paper_1/2.png, cobweb_1/2.png und dirt_1/2.png: je fünf Funde mit zwei Varianten. Bildgrößen im Koordinatenraum der Tribüne: Papier 16×16, Netz 32×28, Schmutz 44×22. Mindestens 44×44 große Treffflächen bleiben unabhängig davon bedienbar.
- grandstand/scarf.png und gloves.png, vorhandene Trikots, Bälle, Hütchen und Tücher: 40 verteilte plausible Requisiten. Vier Fußbälle auf Laufwegen; Kleidung auf Sitzreihen; Hütchen unten an den Treppen. Keine Materialwagen oder großen Ballsäcke auf den Sitzen. Gleiche Requisiten mit größerem Abstand.
- grandstand/stand_worn_front.png und stand_front.png (561×410): unverzerrte Szene, Glanzstreifen wechselt zur sauberen Ansicht.
- particles/sparkle_1.png, sparkle_2.png und sparkle_3.png: vorhandene Pixelsterne für den Abschluss. Keine neuen Sternpartikel nötig.
- sounds/electric.ogg: neuer Stromsound, kurz bei Erfolg und länger bei Überlastung, weich ausgeblendet. Vorhandene item_pick-, cloth_wipe-, crate_drop- und success-Geräusche reichen für das Einsammeln und den Abschluss.
- tiles/path_soft_top.png, path_soft_mid.png und path_soft_bottom.png (32×32): vertikaler Abschluss am oberen Kastenweg in dieser Reihenfolge.

## Noch sinnvoll zu zeichnen

Eine neutrale Mülleimer-Textur genügt als nächster Schritt:

| Datei unter assets | Format | Gestaltung |
| --- | --- | --- |
| minigames/grandstand/bin.png | 48×64 PNG, transparent | Vorderansicht mit leicht sichtbarer Oberseite passend zur Tribüne, dunkle Öffnung, klare Pixelsilhouette. Keine eingebauten Wörter, Kategoriezeichen oder farbigen Mülltrennungslabels. |

Den Eimer anschließend dreimal verwenden und Papier-, Netz- bzw. Schmutzsymbol daneben aus den vorhandenen Grafiken anzeigen. Unterschiedliche Eimerfarben würden hier eine reale Mülltrennung vortäuschen, die bei Spinnweben und Schmutz nicht sinnvoll wäre. Es sind drei Sammelkategorien des Spiels. Bis die neue Textur vorliegt, bleiben die drei bisherigen Müllsäcke als Platzhalter bestehen.

Keine weiteren Pflichtgrafiken oder Pflichtsounds. Optional später zusätzliche einzelne Kleidungsvarianten gegen sichtbare Wiederholungen.
