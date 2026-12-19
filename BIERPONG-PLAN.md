# Bierpong am dekorierten Containerhof

Stand 0.128: spielbares optionales Minispiel. Zugang an der rechten Seite des vorhandenen Welttisches nach aufgebauter Weihnachtsdeko. Kein Taler-Einsatz, keine neuen Pflichtaufgaben und keine Aenderung bestehender Belohnungen.

## Ablauf

Gegner aus den vorhandenen Spielfiguren waehlen; das eigene Gesicht steht nicht zur Auswahl. Die Gesichter sind kosmetisch, alle Gegner verwenden dieselbe KI. Die Liste laesst sich mit dem Finger horizontal schieben. Ein normaler kurzer Tipp waehlt, eine Wischbewegung waehlt nicht versehentlich einen Spieler.

Sechs rote und sechs blaue Becher (3-2-1). Mensch und Bot werfen abwechselnd. Wer die gegnerischen Becher zuerst entfernt, gewinnt. Gemeinsames vorhandenes Erfolgs-/Fehlschlagfenster mit Noch eine Runde und Zum Vereinsgelaende.

Ball beruehren, in Wurfrichtung wischen, loslassen. Die Laenge bestimmt die Kraft und die seitliche Bewegung die Richtung. Kleine Beruehrungen und abgebrochene Gesten werfen nicht. Beim Zielen helfen ein kleiner Landering und eine kurze gestrichelte Richtungslinie. Maus funktioniert mit derselben Geste. Die Berechnung verwendet relative Bildschirmmasse, keine Geraetepixel oder zufaellig nachtraeglich bestimmten Treffer.

Eine feste Kamera vom roten zum blauen Ende nutzt die gelieferte Tischtextur komplett. Keine neuen Titelboxen oder zusaetzlichen Panels im Spielfeld. Gesichter und Becherzahlen am Rand, Verlassen unten links, kurze Hinweise unten mittig. Hintergrund ist die eingefrorene vorhandene Vereinsumgebung, ohne zusaetzliche Illustration. Welt und NPCs pausieren im Minispiel; Welt-/Minimaprendering laeuft dahinter nicht weiter.

## Physik und Speichern

Tischkoordinaten plus Hoehe werden perspektivisch abgebildet. Feste 1/120-Sekunden-Schritte, Schwerkraft, Energieverlust bei Tisch-/Randkontakt, Becherwand-Kollision, Ball-/Becherschatten und Verdeckung beim Versinken. Ein Treffer entsteht nur beim passenden absteigenden Durchqueren der Becheroeffnung. Der Bot verwendet dieselbe Physik und Zielstreuung.

Ausgewaehlter Gegner, Becher, Wurfphase, Ballposition/Geschwindigkeit und Zug werden im bestehenden lokalen Spielstand gespeichert. Verlassen pausiert die Runde; Wiederkommen oder Neuladen setzt sie fort. Ins Hochformat drehen und versteckte Browserseiten pausieren ohne Ballfortschritt; Rueckkehr ins Querformat passt das Canvas neu an. Keine neue Anmeldung oder eigener Speicherbereich.

## Uebernommene Originale

Gezielt vier neue Dateien aus dem Desktop-Assetordner bytegenau uebernommen, keine Quelldatei veraendert:

| Datei unter assets/minigames/beerpong | Masse |
| --- | --- |
| table_red_view.png | 320x240 |
| cup_red.png | 32x40 |
| cup_blue.png | 32x40 |
| pingpong_ball.png | 16x16 |

Der vorhandene 204x72-Welttisch bleibt unveraendert. Portraetrahmen, Schriften, Buttons und Ergebnis-Panels stammen aus dem bestehenden Spiel. Vorhandenes UI-Klicken fuer leise Kontakte und Woosh fuer Wuerfe; eigene Tisch-/Becherrand-/Treffertoene waeren spaeter austauschbar.

## Pruefung

Zwoelf gezielte Wuerfe in beide Richtungen, 20/30/60/120 FPS, Rand-/Tisch-/Becherwandkontakte, normalisierte Touchgesten, unterbrochene Flugphase und komplette Partie ohne Doppelzaehlung. Echter isolierter Chromium-Browser mit 667x375, 844x390 und 1920x1080: Gegnerliste, antippbare Buttons, Touch- und Mauswurf, Treffer, Ergebnis, Abbruch, Rueckkehr, Neuladen und Drehung. Taler unveraendert. Echte iPhone-Safari-Spielabnahme fuer Wurfgefuehl bleibt offen.
