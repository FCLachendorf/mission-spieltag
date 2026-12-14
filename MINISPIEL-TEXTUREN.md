# Texturen für Rasenheizung und Tribüne

## Vier Grafiken zuerst

| Datei unter assets/ | Größe | Inhalt |
| --- | --- | --- |
| minigames/heating/inside.png | 768×432 | Geöffneter Stromkasten von innen, gerade Ansicht: graues Metall, dunkler Innenraum, dezente blaue Akzente. Keine Texte, Symbole, Buchsen oder fest verbundenen Kabel einzeichnen. Links und rechts Platz für jeweils vier Anschlüsse, Mitte weitgehend frei. |
| minigames/grandstand/paper.png | 32×32, transparent | Ein gut erkennbares zerknülltes Papier bzw. eine leere Verpackung als eindeutig gesuchtes Müllobjekt. |
| minigames/grandstand/cobweb.png | 32×32, transparent | Helles Spinnennetz mit klaren Fäden und dezenter dunkler Kontur, damit es auch auf Schnee sichtbar bleibt. |
| minigames/grandstand/dirt.png | 32×32, transparent | Unregelmäßiger brauner Schmutzfleck mit einigen Spritzern und klarer Silhouette. |

Suchobjekte sollen etwa 80–90 Prozent der Leinwand füllen, keine großen transparenten Ränder. Kein eingebauter Boden, kein Auswahlring, keine Zahlen. Das Spiel skaliert die Objekte groß genug für das Handy und legt Treffflächen darüber. Jedes dieser drei Suchobjekte kommt fünfmal vor.

inside.png zunächst als vollständige 16:9-Grafik erstellen. Das eigentliche Spielfeld wird beim Einbau proportional eingepasst. Grobe freie Anschlusszonen: linke Mittelpunkte bei x96, rechte bei x672; Zeilen ungefähr y68, 170, 272 und 374. Diese Positionen sind eine Orientierung für freie Flächen, nicht als Markierungen mitzeichnen. Die acht Anschlüsse, Symbole und Leitungen bleiben separate Elemente, damit rechte Reihenfolge und Verbindungen zufällig sein können.

## Optional für den letzten Feinschliff

- minigames/heating/socket.png, 32×32 transparent: neutrale graue Buchse mit dunklem Zentrum, frontal. Farbe/Form werden vom Spiel darübergelegt. Ein Bild reicht für alle acht Anschlüsse.
- minigames/heating/overload_sparks.png, 128×32 transparent: vier 32×32-Einzelbilder nebeneinander mit kurzem gelb-weißem Funken. Eine kurze Animation genügt, kein bildschirmfüllender Blitz.
- minigames/grandstand/clutter_01.png bis clutter_08.png: je 32×32, größere Gegenstände gern 64×64. Beispielsweise Schal, Handschuhe, Sitzkissen, gefaltete Zeitung, kleine Tasche, eingerollte Fahne, Werkzeug und Programmheft. Diese zusätzlichen Requisiten sollen sichtbar anders aussehen als die drei Suchobjekte; kein zweites identisches Papier, Netz oder Schmutzbild einzeichnen, das sich anschließend nicht anklicken lässt.

Die beiden vorhandenen Tribünenbilder (561×410), die Müllsäcke und die neun Schneeinseln reichen aus. Keine neue Gesamtansicht der Tribüne und keine zusätzlichen Schneeinseln nötig.

## Verhalten in 0.86

Heizung: vier Leitungen mit Farbe plus Form. Falsche Zuordnung löst sämtliche bisher verbundenen Leitungen, kurzer Überlastungseffekt. Keine weitere Gebühr. Farbe/Form werden weiterhin vom Code erzeugt: Gold/Kreis, Violett/Dreieck, Türkis/Quadrat, Orange/Stern. Selbst ohne neue Grafiken vollständig bedienbar.

Tribüne: genau fünf Funde aus jeder der drei Kategorien, 56 zusätzliche Requisiten; Suchobjekte größer und mobile Treffflächen mindestens 44×44. Die drei Säcke zeigen Beispielobjekte und Zähler. Funde fliegen automatisch hinein. Schräger Glanzübergang und kurze Sterne zeigen danach die reparierte Tribüne. Noch keine neuen Objektgrafiken behauptet: Papier/Netz/Schmutz sind bis zur Lieferung vorhandene Bilder bzw. SVG-Details.

Danach nur noch Abnahme auf dem Handy und kompletter Durchlauf: Sind alle 15 Funde erkennbar, gut antippbar und ausreichend im Durcheinander versteckt? Bleiben Verbindungen nach einem Fehler wirklich alle gelöst? Gesamtspiel weiterhin 15–20 Minuten; Schwierigkeit über Bilddetails und die Fehlverbindung gestalten, nicht über winzige Fundstücke.
