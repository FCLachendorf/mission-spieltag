# Nächster Schritt nach der Kiosk-Abnahme: Elfmetervorbereitung an der Auswechselbank

Kiosk mit 0.99 vom Nutzer abgenommen. Die Vorbereitung an der Auswechselbank ist jetzt der nächste Arbeitsbereich.

Aktualisierter Assetstand: Im Desktop-Quellordner characters/penalty/fc/ sind nun sowohl pierre_* als auch markus_* mit jeweils idle_1, idle_2, dive_left, dive_right, save_high und save_low vorhanden. Beide Sätze am aktuellen Stand geprüft: idle 64×96, seitliche Paraden 96×80, hoch 64×128, tief 64×80. Markus besitzt zusätzlich einen vollständigen Lauf-Sprite-Satz im Personenordner markus/. Noch nicht für die neue Auswahl importiert oder eingebunden. Der frühere offene zweite Keeper ist damit grafisch vorhanden; keine neuen Torwarttexturen anfordern, solange die Sichtprüfung nicht etwas Konkretes ergibt.

Offen sind die Werte pro Person (Elfmetersicherheit/Schusskraft, Keeperfähigkeit jeweils 1–10), ihre konkreten Spieleinflüsse und die Fortsetzung der Reihenfolge nach den ersten fünf Schüssen. Keine individuellen Werte aus Namen oder Sprites ableiten. Zuerst eine mobile Auswahl an der Bank, anschließend das Finale mit derselben getroffenen Auswahl verbinden; danach Gesamtdurchlauf und Feinschliff.

Vom Nutzer am 15.12.2026 festgelegt: Nach dem Kiosk zur Auswechselbank führen, nicht zum bisherigen Strafraum-/Elfmeterpunkt. Dort zuerst den FC-Keeper aus zwei Kandidaten wählen und die Schützenreihenfolge festlegen; erst danach das Elfmeterschießen öffnen. Diese neue Vorbereitung ist noch nicht implementiert. Bis dahin den bestehenden Abschlussablauf nicht zu einer funktionslosen Bank-Aktion umbiegen.

## Grober Ablauf

1. Kiosk geschafft → Ring/Marker und Aufgabenpfeil an der vorhandenen FC-Auswechselbank.
2. Keeper wählen: Porträt/Sprite, Name und Bewertung fürs Elfmeterhalten.
3. Schützen ordnen: Namen/Sprites und Werte für Elfmetersicherheit sowie Schusskraft. Zunächst fünf Schützen, Fortsetzung bei Gleichstand im nächsten Schritt verbindlich regeln. Jede Person nur einmal pro Reihenfolgeliste.
4. Auswahl bestätigen → gewählte Aufstellung speichern → Finale gegen TuS Rasendorf starten. Bei Rückkehr zur Bank die eigene Auswahl wieder anbieten.

## Bewertungen und Darstellung

Alle Werte 1–10, eins schwach/rot, zehn stark/grün. Zusätzlich immer die Zahl anzeigen; Farbe dient als Ergänzung. Der Nutzer nannte das erste Schützenattribut „Elfmeterquote“. Für eine fiktive Zehnerskala wäre „Elfmetersicherheit“ eindeutiger als eine vermeintliche reale Prozentstatistik; finalen Text bei der Gestaltung abstimmen. Noch keine individuellen Werte erfinden.

Vorgesehene Daten pro Person: id, Anzeigename, Rolle, Sprite/Porträt und Bewertungen. Keeperfähigkeit getrennt von Schützenwerten. FC-Kandidaten sind Pierre und Markus mit den oben geprüften Posen; der TuS-Keeper ist der Gegner und kein zweiter FC-Kandidat. Pierre ist bisher der aktive eigene Keeper.

Die Werte sollen später nachvollziehbare Spieleinflüsse erhalten, beispielsweise Sicherheit auf die Zielsteuerung, Kraft auf die Fluggeschwindigkeit und Keeperwert auf die Reaktionshilfe. Einfluss und Grenzen gesondert testen: Eine Zehn soll keinen automatischen Sieg erzeugen, die Eingabe des Spielers bleibt entscheidend. Keine versteckte nachträgliche Ergebnismanipulation anhand der Personenwahl.

Finales Design und weitere Detailtexturen erstellt der Nutzer später. Bereits neu vorhanden: FC-Wappen unter characters/penalty/fc/fc_lachendorf.png, TuS-Wappen und gegnerische Spieler-/Torwartposen. Drei neue eigenständige Lauf-Sprites sind in 0.95 schon für Welt und Kioskkunden nutzbar; Simon ist noch eine exakte Kopie von Lauro und bleibt bis zur Gestaltung inaktiv; reine Lauf-Sprites ersetzen keine Torwart-Paraden.
