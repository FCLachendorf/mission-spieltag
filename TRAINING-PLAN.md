# Trainingsfeld fertigstellen – Stand 0.67

Container vom Nutzer vorerst abgenommen. Computer bleibt bis nach dem restlichen Spiel zurückgestellt. Nächste Baustelle ist ausschließlich das Trainingsfeld mit Parcours und Torschuss; das Pokalfinale wird dabei nicht nebenbei umgebaut.

## Befund am bestehenden Spiel

Die Hindernisse werden perspektivisch projiziert, die Rasenkachel dagegen nur flach nach unten geschoben. Dadurch passt die Bewegung des Bodens nicht zur Tiefe der Gegenstände. Zwei gestrichelte Spurmarkierungen vermitteln eher eine Straße. Beim Erreichen des Tors folgt ein harter Wechsel zur flachen Schussansicht ohne gemeinsame Umgebung. Mehr Dekoration allein löst diese Ursachen nicht.

Erhalten: drei Spuren, Ballführung und Spieleranimation, vorhandene Geräte, Abschnitts-Rücksetzpunkte sowie drei Trainingstreffer. Keine Verlängerung der Geschichte oder Änderung an Trainingserträgen für diese Gestaltungsrunde.

## Zeichnungen für assets/minigames/training/

| Priorität | Datei | Zeichenfläche | Inhalt und technische Vorgaben |
| --- | --- | --- | --- |
| Zuerst | ground_grass.png | 128 × 128 px | Rasen von oben, dezente unregelmäßige Halme und Farbwechsel. An allen vier Kanten nahtlos wiederholbar; deckend. Keine Linien, Perspektive, Gegenstände oder eingebauten Schatten. Die perspektivische Darstellung übernimmt der Code. |
| Zuerst | training_backdrop.png | 512 × 128 px | Winterlicher Hintergrund hinter dem Trainingsplatz: niedriger Zaun, Schnee und wenige kahle/verschneite Bäume, oben Himmel. Frontaler Blick zum entfernten Platzrand, ohne Tor, Figur, Ball oder Schrift. Ruhiger unterer Rand als Anschluss zur Rasenfläche. Wichtige Details nicht an die Außenkanten, weil je nach Bildschirm beschnitten wird. Deckende PNG. |
| Optional danach | ground_worn.png | 128 × 128 px | Transparente Auflage von oben: unregelmäßig abgetretenes Gras, wenige dunklere Erdstellen, ohne klare Begrenzung oder eingebauten Schatten. Kein großer brauner Block und keine Linien. Bis dahin vorhandenes grass-worn verwenden. |

Keine neuen Zeichnungen für Tor, Ball, Spieler, Hütchen, Stangen oder Aufsteller erforderlich. Vorhandene Schnee-Randteile, Bäume und Zäune zuerst wiederverwenden. Individuelle Schneeränder erst anfragen, falls die vorhandenen Teile in der neuen Perspektive sichtbar nicht passen.

## Reihenfolge der Umsetzung

1. Rasen mit derselben Tiefenwirkung wie Hindernisse darstellen. Snow-Ränder und Hintergrund ergänzen, gestrichelte Fahrspuren durch dezente Trainingsspuren ersetzen. Drei Ausweichspuren müssen gut erkennbar bleiben. Beide Ansichten sollen zu demselben Platz gehören.
2. Größenwirkung, Bodenkontakt und Kollisionslesbarkeit prüfen. Sichere Einstiegsmeter, sichtbare Hindernisse und vier Abschnittsmarkierungen statt nur Prozentzahl. Vorhandene Abschnitts-Rücksetzpunkte beibehalten; kurze eindeutige Rückmeldung bei Zusammenstößen.
3. Torannäherung und Übergang in den Torschuss zusammenführen. Richtung/Höhe/Kraft lesbar im bestehenden GUI-Stil darstellen, Treffer klar quittieren und nach drei Treffern einen kompakten Abschluss zeigen. Spielmechanik nur ändern, wenn der Test ein konkretes Problem zeigt.
4. Erst danach kurze Anleitung mit der fertigen Spielansicht. Gesamten Trainingsablauf vom Sammeln und Aufbau bis zur Belohnung auf Desktop und schmalem Querformat testen. Physisches iPhone/Safari abschließend durch den Nutzer.

Abnahme: Umgebung, Aufgabenfluss und Übergänge am Trainingsfeld stimmen; Steuerung, Treffer/Kollisionen und Abschnitts-Neustarts sind verständlich; keine verdeckten Bedienelemente; Fortschritt und Belohnung nach Neuladen korrekt. Erst dann zur nächsten Karte wechseln.

## Aktuelle Runde

0.67 verändert die Trainingsdarstellung noch nicht. Sie ergänzt nur die dezente Vignette im normalen Weltbild und hält diesen Plan fest. Neue Grafiken werden gezielt übernommen, sobald der Nutzer sie bereitstellt; kein vollständiger Texturabgleich bei jedem Upload.
