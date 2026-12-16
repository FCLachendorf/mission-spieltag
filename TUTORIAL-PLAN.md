# Minispiel-Tutorials - Stand 0.98

Die verlängerte Kiosk-Kreidetafel wird auch in der Vorschau mit drei X, Kundenzahl und Restzeit gezeichnet. Spiel und Demo teilen FCLKioskScene.status/drawBoard; die Demo verwendet ausschließlich eigene Werte. Rückgabeflaschen wie im echten Spiel einzeln aufrecht, ohne zusätzliche Mengenanzeige.

Kiosk behält den gemeinsamen Szenenrenderer für Spiel und Vorschau. Die echte Szene wird jetzt direkt in Bildschirmauflösung gezeichnet und füllt den Dialog mit proportionalem cover; die Vorschau behält ihren eigenen hoch aufgelösten Canvas. Gemeinsame Kistenkoordinaten inklusive kleiner Höhenkorrektur zur freien Handybedienung. Keine Rückkehr zur alten getrennt positionierten Tutorialansicht.

Kiosk-Vorschau und echtes Spiel verwenden jetzt gemeinsam kiosk-scene.js mit nativen 320×180-Koordinaten. Alle Geräte, Teller, Zutaten und sechs Kisten stehen in beiden Ansichten gleich. Die 22-Sekunden-Vorführung ergänzt die Kundenankunft, den durch Leergut blockierten Teller und die Rückgabe in eine der tatsächlich sichtbaren leeren Kisten. Die eigene Demorunde verändert die echte Schicht nicht. Hinweis pausiert weiterhin Timer, Geräte, Geduld und nun auch Ankunftsbewegungen.

Kiosk nutzt dieselbe Tutorialkarte mit eigener Ghost-Hand-Vorschau: rohe Wurst zum Grill, fertige Wurst auf den Teller, Pommes zubereiten/ergänzen, Kombiteller abgeben, Bier kühlen/abgeben und Leergut zurückbringen. Native Kioskgrafiken und ein vollständig vorhandener FC-Gast, der nicht die ausgewählte Figur ist. Erstmals automatisch, später über Hinweis links unten. Vorschau verändert die echte Schicht nicht; Timer, Kundengeduld und Geräte pausieren. Spielen startet den Verkauf direkt; ein bereits gestarteter Verkauf wird danach nur fortgesetzt. Kioskkennzeichen bleibt beim Laden erhalten. Reduzierte Bewegung erhält wie bei den übrigen Hilfen ein Schlüsselbild.

Echtes Spiel liegt abgedunkelt und pausiert hinter einer roten Erklärung. Links unabhängige Canvas-Vorschau mit den echten Spielgrafiken, rechts drei kurze Stichpunkte. Wiederholen startet den Ablauf neu, Spielen überspringt ihn. Reduzierte Bewegung erhält ein Schlüsselbild. Vorlage verändert keine echte Runde.

Material verwendet zwei echte, passend abgeschnittene Regale. Ein Ball kommt aus einem anderen Fach, wird vom Zeigefinger zum freien Platz neben zwei Bällen geführt, danach leuchtet die Reihe kurz auf und die drei Bälle verschwinden. Züge sinken 8 → 7.

Pfand verwendet echten Hintergrund, Slotgrafiken, Flaschen und Kisten. Finger tippt den Generator und folgt bei jedem Drag der Flasche. Erst 1+1=2, dann 2+2=3, dann 3+3=4. Level 4 wird in die Kiste gezogen, deren Bild von leer zu einer Flasche wechselt (1/6). Vorschau ist ein geskriptetes Beispiel, keine Lösung der echten Runde.

Fenster und Schnee zeigen ebenfalls mitgeführte Finger-/Werkzeugbewegungen. Für Winalachs, Mines, Plinko und Münzwurf gibt es kurze freiwillige Hilfen. Öffnen des PCs startet keine Erklärung automatisch. Andere erste Container-Minispielöffnungen zeigen ihre Anleitung einmalig; Anleitung wiederholt sie später.

Escape wird vor den Spielhandlern abgefangen, schließt nur die Erklärung und stellt Fokus und ursprüngliche Inert-Werte wieder her. Ein nachfolgender nativer Cancel desselben Tastendrucks wird unterdrückt. Tastatur und Touch können sofort weiterspielen.
