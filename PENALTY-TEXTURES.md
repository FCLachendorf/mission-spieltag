# Texturen für Bank, Finale und Abschluss – Stand 0.102

## Bereits vorhanden und eingebaut

- `assets/gui/profil_circle.png`, 32×32: echter Pixelrahmen um alle Köpfe, auch bei den Keepern. Keine neu gezeichnete CSS-Umrandung.
- `assets/minigames/penalty/coaching board_front.png`, 125×168: undurchsichtige Schützentafel. Die gesamte Tafel samt Inhalt bewegt sich beim Scrollen.
- `coaching board_1.png`, `coaching board_2.png`, `coaching board_3.png`, je 125×168: echte Drehphasen.
- `coaching board_back.png`, 125×168: Rückseite mit beiden Keepern. Alle fünf Tafelframes behalten dieselbe Leinwand.
- Alle 20 Köpfe werden aus den fertigen Frontansichten genommen. Namen, Spaßwerte, Auswahl und Nummern sind dynamisch. Keine Zahlen oder Haken als Bild zeichnen.

Die Welt bleibt links und rechts sichtbar. Das Tafelmaterial selbst ist deckend. Die aktuelle Ansicht wirkt durch Anschnitt wie eine vor dem Spieler gehaltene Tafel; sichtbare Hände sind noch nicht gezeichnet.

## Sinnvolle nächste Zeichenaufträge

| Datei unter assets/ | Native Größe | Was zeichnen? |
| --- | --- | --- |
| `minigames/penalty/hand_left.png` | 32×48 PNG, transparent | Linke Hand mit etwas Ärmel, die seitlich an den linken Tafelrahmen greift. Daumen ragt nach innen über die Vorderkante. Gleiche Pixelgröße/Farben wie die Figuren. |
| `minigames/penalty/hand_right.png` | 32×48 PNG, transparent | Passende rechte Hand. Keine Tafel mit einzeichnen. Beide Hände getrennt, damit sie an verschiedene Bildschirmgrößen passen. |
| `minigames/penalty/keeper_goal.png` | 112×64 PNG, transparent | Gerades Tor von vorn, leeres Netz und gut erkennbare Pfosten. Innenfläche ungefähr x8–103, y8–55. Ohne Bälle, Ergebnisfarben oder Schrift: Die zehn Positionen werden darüber gezeichnet. |
| `minigames/penalty/intro_background.png` | 320×180 PNG | Winterliches Lachtestadion oder Stadionkulisse im gleichen Pixelstil. Links dunkle Rot-/Schwarztöne, rechts dunkle Grün-/Schwarztöne möglich. Mitte und unteres Drittel ruhig halten. Keine Logos, kein VS, keine Überschrift und keine Buttons einzeichnen. |
| `minigames/finale/credits_win.png` | 270×480 PNG | Siegerhintergrund in Rot/Gold, gern mit gezeichnetem Rahmen und dezenten Vereins-/Winterdetails. Keine variablen Daten oder Logos einzeichnen. Wird exakt vierfach als Story ausgegeben. |
| `minigames/finale/credits_loss.png` | 270×480 PNG | Passende blaue Variante mit derselben Aufteilung. Keine große echte Spielszene oder neue Figuren nötig. |

Die 270×480-Hintergründe werden mit ausgeschalteter Glättung auf 1080×1920 vergrößert. Alternativ eine bereits exakt vierfach exportierte 1080×1920-Datei liefern; die sichtbaren Pixel sollen weiterhin aus der kleineren Vorlage stammen.

### Abschlusskarte: freie Bereiche in 270×480

- Titel oben etwa y25–60.
- Wappen etwa y74–161.
- Überschrift und Endstand etwa y175–238.
- Statistikfläche x21–249, y245–385 ruhig halten.
- Untere Zeilen ungefähr y400–457.

Die spätere Gestaltung kann diese Aufteilung noch ändern; Texte und Daten bleiben im Code.

## Nur optional

- `keeper_saved.png` und `keeper_scored.png`, je 8×8 PNG transparent: zwei gut unterscheidbare Pixelmarkierungen für gehalten/Tor, etwa grüne Handschuhmarke und roter Ball. Nicht die zehn verschiedenen Positionen einzeln zeichnen. Bis dahin reichen kleine, dynamische Pixelmarkierungen auf dem vorhandenen Tor.
- `player_row.png`, 112×12: nur falls du echte Leisten auf der Tafel möchtest. Leere, unbeschriftete Zeile mit höchstens 2 Pixeln Rand; dezent auf hellem Tafelmaterial. Köpfe, Namen und Werte werden darüber gesetzt. Der aktuelle Stand verwendet direkt beschriftete Tafelzeilen ohne neue generische Fenstergrafik.

## Was weiterhin bewusst dynamisch bleibt

Nummern verwenden Minecraftia, keine Systemschrift. Der Keeper hat keinen Unicode-Haken. Bewertungen und die fiktiven letzten zehn Elfmeter sind ausschließlich Spaß-Deko; Schüsse und Paraden funktionieren für alle Personen gleich. Die Körpergröße verändert nur die Grafik.

Die einmalige Erklärung an der Bank übernimmt die Bedienung. In der eigentlichen Auswahl gibt es weder Hilfe-Button noch Seitenzähler oder Erklärungssätze; nur eine kurze Mindestanzahl und die Weiter-/Zurückbedienung.
