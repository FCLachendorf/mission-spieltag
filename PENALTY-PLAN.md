# Nächster Schritt nach der Kiosk-Abnahme: Elfmetervorbereitung an der Auswechselbank

Vom Nutzer am 15.12.2026 festgelegt: Nach dem Kiosk zur Auswechselbank führen, nicht zum bisherigen Strafraum-/Elfmeterpunkt. Dort zuerst den FC-Keeper aus zwei Kandidaten wählen und die Schützenreihenfolge festlegen; erst danach das Elfmeterschießen öffnen. Diese neue Vorbereitung ist noch nicht implementiert. Bis dahin den bestehenden Abschlussablauf nicht zu einer funktionslosen Bank-Aktion umbiegen.

## Grober Ablauf

1. Kiosk geschafft → Ring/Marker und Aufgabenpfeil an der vorhandenen FC-Auswechselbank.
2. Keeper wählen: Porträt/Sprite, Name und Bewertung fürs Elfmeterhalten.
3. Schützen ordnen: Namen/Sprites und Werte für Elfmetersicherheit sowie Schusskraft. Zunächst fünf Schützen, Fortsetzung bei Gleichstand im nächsten Schritt verbindlich regeln. Jede Person nur einmal pro Reihenfolgeliste.
4. Auswahl bestätigen → gewählte Aufstellung speichern → Finale gegen TuS Rasendorf starten. Bei Rückkehr zur Bank die eigene Auswahl wieder anbieten.

## Bewertungen und Darstellung

Alle Werte 1–10, eins schwach/rot, zehn stark/grün. Zusätzlich immer die Zahl anzeigen; Farbe dient als Ergänzung. Der Nutzer nannte das erste Schützenattribut „Elfmeterquote“. Für eine fiktive Zehnerskala wäre „Elfmetersicherheit“ eindeutiger als eine vermeintliche reale Prozentstatistik; finalen Text bei der Gestaltung abstimmen. Noch keine individuellen Werte erfinden.

Vorgesehene Daten pro Person: id, Anzeigename, Rolle, Sprite/Porträt und Bewertungen. Keeperfähigkeit getrennt von Schützenwerten. Vor der Umsetzung müssen beide FC-Keeper benannt und ihre Torwartposen vorhanden sein; der TuS-Keeper ist der Gegner und kein zweiter FC-Kandidat. Pierre ist bisher der eigene Keeper, sechs entsprechende Posen existieren bereits.

Die Werte sollen später nachvollziehbare Spieleinflüsse erhalten, beispielsweise Sicherheit auf die Zielsteuerung, Kraft auf die Fluggeschwindigkeit und Keeperwert auf die Reaktionshilfe. Einfluss und Grenzen gesondert testen: Eine Zehn soll keinen automatischen Sieg erzeugen, die Eingabe des Spielers bleibt entscheidend. Keine versteckte nachträgliche Ergebnismanipulation anhand der Personenwahl.

Finales Design und weitere Detailtexturen erstellt der Nutzer später. Bereits neu vorhanden: FC-Wappen unter characters/penalty/fc/fc_lachendorf.png, TuS-Wappen und gegnerische Spieler-/Torwartposen. Drei neue eigenständige Lauf-Sprites sind in 0.95 schon für Welt und Kioskkunden nutzbar; Simon ist noch eine exakte Kopie von Lauro und bleibt bis zur Gestaltung inaktiv; reine Lauf-Sprites ersetzen keine Torwart-Paraden.
