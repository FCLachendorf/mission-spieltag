# Bierpong am dekorierten Containerhof

Stand 0.129: spielbares optionales Minispiel. Zugang an der rechten Seite des vorhandenen Welttisches nach aufgebauter Weihnachtsdeko. Kein Taler-Einsatz, keine neuen Pflichtaufgaben und keine Aenderung bestehender Belohnungen.

## Ablauf

Gegner aus den vorhandenen Spielfiguren waehlen; das eigene Gesicht steht nicht zur Auswahl. Die Gegner sind nach fuenf Stufen sortiert: Blindfisch (20 %), Kreisklasse (40 %), Becherjaeger (60 %), Scharfschuetze (75 %) und Pong-Gott (90 %). Die Zuordnung folgt Simons Liste. Die mittlere Person unter dem gelieferten Abwaertspfeil ist ausgewaehlt; Tippen, horizontales Ziehen und Pfeiltasten zentrieren die Liste. Fuenf Portraets bleiben klar sichtbar, weitere Nachbarn blenden abgestuft aus. Bereits besiegte Gegner tragen das vorhandene status_success-Symbol.

Sechs rote und sechs blaue Becher (3-2-1). Mensch und Bot werfen abwechselnd. Wer die gegnerischen Becher zuerst entfernt, gewinnt. Gemeinsames vorhandenes Erfolgs-/Fehlschlagfenster mit Noch eine Runde und Zum Vereinsgelaende.

Ball beruehren, in Wurfrichtung wischen, loslassen. Die Laenge bestimmt die Kraft und die seitliche Bewegung die Richtung. Kleine Beruehrungen und abgebrochene Gesten werfen nicht. Nach mehr als sechs Pixeln Ziehen bleiben 1,5 aktive Sekunden zum Zielen; danach wird automatisch geworfen. Bei ungueltiger Richtung verstreicht der Wurf. Eine Anleitung neben Verlassen ist ausschliesslich optional und pausiert die Runde. Beim Zielen helfen ein kleiner Landering und eine kurze gestrichelte Richtungslinie. Maus funktioniert mit derselben Geste. Die Berechnung verwendet relative Bildschirmmasse, keine Geraetepixel oder zufaellig nachtraeglich bestimmten Treffer.

Eine feste Kamera vom roten zum blauen Ende nutzt die gelieferte Tischtextur komplett. Keine neuen Titelboxen oder zusaetzlichen Panels im Spielfeld. Gesichter und Becherzahlen am Rand, Verlassen unten links, kurze Hinweise unten mittig. Hintergrund ist die eingefrorene vorhandene Vereinsumgebung, ohne zusaetzliche Illustration. Welt und NPCs pausieren im Minispiel; Welt-/Minimaprendering laeuft dahinter nicht weiter.

## Aufsetzer und Siege

Aufsetzer-Schalter vor dem Wurf. Die Fluggeschwindigkeit wird fuer einen echten Tischkontakt mit Energieverlust berechnet. Nur ein tatsaechlich nach Tischkontakt eingetauchter Ball gibt einen Bonus. Nach dem Versinken kann ein weiterer lebender gegnerischer Becher angetippt werden. Diese Auswahl ist gespeichert; der letzte Becher beendet die Partie direkt ohne unmoegliche Bonuswahl. Keine neue Taler-Belohnung.

Siege sind pro Gegner dauerhaft im bestehenden Spielstand gespeichert. Alle 19 jeweils auswaehlbaren Gegner besiegt: Ultimativer Bierpong-Gott. Die eigene Spielfigur bleibt ausgeschlossen. Das Abzeichen bleibt nach Erreichen erhalten und erscheint auch auf erneut geoeffneten frueheren Abschlusskarten.

## Physik und Speichern

Tischkoordinaten plus Hoehe werden perspektivisch abgebildet. Feste 1/120-Sekunden-Schritte, Schwerkraft, Energieverlust bei Tisch-/Randkontakt, Becherwand-Kollision, Ball-/Becherschatten und Verdeckung beim Versinken. Ein Treffer entsteht nur beim passenden absteigenden Durchqueren der Becheroeffnung. Der Bot plant vor dem Wurf entsprechend seiner Stufenquote ein gutes Ziel oder einen Fehlschuss. Danach entscheidet dieselbe Flugbahn- und Kollisionsberechnung wie beim Menschen. Die Quote wird nicht nachtraeglich ueber das sichtbare Resultat gelegt.

