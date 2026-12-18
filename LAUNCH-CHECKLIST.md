# Nach der Finale-Abnahme: Start und Veröffentlichung

Diese Punkte stammen aus der Nutzerplanung vom 16.12.2026 und sind ausdrücklich noch offen.

- [ ] Elfmeterschießen, Sprungdarstellung, Schwierigkeit und kompletten Finale-Ablauf auf dem echten Handy abnehmen.
- [ ] Finale Intro optisch und akustisch mit dem Nutzer fein abstimmen.
- [x] Individuelle Abschluss-Hintergründe integriert (0.104): Niederlage blau, Pokalsieg rot/gold. Variable Stats und Endstand weiter im Code.
- [x] Danach wirklich vor den bisherigen Spielbeginn springen: eigener Startbildschirm mit Titel „Mission FC Stadion“.
- [x] Neue Partie und Fortsetzen klar trennen; bestehende Spielstände erhalten.
- [x] Charakterwahl als Teil des Starts mit allen 20 fertigen Figuren, gut sichtbarer Vorschau und Bestätigung.
- [x] Aktive Spielzeit beim tatsächlichen Spielstart beginnen lassen, nicht beim Betrachten des Startmenüs.
- [x] Originales Nutzer-App-Icon in Webmanifest, Browser-Icon und Apple-Touch-Icon eingebunden (0.104), unveränderte 512×512-Vorlage.
- [ ] Vollständigen Durchlauf ab neuem Spielstand prüfen: Einführung, alle Pflichtaufgaben, Geldfluss, Finale, Niederlage/Wiederantritt, Sieg/Freispiel.
- [ ] Freispiel-Menü und Rückkehr zur Abschlusskarte abnehmen.
- [ ] Gesicherte Teststarts vor dem öffentlichen Adventstart nach Nutzerentscheidung aus dem normalen Startmenü nehmen.
- [ ] Abschließende Texte, Sounds, Ladeverhalten und iPhone-Sicherheitsabstände prüfen.

Das neue App-Icon kann als quadratische Masterdatei in 1024×1024 geliefert werden. Benötigte Exporte später: 192×192, 512×512 und Apple-Touch 180×180. Wichtige Motive mittig halten, damit runde und abgerundete Zuschnitte funktionieren.


Stand 0.110: Banden, zweilagiges Publikum, Finale-Uwe, Konfettikanonen/-regen und Story-Popup ueber dem Stadion sind integriert. Pokal-Originaltextur (96x128) noch offen. Danach die oben aufgefuehrte echte Handyabnahme und den eigentlichen Spielstart angehen.

Stand 0.111: Originalpokal integriert; keine offene Pflichttextur mehr fuer das Finale. Grosse Crowd, Schatten und teamfarbige Blenden umgesetzt. Optionaler Feinschliff (Netz-/Absprungreaktion) nur nach Nutzerentscheidung.

Stand 0.114: Neuer Startbildschirm mit originalem intro_icon/intro_text und rot-schwarzen Pixelstrahlen. Frueher Querformat-Hinweis. Alle 20 Weltfiguren in einer echten Touch-Scrollliste, grosse animierte Vorschau auf dem gelieferten player_select_background und originaler scroll.ogg. Erst eine bestaetigte neue Partie ersetzt den bestehenden Fortschritt; Fortsetzen und alte Spielstaende bleiben erhalten. Titel und Figurenauswahl zaehlen keine aktive Spielzeit. Die generellen Teststarts bleiben bis zur gesonderten Freigabe in den Einstellungen.

Das Elfmeterschiessen gilt nach Nutzerfeedback zu 0.113 vorerst als abgeschlossen. Der vollstaendige Enddurchlauf einer neuen Partie und die abschliessende echte iPhone-Abnahme bleiben fuer die Veroeffentlichung offen.

Stand 0.115: Leuchtendere abgestufte Startstrahlen, stabiles mittiges Wappen, Auswahl ueber die mittlere Listenzeile mit grauem Originalpfeil, angeschnittenen grossen Portraets und abgestuftem Fade. Name, Vorschau und Startbutton gemeinsam zentriert. Aktualisierte Originalfiguren und Scrollsound uebernommen.

- [ ] Nach Abnahme der Figurenauswahl: kurzes Intro, das Aufgaben, Stadionvorbereitung und das abschliessende Pokalfinale erklaert.

Stand 0.116: Originaler drehender Strahlenhintergrund mit Eckreserve und weichem Logo-Schein; gemeinsamer Weltschnee in beiden Startmenues; ambient_start als Menue-Musik mit Ausblenden beim Spielstart. Groesserer Auswahlpfeil, kuerzere Auswahlansicht und Mit diesem Spieler starten. Grosse Ortsbeschriftungen entfernt, Sammelaufgabe fuehrt bei Bedarf ueber beide Hofausgaenge, Trainingsstationen korrekt in der Tiefe sortiert und Dekokisten behalten ihre Groesse.

