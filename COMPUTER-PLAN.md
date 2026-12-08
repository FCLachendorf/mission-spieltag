# Vereins-PC und Winalachs

## Festgelegt

- Eigenständige neue Umsetzung. Der frühere KICKBET-Versuch ist keine Grundlage.
- Einstieg über den Computer auf dem Kühlschrank im restaurierten Container. Roter Schlüssel liegt getrennt auf der hinteren rechten Bank.
- Alte Monitoransicht mit zwei echten Bildebenen: blaue Desktopgrafik hinter der transparenten Öffnung des physischen Monitorrahmens.
- Klassischer Windows-Desktop mit Arbeitsplatz, Vereinsarchiv, Papierkorb und Winalachs. Dateien enthalten fiktive Vereinsnotizen, keine echten Systemdateien.
- Vereinsstärke wird über Sterne und ATT/MIT/DEF dargestellt. Spielinterne Werte, keine Übernahme echter FIFA-Daten. Wettbewerb und Risiko bleiben getrennt.
- Lila/blau für Champions League, orange für Europa League, grün für Liga.
- Fünf Begegnungen zur Auswahl; Mannschaften erhalten erkennbare Parodienamen aus einem größeren Pool der fünf großen Fußballländer.
- Später ein gemeinsamer Kombischein pro gewähltem Spiel mit einem Einsatz. Alle gewählten Bedingungen müssen eintreten. Quote für die gemeinsame Wahrscheinlichkeit, keine naive Multiplikation abhängiger Einzelquoten.
- Simulation später 25 Sekunden erste Halbzeit, drei Sekunden Pause, 25 Sekunden zweite Halbzeit. Spielfeld, Ticker, Tore und Statistiken gehören zu demselben Spielablauf.
- Optionales Taler-Spiel. Gewinne können Ausbauten erleichtern, Verluste können zusätzliche Trainingsrunden nötig machen. Drei weitere Trainingstreffer bringen 15 Taler; dieser Rückweg bleibt kostenlos zugänglich.

## Stand 0.63: mehrere Fenster und Hymnen-CD

Stabile, verstreute Desktop-Icons lassen sich verschieben. Mehrere Fenster können offen bleiben, über ihre Titelleisten verschoben, einzeln minimiert und wiederhergestellt werden. Arbeitsplatz, Archiv und Dokumente starten kleiner; Winalachs nutzt zunächst die ganze Bildschirmfläche. Die Taskleiste zeigt ausschließlich App-Icons. Fenster, Iconpositionen und aktive Auswahl bleiben gespeichert; alte Einzel-Fenster-Spielstände werden migriert.

Fünf direkt sichtbare Karten ersetzen die Auswahlliste: drei nationale Ligaspiele, eine Champions-League- und eine Europa-League-Begegnung. Andere Spiele wechselt den Spielplan durch sechs nationale Ligen. Kein Verein wird auf demselben Spielplan doppelt angesetzt. Jede Karte öffnet den Vergleich mit Sternen und ATT/MIT/DEF. Die Kennzeichnung Offen/Tendenz/Favorit beschreibt die relative Mannschaftsstärke, nicht die Gewinnchance eines späteren Wettscheins. Markenfarbe #DE0F08.

Die CD öffnet die bereitgestellte Vereinshymne. Manuelles Starten, Pause, Stop, Zeitposition und Lautstärke; minimiert läuft die Musik weiter, beim Schließen des Players oder Verlassen des PCs pausiert sie. Nach Neuladen bleibt sie pausiert. Die MP3-Quelle wurde für das Web in eine kleinere Ogg/Opus-Datei umgewandelt; Laden erst beim Öffnen des Players. TXT- und CD-Icons sind eingebaut.

Vor dem Upload wurden 271 Quelltexturen nach Inhalt geprüft: Monitorrahmen und Pfandhintergrund waren erneut verändert und sind übernommen. Das Verfahren ist in ASSET-WORKFLOW.md festgehalten.

Diese Stufe bleibt die Desktop-/Teamvergleichsabnahme. Einsätze, Kombischein und Simulation folgen.

## Stand 0.62: klassischer Windows-Look und rechteckige Öffnung

Neue rechteckige desktop_overlay.png übernommen. Der Desktop-Hintergrund füllt die erkannte transparente Monitoröffnung. Die eigentliche Bedienfläche liegt im größten vollständig transparenten inneren Rechteck, sodass teilweise deckende Randpixel keine Buttons oder Beschriftungen verdecken. Schrift und Oberfläche haben keine künstliche Eckenrundung mehr.

