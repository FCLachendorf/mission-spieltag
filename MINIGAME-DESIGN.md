# Gemeinsame Gestaltung der Minispiele

Referenzen sind das abgeschlossene Pfandspiel und das Materialspiel. Neue Spiele übernehmen diese Gestaltung.

- Szenenhintergrund über die gesamte Fläche. Pixelgrafiken proportional, mit scharfen Pixeln. Interaktive Elemente passen vollständig zwischen Bildschirmrand und Bedienleiste.
- Keine sichtbare Überschrift, zusätzliche Kopfzeile oder erklärenden Textblöcke. Namen und Statusmeldungen bleiben für Screenreader verfügbar. Nur notwendige Spielinformationen erscheinen sichtbar, etwa die gesammelte Anzahl.
- Unten links die dezenten Bedienelemente „Verlassen“ und „Hinweis“, mit sicheren Abständen zu Displayrundungen und Bedienleisten.

  Ausnahme Kiosk seit 0.99, ausdrücklich vom Nutzer gewünscht: während der Schicht nur Hinweis ganz links, damit die Bedienleiste weniger Raum am Kühlschrank und den Kisten belegt. Verlassen erst im Ergebnisfenster; bestehende Tastatur-Escape-Bestätigung bleibt verfügbar.
- „Hinweis“ zeigt den konkreten Ablauf mit der gemeinsamen Ghost-Hand, ohne Spielstand oder Guthaben zu verändern. Eingaben bleiben während der Vorführung gesperrt.
- Erstmalige Einführung, Verlassen-Bestätigung und Ergebnisanzeige verwenden die gemeinsamen Komponenten. Beim Fortsetzen bleiben Fortschritt, Zufallsanordnung und bereits bezahlte Gebühren erhalten.
- Requisiten nach plausibler Größe platzieren: Papier kleiner als ein Fußball, Trikots größer; Wagen und große Taschen gehören nicht auf Sitzflächen. Gleiche Gegenstände verteilt anordnen.
- Kurze, dezente Rückmeldung für richtige Aktionen und Fehler. Vorhandene Sounds und Pixelpartikel nutzen.

Das gilt auch bei späteren Änderungen an Rasenheizung und Tribüne. Layouts mindestens in 844×390 und 1920×1080 prüfen; echte Handyabnahme bleibt zusätzlich erforderlich.

Bei bildfüllenden Szenen dient die Rasenheizung als Referenz: Hintergrund proportional mit cover, ohne dunklen Rahmen oder wiederholtes Bildstück. Im Kiosk am unteren Bildrand verankern, damit Geräte und Kisten erreichbar bleiben. Hoch aufgelöste Einzelgrafiken direkt in einen zur Bildschirmgröße passenden Canvas zeichnen; nicht erst die komplette Szene auf 320×180 rastern und danach vergrößern. Die 320×180-Werte sind Layoutkoordinaten, keine Obergrenze für die Zeichenauflösung. Figuren müssen ihre nativen Details und Proportionen behalten.

Erfolgssound und grüne Vignette nur einmal beim Ergebnisfenster. Kein zusätzlicher Minispiel- oder HUD-Erfolg direkt beim letzten Spielzug. Ergebnisbutton passend zum tatsächlichen Ziel beschriften. Seitliche Sammelanzeigen innerhalb der sicheren Fläche direkt neben der Spielszene anordnen.
