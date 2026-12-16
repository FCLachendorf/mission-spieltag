# Kiosk - abgeschlossen mit 0.99

Vom Nutzer abgenommen: Darstellung, Kreidetafel, Kunden, Pfand und Schwierigkeit. Letzte gewünschte Korrektur umgesetzt: Verlassenbutton während der Schicht entfernt, Hinweis allein unten links an dessen bisheriger Position. Keine übereinander angeordneten Buttons beim Mülleimer. Ergebnisfenster bietet weiterhin Verlassen; bestehende Escape-Bestätigung erhalten. Vollständige Touch-/Maus-Schicht und Tafel-/Pfand-/Layoutregression bestanden.

Weiter mit der Elfmetervorbereitung an der Auswechselbank gemäß PENALTY-PLAN.md. Kiosk nur bei konkreten neuen Fehlern erneut öffnen, keine weitere ungefragte Balanceänderung.

## Vorherige Abnahme 0.98

Neue Originaltexturen mit verlängerter Kreidetafel eingebunden. Obere Leiste samt Vollbildbutton entfällt. Auf der Tafel oben drei X, am Personen-Symbol bedient/10 plus noch offene Kunden, an der Stoppuhr die Restzeit. Auch Tutorial zeigt dieselbe Tafel. Auf dem iPhone Lesbarkeit und Zuordnung zu den Kreidebildern prüfen.

Keine sichtbare 2x/3x-Pfandanzeige mehr. Stattdessen einzelne aufrechte Flaschen nebeneinander. Sechs liegengelassene Rückgaben müssen als sechs Flaschen erkennbar sein und einzeln weggeräumt werden. Der jeweilige Teller bleibt bis zur letzten darauf stehenden Flasche blockiert. Verlassen und Hinweis bleiben unten links: eine laufende Schicht lässt sich weiterhin freiwillig unterbrechen, statt auf den Zeitablauf warten zu müssen. Sonstige Bedienung/Balance unverändert.

Nach dieser Abnahme weiter zur Elfmetervorbereitung an der Auswechselbank gemäß PENALTY-PLAN.md.

## Vorherige Abnahme 0.97

Darstellung aus 0.96 verworfen. Kiosk jetzt wie die Rasenheizung bildfüllend mit proportionalem cover, unten verankert: obere Dekoration kann bei sehr breiten Displays beschnitten werden, Geräte/Teller/Kisten bleiben erreichbar. Keine dunklen Restflächen und kein wiederholter Hintergrund. Kunden und Einzelobjekte direkt aus den Originalgrafiken in Bildschirmauflösung zeichnen; kein Herunterrechnen auf einen kleinen Gesamtcanvas. Kistenreihe geringfügig höher für frei bedienbare Touchflächen über den linken Buttons, auch mit Handy-Sicherheitsabstand.

Im Kiosk-Test zuerst die Größe und Details der Kunden sowie das vollständige Hintergrundbild auf dem iPhone prüfen. Danach normale Bestellungen, Pfandblockade und Hinweis. Schwierigkeit bleibt für diesen Darstellungsvergleich unverändert. Anschließend wie vereinbart Elfmetervorbereitung an der Auswechselbank.

## Vorherige Abnahme 0.96

Im Menü Kiosk-Test starten. Kunden sollen sichtbar hinter der Ausgabe ankommen und erst an ihrem Platz bestellen. Hinweis muss auch eine laufende Ankunft pausieren. Die obere Handanzeige und ihre Zusatzbuttons sind entfernt; gehaltene Gegenstände bleiben sichtbar und können zur Mülltonne gebracht werden.

Pfand bewusst liegen lassen: eine Flasche blockiert einen Tellerplatz, zwei blockieren zwei, drei alle drei. Flasche antippen und unten in eine freie Leergutkiste legen. Genau dieser Platz muss wieder benutzbar werden; bereits vorbereitetes Essen bleibt liegen. Volle Kisten nehmen nichts mehr an. So entsteht eine zusätzliche Organisationsaufgabe, bevor Garzeiten oder Kundengeduld verändert werden. Zeitwerte und bestehendes Drei-X-Limit bleiben wie 0.95.

Auf dem Handy richtige Proportionen ohne wiederholtes Hintergrundstück prüfen. Die komplette 16:9-Szene passt oberhalb der linken Buttons in die sichere Fläche, bei anderem Bildschirmformat mit dunklen Rändern. Tutorial und echtes Spiel verwenden denselben Renderer und dieselben Objektpositionen; drei leere Kisten und das Freiräumen eines Tellers werden vorgeführt.

Danach Schwierigkeit einschätzen: erst wenn das Pfandwegräumen weiter sehr leicht bleibt, gezielt Ankunftsabstand/Geduld abstimmen. Nicht gleichzeitig mehrere Zeitwerte verkürzen.

## Vorherige Abnahme 0.95

Menü → Kiosk-Test: nach dem Kreiden. Neue Runde mit eigener gesicherter Originaldatei wie 0.94. Kein separater Startbutton; Spielen im Tutorial startet direkt.

Ess-/Trinksound an jeder tatsächlichen Übergabe prüfen: gemischte Bestellung erst Essen/dann Getränk und umgekehrt. Bei Teller kiosk_customer_happy, bei Flasche kiosk_drink; kein zusätzliches Essgeräusch nur dafür, dass der Kunde vollständig fertig ist. Auch letzte Übergabe hörbar, generischer Erfolg weiterhin einmal.

Kisten etwas höher, volle linke Kisten etwas rechts, alle zugehörigen Treffflächen nachgeführt. Pappteller und getragener Teller noch fünf Prozent größer, Reihe links; Rückgabeflasche verdeckt den ersten Teller nicht. Beide aktualisierten Hintergrunddateien verwendet. Handy-Safe-Area und frei bedienbarer Kühlschrank bleiben erhalten.

Neue Schwierigkeit zuerst testen: ein verbranntes Wurst-Päckchen oder ein verbrannter Pommesbeutel gibt ein X. Zwei gemeinsam aufgelegte Würstchen zählen als eine Zubereitungsportion. Erneutes Aufnehmen/Zurücklegen derselben verbrannten Portion zählt nicht erneut. Gegangene Kunden und diese Fehler teilen sich das Limit von drei X. Garzeiten, 60 Sekunden Geduld, sieben Sekunden Ankunftsabstand und zehn Kunden in drei Minuten bleiben für diesen Vergleich gleich. Neues Verlustfenster nennt den miserablen Service und bietet erneuten Versuch an.

Chrissi, Florian und Lauro jetzt ebenfalls spielbar und als Gäste möglich. Im Menü sechs unterschiedliche fertige Figuren, im Kiosk jeweils fünf mögliche Gäste ohne die gewählte Figur. Simons acht Bilder sind bytegleich mit Lauro und deshalb vorerst nur in der Bildablage, nicht als eigene Figur freigeschaltet. Weitere Ordner erst bei vollständigen und eigenständigen Sprites aktivieren.

Nach dieser Abnahme als Nächstes Elfmetervorbereitung an der Auswechselbank gemäß PENALTY-PLAN.md, dann Finale und Gesamtdurchlauf. Neues FC-Wappen/snow_defrost für die spätere Szenenarbeit vorhanden; noch keine neue Tau-Mechanik oder Werte pro Spieler erfinden.
