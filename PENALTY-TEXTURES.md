# Texturen für Bank, Finale und Abschluss – Stand 0.103

## Vorhanden und eingebaut

- `assets/gui/profil_circle.png`, 32×32: Originalrahmen für alle Köpfe; Nummern bleiben in Minecraftia dynamisch.
- `assets/minigames/penalty/coaching board_front.png`, 125×168: deckende Schützentafel. Zwei Spieler nebeneinander, große Gesichter und farbige Werte. Bild und Inhalt scrollen gemeinsam.
- `coaching board_1.png`, `coaching board_2.png`, `coaching board_3.png`, je 125×168: echte Drehphasen, jetzt zusammen 275 ms mit dezenter Bewegungsunschärfe.
- `coaching board_back.png`, 125×168: aktualisierte Originalrückseite mit fest eingezeichneten Toren und Treffermarken. Markus steht neben dem oberen, Pierre neben dem unteren Tor. Keine weiteren Tore oder Punkte darüber zeichnen.
- Beide Wappen: getrennte Einschläge von oben/unten, danach manueller Start.
- Strahlen: laufend in niedriger Pixelauflösung gezeichnet, unten mittig verankert; keine Textur nötig.

Die Tafel beginnt mit sichtbarem oberen Rand und reicht im Querformat über den unteren Bildschirmrand. Beim Scrollen wird die untere Hälfte erreichbar. Links/rechts bleibt die Welt sichtbar. Hände werden nicht verwendet und sind nicht zu zeichnen.

## Sinnvolle nächste Dateien

| Datei unter assets/ | Format | Inhalt |
| --- | --- | --- |
| `sounds/finale_impact.ogg` | OGG oder WAV, etwa 0,3–0,7 s | Kurzer kräftiger Einschlag mit etwas tiefem Druck, ohne Stimme und ohne langen Nachhall. Derselbe Sound kann beide Wappen begleiten. Vorläufig verwenden wir die vorhandenen Woosh-/Ballgeräusche. |
| `minigames/finale/credits_win.png` | 270×480 oder exakt vierfach 1080×1920 PNG | Rot/goldener Siegerhintergrund. Keine variablen Daten oder Logos einzeichnen. |
| `minigames/finale/credits_loss.png` | Gleiche Abmessungen wie Siegerkarte | Blaue Niederlagenvariante mit gleicher Aufteilung. |

Die bereits gezeichneten Abschlusskarten können in diesen Pfaden abgelegt werden. Übernahme beim nächsten ausdrücklich genannten Texturabgleich.

## Freie Flächen der Abschlusskarte bei 270×480

- Titel oben etwa y25–60.
- Wappen etwa y74–161.
- Überschrift und Endstand etwa y175–238.
- Statistikfläche x21–249, y245–385 ruhig halten.
- Untere Zeilen ungefähr y400–457.

Namen, Werte, Reihenfolge, Keeperwahl und Ergebnisdaten bleiben im Code. Bewertungen beeinflussen die Schuss- und Haltemechanik nicht; diese interne Designentscheidung wird Spielern nicht erklärt.