Die neue Referenz bestimmt einen Windows-95/98-artigen Look: graue erhabene/versenkte Kanten, flache dunkelblaue Titelleisten, graue Start-/Taskleiste, eckige Fenster und Pixelschrift. Bestehende Icongrafiken bleiben unverändert. Beschriftungen der Desktop-Icons bekommen ausreichend breite Zellen. Winalachs nutzt dazu passende helle graue Vergleichsfelder mit sichtbaren Sternen und ATT/MIT/DEF.

Namensrichtung anhand der Nutzerbeispiele festgelegt. In den fünf sichtbaren Begegnungen kommen FC Bayern Müsli, Bierussia Dosenmund, SC Freibad, Bayer 04 Leverkuchen, Hangover 96 und Energie Kopfnuss vor. Weitere Parodien bleiben näher am Vereinsnamen, etwa Real Matratze, Paris Sauf-Germain und Inter Maulhalten. Paris Saint-Gurken ist entfernt. Bestehende Begegnungs-IDs werden, soweit weiterhin vorhanden, erhalten; sonst fällt die gespeicherte Auswahl auf die erste Begegnung zurück.

Diese Stufe bleibt die Desktop-/Teamvergleichsabnahme. Kombischein und Simulation folgen nach der visuellen Abnahme.

## Stand 0.61: erste abnehmbare Stufe (historisch)

Sechs gelieferte PNGs unverändert kopiert. Die während der Arbeit aktualisierte Overlay-Datei ist übernommen. Ihre transparente Öffnung wird aus dem größten innen liegenden Alpha-Bereich erkannt, einschließlich späterer Form-/Größenänderungen. Desktopfläche und Monitorbild werden gemeinsam proportional positioniert; der Hintergrund behält sein Seitenverhältnis und wird bei Bedarf beschnitten.

Gesamtansicht zeigt Monitor und Tastatur; Nahansicht zeigt den Bildschirm mit sichtbarem Rand. Auf niedrigen Mobilansichten startet die Nahansicht. Die Schaltfläche wechselt beide Ansichten. Bedienelemente bleiben innerhalb sicherer Displayränder.

Desktop: einfacher Klick/Touch öffnet, Startmenü, Vereinsordner und lesbare Textdateien. Fenster schließen, minimieren, über die Taskleiste wiederherstellen und vergrößern. Fenster, Ansicht und gewählte Begegnung bleiben gespeichert. PC-Oberfläche ist gegen die globale Spiel-GUI gekapselt; Weltsteuerung und Uwe-Anrufe sind währenddessen gesperrt.

Winalachs öffnet zunächst den Teamvergleich: fünf auswählbare Begegnungen, Sterne mit halben Sternen, ATT/MIT/DEF und Wettbewerbsfarben. Werte und Teamliste sind der neue eigene Datenbestand. In dieser Stufe gibt es noch keinen Wettschein, keine Simulation und keine Geldbuchung. Die angezeigte Kasse stammt aus dem eigentlichen Spiel.

## Nächste Stufen

1. Monitor/Icons/Fenster und Teamvergleich auf Mobilgerät und PC abnehmen.
2. Schein mit Spielausgang, Toranzahl und beide treffen, zunächst bis zu drei kompatiblen Bedingungen. Einsatz, Gesamtquote und mögliche Auszahlung klar anzeigen, Einsatz erst beim Bestätigen buchen.
3. Neue Simulationslogik mit zusammenhängenden Szenen, plausiblen Zahlen und Live-Ticker. Feste Spielereignisse bei Bestätigung speichern; Schließen/Neuladen darf weder Verlust umgehen noch Auszahlung doppeln. Timer bei geschlossenem PC/verstecktem Tab pausieren und dieselbe Begegnung fortsetzen.
4. Geldbalance und ganze Story prüfen. Weitere Apps wie Plinko, Mines oder Coinflip erst danach.
5. Container-Tutorials nach Fertigstellung des Computers, nach TUTORIAL-PLAN.md.

## Texturen

| Datei unter assets/minigames/computer | Originalgröße | Einsatz |
| --- | --- | --- |
| desktop_background.png | 240×180 | Unverzerrter blauer Desktop hinter dem Rahmen |
| desktop_overlay.png | 320×180 | Physischer Monitor mit transparenter Öffnung; aktualisierte Fassung |
| icon_folder.png | 64×64 | Vereinsarchiv und Ordner |
| icon_pc.png | 64×64 | Arbeitsplatz |
| icon_recycle_bin.png | 64×64 | Papierkorb |
| icon_winalachs.png | 67×64 | Rotes W für Desktop, Fenster und App |

Der aktuell verwendete Rahmen ist die nachträglich rechteckig gemachte Fassung. Transparenter Bildbereich und sichere rechteckige Bedienfläche werden aus den tatsächlichen Alphawerten bestimmt. Für diese Desktop-Stufe fehlen keine weiteren Grafiken. Spätere Vereinswappen/Spielansicht erst mit dem nächsten Schritt konkret abstimmen.
