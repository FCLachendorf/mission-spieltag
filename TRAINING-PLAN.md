# Trainingsfeld fertigstellen – Stand 0.68

Container vorerst abgenommen, Computer bis nach dem restlichen Spiel zurückgestellt. Jetzt ausschließlich Trainingsfeld mit Parcours und Torschuss fertigstellen. Das Pokalfinale gehört nicht zu diesem Umbau.

## Ziel und vorhandene Grafiken

Eine längere Bahn mit drei Ausweichspuren: Seitliche Gegenstände ziehen am Spieler vorbei, Hindernisse nähern sich aus der Tiefe, Ball und Fuß bleiben lebendig. Keine zusätzlichen Sprung-/Rutschaktionen in dieser Runde. Vorhandene Ballführung, Spieler, Hütchen, Aufsteller, Stangen und Kleintor behalten.

Rasen, abgetretenes Gras, Schnee, Randteile, Bäume und Zäune sind bereits vorhanden. Dafür keine neuen Zeichnungen verlangen. Die frühere Anfrage nach ground_grass.png und ground_worn.png ist aufgehoben. training_backdrop.png (512 × 128 px) liegt neu im Quellordner und wurde angesehen; zusammen mit der nächsten Streckendarstellung einbauen. Noch nicht in 0.68 übernommen.

## Neue Zeichnungen unter assets/minigames/training/

Alle Größen sind Zeichenflächen in Pixeln. Transparente PNGs, ohne Schrift außer dem optionalen FCL-Schriftzug auf dem Banner. Blick vom heranlaufenden Spieler zum Gegenstand: frontal, mit leicht sichtbarer Oberseite wie bei den vorhandenen Geräten. Keine seitliche/isometrische Ansicht, keine eingebauten Bewegungsunschärfen oder großen Schlagschatten. Gegenstände unten mittig verankern, ungefähr zwei transparente Pixel bis zum untersten Bodenkontakt. Code ergänzt Bodenschatten, Entfernung und perspektivische Skalierung.

| Datei | Zeichenfläche | Motiv und Verwendung |
| --- | --- | --- |
| hurdle_low.png | 96 × 64 | Kleine rot-weiße Trainingshürde mit gut sichtbaren Füßen. Hindernis für eine Spur; ausweichen statt springen. |
| ball_trolley.png | 96 × 112 | Metallener Ballwagen mit Rädern und mehreren Bällen. Größere, deutlich andere Silhouette als die schmalen Aufsteller. Hindernis für eine Spur. |
| tire_stack.png | 80 × 80 | Zwei oder drei gestapelte schwarze Trainingsreifen. Loch und Gummirand klar erkennbar. Niedriges Hindernis für eine Spur. |
| training_barrier.png | 192 × 96 | Breite rot-weiße Absperrung auf zwei Standfüßen. Später klar erkennbare Sperre für zwei benachbarte Spuren; stets eine freie Spur lassen. |
| banner_fcl.png | 192 × 64 | Rot-schwarze Vereinsplane mit Ösen oder schmalem Rahmen. Optional FC Lachendorf, sonst keine kleinen Texte. Reine seitliche Dekoration, kein Hindernis. Kann an vorhandene Zäune gesetzt werden. |
| distance_board.png | 64 × 96 | Kleines Schild auf kurzem Pfosten, cremefarbene freie Schreibfläche etwa 48 × 40 px, roter/schwarzer Rand. Abschnittszahlen kommen aus dem Code. Außerhalb der Laufbahn; macht den Streckenfortschritt sichtbar. |

Erste Zeichenrunde: Hürde, Ballwagen und Banner. Danach Reifen, breite Absperrung und Abschnittsschild. Es müssen nicht alle Hindernisse gleichzeitig auf der Strecke stehen. Vorhandene Geräte bleiben enthalten; Variation ersetzt Wiederholungen und erhöht nicht einfach die Hindernisdichte.

## Technischer Umbau nach den Zeichnungen

1. Rasen mit derselben Tiefenwirkung wie Hindernisse darstellen. Vorhandene Schneeteile, Zäune und vereinzelte Bäume entlang der Bahn projizieren. Banner und Schilder ziehen seitlich vorbei. Drei Spuren durch dezente Laufspuren lesbar machen; gestrichelte Straßenmarkierungen entfernen. Neue Umgebung darf Hindernisse nicht verdecken.
2. Gegenstände mit verständlicher Größe, gemeinsamem Bodenkontakt und Kollisionsfläche an den Füßen einbauen. Neue Hindernisse nur bei fairen Abständen. Kurzer sicherer Einstieg und vorhandene Abschnitts-Rücksetzpunkte bleiben. Vier Abschnittsmarkierungen statt ausschließlich Prozentanzeige.
3. Tor bis zum letzten Streckenabschnitt ausblenden. Die bestehende Vergrößerung und Endposition beim Übergang zum Schießen beibehalten, weil sie vom Nutzer positiv bewertet wurden. Gemeinsamer Hintergrund soll die beiden Ansichten zusätzlich verbinden.
4. Richtung/Höhe/Kraft und Treffer im bestehenden GUI-Stil prüfen. Nach drei Treffern klarer Abschluss und Belohnung. Keine Verlängerung der Geschichte oder Änderung an Trainingserträgen für diese Gestaltungsrunde.
5. Erst danach kurze Anleitung mit der fertigen Spielansicht. Vollständigen Ablauf vom Sammeln und Aufbau bis zur Belohnung auf Desktop und schmalem Querformat testen. Physisches iPhone/Safari abschließend durch den Nutzer.

## Aktuelle Runde 0.68

Weltvignette stärker; minimale Unschärfe nur am äußersten Rand der Weltzeichnung, nicht auf HUD oder Minispielen. Klare Mitte, kein Blur über dem gesamten Spiel. Tor im Parcours bis ungefähr 88 Prozent verborgen, anschließend weich sichtbar und mit unveränderter Größenentwicklung bis exakt zum Torschusstor. Kein vollständiger Texturabgleich und kein neuer Trainingshintergrund in diesem Upload.