Ausgewaehlter Gegner, Becher, Wurfphase, Ballposition/Geschwindigkeit und Zug werden im bestehenden lokalen Spielstand gespeichert. Verlassen pausiert die Runde; Wiederkommen oder Neuladen setzt sie fort. Ins Hochformat drehen und versteckte Browserseiten pausieren ohne Ballfortschritt; Rueckkehr ins Querformat passt das Canvas neu an. Keine neue Anmeldung oder eigener Speicherbereich.

## Uebernommene Originale

Gezielt vier neue Dateien aus dem Desktop-Assetordner bytegenau uebernommen, keine Quelldatei veraendert:

| Datei unter assets/minigames/beerpong | Masse |
| --- | --- |
| table_red_view.png | 320x240 |
| cup_red.png | 32x40 |
| cup_blue.png | 32x40 |
| pingpong_ball.png | 16x16 |

Der vorhandene 204x72-Welttisch bleibt unveraendert. Portraetrahmen, Schriften, Buttons und Ergebnis-Panels stammen aus dem bestehenden Spiel. Neue Originale pong_bounce.ogg, pong_cup.ogg und gui/selection_arrow_down.png gezielt per SHA-256 abgeglichen und bytegenau uebernommen. Eigene Tischkontakte sowie Becherrand/Treffer nutzen diese Sounds; Woosh bleibt fuer Wuerfe.

## Pruefung

Zwoelf gezielte Wuerfe in beide Richtungen, 20/30/60/120 FPS, Rand-/Tisch-/Becherwandkontakte, normalisierte Touchgesten, unterbrochene Flugphase und komplette Partie ohne Doppelzaehlung. Echter isolierter Chromium-Browser mit 667x375, 844x390 und 1920x1080: Gegnerliste, antippbare Buttons, Touch- und Mauswurf, Treffer, Ergebnis, Abbruch, Rueckkehr, Neuladen und Drehung. Taler unveraendert. Echte iPhone-Safari-Spielabnahme fuer Wurfgefuehl bleibt offen.

## Erweiterungen in 0.129

ResizeObserver, stabile Messung nach zwei Animationsframes, Canvas-Transform pro Zeichnung und Viewport-Abgleich verhindern eine bleibende Streckung nach Drehung. Hochformat, Hintergrund und optionale Anleitung pausieren; eine unterbrochene Zielgeste wird verworfen.

Nach dem ersten mobilen Titel-Start erscheint ein ueberspringbarer Hinweis im vorhandenen GUI fuer iPhone/Safari bzw. Android/Chrome. Einmaliges Bestaetigen wird lokal gemerkt; bereits als Web-App gestartet und Desktop ueberspringen den Hinweis. Keine Installationspflicht oder Offline-Zusage.

Story-PNG wird vor dem Buttonklick vorbereitet. Mobil oeffnet Speichern das native Teilen-Menue mit einer PNG-Datei; das Betriebssystem stellt die Foto-/Galerie-Aktionen bereit. Ohne Dateiteilen erscheint das Bild zum langen Beruehren innerhalb des Spiels. Desktop hat einen PNG-Download. Android bietet je nach Geraet andere Share-Ziele; direktes lautloses Schreiben nach Fotos ist keine Browserfunktion.

Pruefung 0.129: 3.000 Botwuerfe pro Stufe, 48 gezielte Aufsetzer ueber alle Becherpositionen/beide Seiten/vier Frameraten, gespeicherte Bonuswahl, letzter Becher, ungueltige Speicherstaende und Sieglisten. Isolierter Browser: Zentrierung/Gradient, echte Touch-/Mauswuerfe, Ablauf der 1,5 Sekunden ohne Doppelwurf, Aufsetzerwahl, Tutorialpause, wiederholte Rotation/Pixelverhaeltnis, Siege/Abzeichen nach Neuladen und aktualisierte alte Storykarte. Native Share-API mit vorbereiteter PNG und aktiver Button-Geste getestet; Betriebssystem-Sheet selbst benoetigt echten iPhone-/Android-Gegencheck.
