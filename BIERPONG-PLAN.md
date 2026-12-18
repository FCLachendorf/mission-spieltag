# Bierpong am dekorierten Containerhof - Umsetzungsplan

Stand 0.127: Konzept und Asset-Briefing, noch kein neues spielbares Minispiel. Der Tisch in der Welt bleibt unveraendert. Zugang spaeter nach aufgebauter Weihnachtsdeko (state.lights), als optionale Beschaeftigung ohne Einfluss auf Hauptaufgaben oder deren Belohnungen.

## Spielbarer Kern

Eine feste leicht erhoehte Kamera vom roten Tischende zum blauen. Mensch wirft von unten nach oben; Bot wirft sichtbar zurueck in die roten Becher. Eine zweite Tischperspektive wird fuer diesen Ablauf nicht gebraucht. Gegnerauswahl aus vorhandenen Spielfiguren mit Name und ausgeschnittenem Gesicht; keine neuen Portraets oder Ganzkoerper-Animationen noetig, Aussehen zunaechst rein kosmetisch.

Mobile: Ball unten beruehren, in Wurfrichtung ziehen/wischen und loslassen. Seitliche Bewegung setzt die Richtung, Zuglaenge die Kraft. Werte relativ zur Spielflaeche statt zur Bildschirmaufloesung; eine begrenzte Wischgeschwindigkeit kann spaeter Feintuning sein. Kleine Gesten/Taps werfen noch nicht, abgebrochene Beruehrungen brechen die Vorschau ab. Kurzer Richtungspfeil und gut lesbare Kraftanzeige, ohne die komplette perfekte Flugbahn vorzugeben. Maus verwendet dieselbe Geste. Safe Areas, Drehung und Pause beachten.

Ballposition aus Tischkoordinaten plus Hoehe berechnen und perspektivisch zeichnen. Schwerkraft, Tischkontakt, elastischer Randkontakt, abnehmende Energie, sichtbarer Schatten und sauberer Eintritt in die Becheroeffnung. Treffer aus der Flugbahn bestimmen, nicht nachtraeglich zufaellig entscheiden. Der Bot benutzt dieselbe Physik mit begrenzter Zielstreuung. Groesster Abstimmungsaufwand: Randabpraller und eine verlaessliche Kraftkalibrierung auf unterschiedlich grossen Displays.

Erste Version: sechs Becher pro Seite (3-2-1), abwechselnde Wuerfe, getroffene Becher werden entfernt. Eine Runde soll kurz genug fuer ein optionales Vereinsminispiel sein; nach ersten Tests bei Bedarf zehn Becher als laengere Variante. Aufsetzer-Sonderwertung, Abwehren, Umstellen und weitere Sonderregeln erst nach dem getesteten Kern. Normale Tisch-/Randabpraller koennen schon zur Physik gehoeren. Kein Taler-Einsatz oder Belohnungsbetrag vorweg festgelegt.

## Vorhandene Dateien

- assets/props/beerpong_table.png: 204x72, Weltansicht; zehn Becher je Seite bereits fest eingezeichnet. Weiter als Welttisch verwendbar, fuer bewegliche Minispiel-Becher ungeeignet.
- assets/props/cup_full.png und cup_empty.png: je 32x96, hohe Bierglaeser. Keine passenden roten/blauen Plastikbecher.
- assets/props/ball.png: 32x32, Fussball. Kein Tischtennisball.
- Spielfiguren, Portraetrahmen, Buttons, Titel-/Textschriften, Erfolgs-/Fehlschlagpanels und Umgebung vorhanden.

## Zuerst zeichnen - vier PNGs

Ordner assets/minigames/beerpong, Transparenz, gleicher Pixelmassstab und gleiche Lichtrichtung. Keine Schrift oder GUI in die Bilder einzeichnen.

| Datei | Arbeitsgroesse | Inhalt |
| --- | --- | --- |
| table_red_view.png | 320x240 | Leerer Tisch von der roten Seite, blaues Ende hinten; leicht von oben, vorne breit/hinten schmal. Kompletter Tisch samt Beinen, ohne Becher, Ball und deren Schatten. |
| cup_red.png | 32x40 | Einzelner roter Plastikbecher mit sichtbarer elliptischer Oeffnung, passend zur Tischperspektive. |
| cup_blue.png | 32x40 | Exakt gleiche Form, Groesse und Oeffnung wie rot, nur blau. |
| pingpong_ball.png | 16x16 | Weisser Tischtennisball, kleine Schattierung, ohne fest eingebauten Bodenschatten. |

Die Masse sind eine verbindliche Startvorlage fuer den ersten Prototyp, kein Grund vorhandene Welttexturen zu aendern. Becher werden einzeln gesetzt und je nach Entfernung skaliert. Deshalb keine Becher oder Ball in den Tisch zeichnen. Fuer eine spaetere zweite Kamerarichtung waere table_blue_view.png eine echte neue Perspektive; die perspektivische Tischgrafik einfach um 180 Grad zu drehen waere kein korrekter Blickwechsel.

Optional: cup_red_empty.png / cup_blue_empty.png mit identischer Groesse und Position der Oeffnung; dreiteilige kleine Splash-Animation mit gleichen PNG-Abmessungen; separater winterlicher Partyhintergrund 480x270. Fuer den Prototyp erzeugt der Renderer Schatten und kleine Trefferpartikel, und die vorhandene Vereinsumgebung bleibt als Hintergrund nutzbar. Neue Toene fuer Tischkontakt, Becherrand und Treffer waeren spaeter sinnvoll.

## Nacheinander pruefen

1. Ein Ball, ein Becher: Geste, nachvollziehbare Kraft, Flugkurve, Randabpraller und Eintritt auf Handy testen.
2. Sechs Becher, Bot-Zuege, Trefferentfernung, Ergebnis, Verlassen/Pause und Neustart.
3. Gegnerportraet-Auswahl und Einbindung am dekorierten Tisch; danach optionale Regeln und zehn Becher.

Regelreferenz: https://bpong.com/wsobp/official-rules-of-the-world-series-of-beer-pong/ (Turniervariante mit zehn Bechern, Umstellen und Aufsetzerwertung). Die vorgeschlagene kurze Sechs-Becher-Version ist eine eigene vereinfachte Spielvariante.
