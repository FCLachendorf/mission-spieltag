# Trainingsfeld – Stand 0.69

Container vorerst abgenommen, Computer bis nach dem restlichen Spiel zurückgestellt. Jetzt Trainingsfeld mit Parcours und Torschuss fertigstellen. Pokalfinale nicht nebenbei umgestalten.

## Motive und aktueller Grafikbedarf

Der Nutzer möchte Fußballtraining, keine allgemeine Laufstrecke. Reifen, Baustellenabsperrung und Distanzschild sind ausdrücklich gestrichen. Frühere Anfragen dafür sowie nach ball_trolley.png, ground_grass.png und ground_worn.png sind aufgehoben.

Keine weiteren Pflichtzeichnungen für diese Runde. Verwendet werden:

| Grafik | Verwendung |
| --- | --- |
| minigames/training/hurdle_low.png | Neue schwarze Trainingshürde, Hindernis für eine Spur. Ausweichen, keine Sprungtaste. |
| props/box.png | Vorhandener Materialwagen, als größere Hindernisform. Direkt referenziert, keine Kopie. |
| minigames/training/banner_fcl.png | Neue breite Vereinsplane, nur außerhalb der Laufspuren. Seitenpfosten werden im Code gezeichnet. |
| minigames/training/training_backdrop.png | Neuer winterlicher Platzrand mit Himmel, Schnee, Bäumen und Zaun; auch beim Torschuss. |
| Vorhandene Hütchen, Stangen und Aufsteller | Bleiben weitere Hindernisse. |
| tiles/grass.png, grass-worn.png, snow.png | Gemeinsam projizierter Boden mit dezenten abgetretenen Spuren und unregelmäßigem Schneerand. |
| environment/fence_horizontal.png, Winterbäume und Schneehaufen | Vorbeiziehende seitliche Umgebung, außerhalb der Laufspuren. |

Neue Hürde (96 × 48 px) und Banner (256 × 85 px) sind geeignet; Seitenverhältnis bleibt erhalten. Materialwagen ist bereits im Projekt. Keine Quelle verändert. Nur die drei gemeldeten Trainingsbilder gezielt übernommen.

## In 0.69 umgesetzt

Gemeinsame Projektion für Boden und Gegenstände statt flach heruntergeschobener Rasenkachel. Gras und Schnee werden einmal als wiederverwendbare Fläche vorbereitet; pro Bild anhand der aktuellen Streckendistanz in Tiefenstreifen abgetastet. Straßenmarkierungen entfernt. Seitliche Zäune perspektivisch, Banner/Bäume/Schneehaufen ziehen mit der Strecke vorbei. Winterhintergrund und Gelände bleiben beim Wechsel zum Schießen gleich. Tor weiterhin erst ab ungefähr 88 Prozent sichtbar und endet exakt in der Torschussposition/-größe.

Neue Hindernisformen ersetzen Wiederholungen in derselben Folge. Anzahl, Abstände und freie Spuren bleiben erhalten. Ballführung, drei Ausweichspuren, Abschnitts-Rücksetzpunkte und Belohnungen unverändert. Training lenkt mit Wischen, Tippen, Maus oder A/D/Pfeilen.

Geerbte Zentrierung hatte einen Lenknopf aus dem Bild geschoben. Trainingsknöpfe liegen jetzt innerhalb beider sicheren Bildschirmränder; der deaktivierte Mittelknopf verschwindet während des Laufens.

## Nächster Abnahmeschritt

Nutzer beurteilt den neuen Platz auf PC und iPhone: Hürde/Materialwagen rechtzeitig erkennbar, Ballführung und freie Spur verständlich, Banner nicht im Weg, Torübergang stimmig. Erst nach dieser Ansicht weitere Grafikbedürfnisse festlegen. Ein Trainer am Rand wäre atmosphärisch passender als beliebige zusätzliche Hindernisse; aktuell keine neue Zeichnung nötig.

Danach Torschuss-Feedback, Abschluss und kurze Anleitung gemeinsam abschließen. Ganzen Ablauf vom Sammeln und Aufbau bis zur Belohnung einschließlich Speichern prüfen, bevor das Trainingsfeld insgesamt abgehakt wird.
