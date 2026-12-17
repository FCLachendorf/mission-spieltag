# Elfmeterschiessen - Stand 0.109

Der erste Szenen- und Mechanikumbau ist eingebaut. Eigene Schuesse behalten den bekannten Trainingsablauf: Richtung stoppen, Hoehe stoppen, Kraftbereich verfolgen. Das interne 3x3-Raster fuer den gegnerischen Keeper ist unsichtbar; er deckt genau eines der neun Felder ab. Die Anzeigenwerte der Spieler haben weiterhin keinen Einfluss auf die Physik.

Beim Halten erscheinen sechs Felder (3 Spalten, 2 Hoehen). Nach dem Pfiff bleiben vier Sekunden zum Waehlen und Korrigieren. Danach beginnt der Anlauf automatisch; ohne Auswahl springt der Keeper nicht. Es gibt keinen Bereit-Button mehr. Der gegnerische Plan wird nicht nachtraeglich angepasst. Am PC waehlen auch die Tasten 1-6; Enter verkuerzt die Frist nicht. Verborgene Tabs pausieren das Zeitfenster.

Die Szene verwendet vorhandenen Rasen, das Originaltor und Originalfiguren. Perspektivische Linien und Bodenstreifen, gemeinsamer Bodenanker fuer Torpfosten/Torlinie/Keeper, groesserer Schuetze nahe der Kamera und kleiner werdende Figur beim 700-ms-Anlauf. Der Ball liegt hinter der Vordergrundfigur. Keeper sind um 10 Prozent kleiner. Bereitschaft, Streckung zum Ball, Drehung und 480-ms-Fall bis auf den Rasen nutzen die vorhandenen Originalposen. Der Bodenanker wird aus der sichtbaren Pixelkontur berechnet, nicht aus dem transparenten Bildrechteck. Gehaltene Baelle folgen der Hand auch beim Fallen. Nach dem Aufprall laufen eine kurze Ergebnisphase und ein weicher Szenenwechsel automatisch; kein Rollenwechsel-Button. Neue Zwischenbilder koennen die Darstellung spaeter weiter verbessern.

## Ton ist eingebaut

crowd_loop wird ab dem Finale-Intro ueber 2,5 Sekunden eingeblendet. Beim Starten der Partie laeuft derselbe Loop weiter. Jubel bei FC-Tor/Parade, Raunen bei Fehlschuss/Gegentor; Handschuhkontakt und Anpfiff verwenden die neuen Originaldateien. Verlassen blendet in 350 ms aus. Verborgener Tab und Geraeuschregler werden respektiert. Der gelieferte Loop ist rund acht Sekunden lang; eine laengere Aufnahme ist derzeit keine Voraussetzung.

Beim letzten richtigen Heizungskabel beginnen generator_start und Erfolgspopup unmittelbar zusammen. Der rund sechs Sekunden lange Sound darf unter dem Popup weiterlaufen.

Alte gespeicherte 15-Feld-Partien werden unter Erhalt von Toren, Schussplan, Aufstellung und bezahltem Antritt in 9/6-Felder umgerechnet. Neue Spielstaende kennzeichnen das Raster ausdruecklich. Abschlusskarte, Wiederantritt, Sudden Death und Freeplay bleiben erhalten.

## Naechster Beitrag: Publikumsgrafik

Zuerst crowd_idle_1.png in 320x64 Pixeln, transparent, zwei versetzte Zuschauerreihen mit Winterkleidung und rot/schwarzen Details. Keine Torpfosten, kein Netz und keinen Boden einzeichnen. Im Spiel fuer 640x128 Pixel hinter dem Tor vorgesehen. Die bestehende Figurengruppe ist eine Zwischenloesung.

Optional danach crowd_idle_2.png und crowd_cheer.png mit exakt gleicher Leinwand und unveraenderten Fusspositionen. Details siehe PENALTY-TEXTURES.md. Weitere Sounds werden momentan nicht benoetigt. Schuss- und Landeposen erst nach gemeinsamer visueller Abnahme des neuen Ablaufs zeichnen.


Seit 0.109: zentrale Anzeige mit Originalwappen, FCL/TRS, Toren und je fuenf Schussfeldern. Gruen bedeutet Tor, Rot vergeben, leere Felder offen. In Sudden Death wird jeweils der aktuelle Fuenferblock gezeigt. Der sichtbare Zaehler wartet bei eigenen Schuessen bis zum Ballkontakt; kein vorweggenommenes Ergebnis. Spielername, doppelte Hinweisstreifen und Zurueck sind entfernt. Escape und programmatisches Verlassen koennen die laufende Partie nicht abbrechen; Browser-Neuladen kann sie weiterhin fortsetzen. Schusssteuerung und Kraftanzeige entsprechen dem Training, das interne 3x3-Raster bleibt unsichtbar.

Die Platzlinien enden an der Torlinie. Kleiner Torraum und groesserer Strafraum liegen vor dem Tor und sind breiter als die Toroeffnung. Keine Linie laeuft in den Zuschauerbereich. Crowd bleibt bis zur naechsten ausdruecklichen Assetlieferung unveraendert.
