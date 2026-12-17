# Elfmeterschiessen - Stand 0.108

Der erste Szenen- und Mechanikumbau ist eingebaut. Eigene Schuesse behalten den bekannten Trainingsablauf: Richtung stoppen, Hoehe stoppen, Kraftbereich verfolgen. Das interne 3x3-Raster fuer den gegnerischen Keeper ist unsichtbar; er deckt genau eines der neun Felder ab. Die Anzeigenwerte der Spieler haben weiterhin keinen Einfluss auf die Physik.

Beim Halten erscheinen sechs Felder (3 Spalten, 2 Hoehen). Vor dem gegnerischen Anlauf waehlen, beliebig korrigieren und mit Bereit bestaetigen. Ohne Auswahl ist Bereit gesperrt. Kein Zeitdruck bei der Vorabwahl, keine nachtraegliche Anpassung des gegnerischen Plans. Am PC sind auch 1-6 und Enter moeglich.

Die Szene verwendet vorhandenen Rasen, das Originaltor und Originalfiguren. Perspektivische Linien und Bodenstreifen, gemeinsamer Bodenanker fuer Torpfosten/Torlinie/Keeper, groesserer Schuetze nahe der Kamera und kleiner werdende Figur beim 700-ms-Anlauf. Der Ball liegt hinter der Vordergrundfigur. Keeper haben eine kurze Bereitschaftsphase, beschleunigtes Ausstrecken und Fangkontaktanker fuer vorhandene Seiten-/Hoch-/Tiefposen. Ohne gezeichnete Zwischen- und Landebilder bleibt dies eine Bewegung aus vorhandenen Posen; die optische Abnahme erfolgt als naechster Schritt am echten Geraet.

## Ton ist eingebaut

crowd_loop wird ab dem Finale-Intro ueber 2,5 Sekunden eingeblendet. Beim Starten der Partie laeuft derselbe Loop weiter. Jubel bei FC-Tor/Parade, Raunen bei Fehlschuss/Gegentor; Handschuhkontakt und Anpfiff verwenden die neuen Originaldateien. Verlassen blendet in 350 ms aus. Verborgener Tab und Geraeuschregler werden respektiert. Der gelieferte Loop ist rund acht Sekunden lang; eine laengere Aufnahme ist derzeit keine Voraussetzung.

Beim letzten richtigen Heizungskabel beginnen generator_start und Erfolgspopup unmittelbar zusammen. Der rund sechs Sekunden lange Sound darf unter dem Popup weiterlaufen.

Alte gespeicherte 15-Feld-Partien werden unter Erhalt von Toren, Schussplan, Aufstellung und bezahltem Antritt in 9/6-Felder umgerechnet. Neue Spielstaende kennzeichnen das Raster ausdruecklich. Abschlusskarte, Wiederantritt, Sudden Death und Freeplay bleiben erhalten.

## Naechster Beitrag: Publikumsgrafik

Zuerst crowd_idle_1.png in 320x64 Pixeln, transparent, zwei versetzte Zuschauerreihen mit Winterkleidung und rot/schwarzen Details. Keine Torpfosten, kein Netz und keinen Boden einzeichnen. Im Spiel fuer 640x128 Pixel hinter dem Tor vorgesehen. Die bestehende Figurengruppe ist eine Zwischenloesung.

Optional danach crowd_idle_2.png und crowd_cheer.png mit exakt gleicher Leinwand und unveraenderten Fusspositionen. Details siehe PENALTY-TEXTURES.md. Weitere Sounds werden momentan nicht benoetigt. Schuss- und Landeposen erst nach gemeinsamer visueller Abnahme des neuen Ablaufs zeichnen.