- [x] Minimap in 0.120 mit eigener Gesamt-/Innenansicht und benannten Orten ueberarbeitet (Ortsnamen stehen nicht mehr gross in der Welt).

Stand 0.117: Start bis zum Trainingsbeginn vom Nutzer grundsaetzlich abgenommen; nur intro_icon und Strahlenbild aktualisiert. Zentrale Aktionsmeldungen entfernt. Groessere Lauffigur, staerkere Beschleunigung und fester Soundrhythmus; Schussabschluss im Finale-Stil mit 85-Prozent-Tor. Neuer Anruf bei Joerg Rodewald ueber Post-it-Nummer und Originaltelefon. Schwierigeres Training und Telefon am echten Handy abnehmen.

Stand 0.118: Startmusik versucht sofortiges Autoplay; bei Browsersperre startet der erste Titeltipp oder Musik starten die Musik ohne Spielstart. Training wieder Kleintor ohne Keeper mit sichtbarer Schussfigur. Minimaltelefon schliesst beim erfolgreichen Hoererklick und zeigt sofort den renovierten Container. Gemeinsame Ergebniskarten mit eigenem Pixelrahmen, Taler-Zahlen wieder sichtbar. Aaron sitzt nach Training auf der Bank mit Naehedialog und hoeherer Stimme. iPhone-Erstton, Trainingsgefuehl, Telefonuebergang und NPC vor Ort abnehmen.

Stand 0.119: Aaron nur manuell; Pfandspiel erst nach Materialsortieren; Schluessel ab Beginn und Gegenstandsansicht zentriert. Finale-Anleitung nach VS-Startbutton mit laengerem Keeperteil, aufrufbarer Hilfe und gespeichertem Merkmal. Bis zu acht optionale Hintergrundfiguren mit wechselnden Wegen, Training, Beerpong und Paessen. Drei Original-PC-Icons verbunden, Audio-Standard 80/35 ohne Ueberschreiben eigener Einstellungen. Echte iPhone-Leistung mit voller NPC-Anzahl und subjektive Keeper-Verstaendlichkeit abnehmen. Originaler Ergebnisrahmen vom Nutzer steht noch aus, Zeichenvorgabe in GUI-TEXTURES.md.

Stand 0.120: Originale Erfolgs-/Fehlerpanels eingebaut. Minimap anklickbar, Erkundungsnebel, Gesamtkarte mit drei verbundenen Aussenbereichen, beschriftete Gebaeude, Standort und Auftrag, Zoom/Pan; drinnen eigene Containerkarte. NPC-Ankunft gestaffelt mit wechselnder Belegung, schnelleres Gehen, vollstaendige Laufrunden, Containerbesuche und Gespraeche; Randuebergaenge, korrigierte Standpose, groessere Baelle und entfernungsabhaengige Schritte/Ballkontakte. Echte iPhone-Abnahme fuer neue Karte und NPC-Klang bleibt offen. Container vom Nutzer ansonsten abgenommen. Naechster Bereich: Vereins-PC, dann Uwe-Texte nach Nutzerangabe.

Stand 0.121: Schlichte transparente Originaltextur-Karte ohne Werkzeugleiste, direkt verbundene Bereiche, weicher Nebel, Spieler-Sprite und gespiegelte environment-Tribuene. Pause auf Fortsetzen, Tonregler/Stumm, Titelbildschirm und Fortschritt reduziert. Z-Laeufe, normale NPC-Gehgeschwindigkeit, reservierte Aktivitaeten, kuerzere Gespraeche und Ballholen nach Stadion-Torschuessen. Kreiden-Erfolgston/Vignette und Torversatz korrigiert, sechs zusaetzliche Anleitung-Buttons entfernt. Browser-/Logiktests bestanden. Exakte zehn lokale Sprechblasen stehen noch aus; keine Ersatzmotive benutzt. Echte iPhone-Abnahme bleibt offen.

Stand 0.122: M-Karte, harter Minimap-Nebel und zwischengespeicherter Hintergrund, keine Neuzeichnung im Stillstand; grosse Karte unveraendert. Kreiden +5 einmalig. Exakter Geldmangelhinweis mit roter Vignette und Trainingspfeil erst nach Kaufversuch. Zehn originale Desktop-Sprechblasen uebernommen. Alle Uwe-Texte samt Ausloesern in UWE-DIALOGE.md zum Bearbeiten; Dialogaenderungen noch offen.
