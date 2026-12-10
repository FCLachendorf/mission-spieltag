# Zeichnung: Sportanzeigetafel fürs Training

Eine einzige Datei reicht: assets/minigames/training/training_scoreboard.png. Zeichenfläche 192 × 160 Pixel, transparente PNG. Kein zweiter grüner/roter Zustand nötig: Zahlen und Serienfarben werden darüber programmiert.

Einfache Anzeigetafel vom Vereinsplatz: rechteckiger dunkler Metall- oder Holzrahmen, dunkle grün-schwarze Front, zwei schmale Pfosten unten. Frontal, ohne schräge Perspektive, im vorhandenen Pixelstil. Dezente Rahmenkanten und Materialspuren sind willkommen. Keine LEDs, modernen Bildschirmreflexe oder weichen Außenschatten. Der Bodenschatten wird passend zur Szene gezeichnet.

Koordinaten beziehen sich auf die obere linke Ecke der gesamten PNG:

| Bereich | Position x / y | Breite × Höhe | Beim Zeichnen freilassen |
| --- | --- | --- | --- |
| Überschrift | 24 / 12 | 144 × 16 | Dunkle Fläche, keine Schrift. Der Code setzt TORE GESAMT ein. |
| Große Zahl | 24 / 34 | 144 × 44 | Freies dunkles Zahlenfenster, keine Beispielziffern oder Trennstriche. |
| Dreierserie | 40 / 88 | 112 × 24 | Ein dunkles Fach; drei farbige quadratische Felder werden vom Code eingesetzt. |
| Standfüße | unterhalb y=116 | bis y=160 | Zwei Pfosten, etwa bei x=32 und x=154. Außerhalb transparent. |

Die eigentliche Tafel endet ungefähr bei y=116. Bitte etwas ruhigen Abstand um die freien Anzeigen lassen. Die genauen Rahmenformen dürfen vom Vorschlag abweichen; freie Flächen möglichst beibehalten, damit Zahlen und Felder zuverlässig passen.

Keine separate Textur für Haken/Kreuz, leere oder gefüllte Kästchen nötig. Die bisherige einfache Anzeige bleibt im Spiel, bis diese Zeichnung vorliegt. Die Anzeigetafel ist der einzige neue Grafikbedarf dieser Runde; Umgebung, Banner und Schatten nutzen vorhandene Bilder beziehungsweise Code.
