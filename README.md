## Test 0.43 - Material-Sortierpuzzle und neue Container-Einrichtung

Das einzelne Aufheben und Einsortieren der sechs Gegenstaende wird durch ein eigenes Goods-Sort-artiges Regalspiel ersetzt. Vier eigene Regaltexturen bilden zwoelf Dreierfaecher. Fuenf Materialarten sind je sechsmal vorhanden; zwei Faecher beginnen leer. Drei gleiche Gegenstaende in einem Fach werden einsortiert und geben dessen Plaetze frei. Bedienung per Ziehen oder Antippen von Gegenstand und freiem Platz; Tastaturfokus/Enter bleiben moeglich. Ungueltige oder abgebrochene Zuege veraendern keine Gegenstaende. Rueckgaengig, neue Runde, manueller Hinweis und ein Hinweis nach vier Sekunden Inaktivitaet helfen ohne automatisch zu spielen. Fuer diese kurze Story-Aufgabe gibt es keinen Zeitdruck.

Die reine Engine in goods-sort-engine.js validiert Mengen, Spielstaende und Zuege und erzeugt loesbare Startaufstellungen mit zwei Pufferfaechern. Eine nachvollziehbare Zugfolge laesst sich fuer Hinweise berechnen. goods-sort-ui.js stellt die eigene Regal- und Gegenstandsgrafik bildschirmfuellend dar; Querformat mit vier Regalen nebeneinander, Hochformat mit zwei mal zwei. Die Welt und Uwe-Unterbrechungen bleiben waehrenddessen pausiert. Laufende Puzzle werden bei jedem Zug gespeichert und nach erneutem Betreten fortgesetzt. Ein erster Abschluss setzt den bisherigen sorted-Fortschritt vollstaendig und vergibt die bisherigen 20 Taler genau einmal; danach wird Training wie zuvor freigeschaltet. Wiederholungen am Regal vergeben keine weiteren Taler. Bereits fertig sortierte alte Spielstaende bleiben fertig; alte getragene Sortiergegenstaende werden wieder Teil des Materialvorrats. Die sechs gefundenen Sachen liegen vor dem Start gesammelt bei den Regalen; danach erscheinen die gefuellten Regalboeden.

Neue props/fridge.png links im Treffpunkt als spaetere PC-Abstellflaeche, daneben props/heating.png mit props/window.png darueber. Der Kistenstapel steht rechts daneben; Boden-Fussabdruecke und Schlagschatten sind angepasst. computer_table.png ist als gelieferte Datei uebernommen, aber gemaess Wunsch wird fuer den geplanten PC der Kuehlschrank verwendet. Es wird noch keine PC-Funktion erfunden.

Materialboden verwendet die drei vorhandenen Dateien in einer festen Mischung, ohne Zufall pro Laufbild. container_floor_storage_1.png ist pixelgleich zur Grundgrafik, _2.png unterscheidet sich an 168 Pixeln; derzeit entstehen damit zwei verschiedene Optiken. Die drei Dateipfade werden gleichmaessig beruecksichtigt. Sein Muster wurde gegenueber 0.42 nochmals um 22 Prozent vergroessert (Faktor 1,4884 zur Originalgrafik); der Holzboden nochmals um 15 Prozent (Faktor 1,2765). Der Treffpunkt ist rund 5 Prozent schmaler: 414 statt 436 Weltpixel, rechte Wand und rechte Einrichtung entsprechend verschoben. Pfandkisten am Boden im Container wie in der Skizze um 30 Prozent vergroessert. Die Figur bleibt innen 8 Prozent groesser als draussen. Sechs neue PNGs sind unveraendert uebernommen.

Pruefung: 150 verschiedene Startaufstellungen geloest; zwei Pufferfaecher, Mengenbilanz, ungueltige Zuege, Rueckgaengig, Hinweise, gespeicherte Runden und korrupte Speicherstaende geprueft. Bestehende Regressionen fuer Laufwege, Kollisionen, Kisten, Spielstaende, Kiosk, Training und Pokalfinale bestanden. Neue Integration prueft Pausieren der Welt, Zwischenstand/Fortsetzen, Story-Abschluss, einmalige Belohnung, abgeschlossene Altstaende, Bodenvarianten, Objektkollisionen und die vergroesserten Pfandkisten. Chrome bei 1280x720, 844x390, 640x360 und 390x844 mit nativen Maus-/Touch-Eingaben: Ziehen, ungueltiges Ablegen, Touch-Abbruch, Antippen, Rueckgaengig, Fortsetzen und Hinweise; Abschluss und Wiederholung ohne Taler-Farming. Touchflaechen mindestens rund 44 Pixel breit im kleinsten getesteten Querformat. Kein physischer Handytest.

Das Pfand-Minispiel und die spaetere PC-Funktion folgen auf Grundlage der weiteren Entwuerfe des Nutzers.

## Test 0.42 - Kompakter Container mit ungleichen Raeumen

Gemeinsames ROOM-Layout fuer Darstellung, Kollision, Ein-/Ausgangsaktionen, Spawnpunkte, Kamera, Minimap und Erkundung. Die Trennwand liegt jetzt bei x358 statt x430: Materialboden 260 Weltpixel breit, Treffpunkt 436. Begehbare Bodentiefe von 437 auf 327 Weltpixel verkuerzt, vordere Wand y480 statt y590. Regale, lose Sortiergegenstaende, Pfandkisten, Ablageaktion und beide Tueren sind an den kleineren Materialraum angepasst. Beim Betreten werden gueltige neue Positionen verwendet. Bestehende Spielstaende behalten ihre Fortschritte und werden nach Innenraum-Speicherung wie bisher draussen fortgesetzt.

Sitzbank um 15 Prozent verkleinert und weiterhin rechts an der Wand verankert; Tisch etwas hoeher angeordnet und Sammelheft mitversetzt. Dekokisten auf 45,6 statt 38 Weltpixel vergroessert (20 Prozent), getragene Kiste entsprechend auf 40,8. Stapel-Hoehenabstand, Schatten und Sperrflaeche folgen der neuen Groesse; nur die oberste Box bleibt entnehmbar.

Materialboden mit Faktor 1,22 (39,04 Weltpixel pro 32er-Grafik), Treffpunktboden mit Faktor 1,11 (35,52). Tilegrenzen werden beim Aufbau auf ganze Pixel gerundet, sodass keine offenen Zwischenraeume durch Bruchkoordinaten entstehen. Die Original-PNGs bleiben unveraendert.

Die Trennwand laeuft optisch ueber den mittleren Durchgang weiter: eine zwischengespeicherte Wandfortsetzung mit 28 Prozent Deckkraft, bei naher Figur 16 Prozent. Sie wird vor der Figur gezeichnet, ist aber keine Sperrflaeche. Die angrenzenden massiven Wandabschnitte pruefen dagegen den elliptischen Fussabdruck der Figur. Beide Aussenraumtueren und der Durchgang bleiben erreichbar. Die Minimap zeigt die neue Raumaufteilung und die durchlaessige Wandpassage.

Pruefung: bestehende Regressionen fuer Laufwege, Moebel, Sortieren, Kisten, Spielstaende und Minispiele bestanden. Wegsuche von beiden neuen Eingangspunkten zu allen Innenaktionen, Regalen und losen Gegenstaenden; groessere Bodenwiederholungen, Kistengroesse, feste Wandabschnitte und wiederverwendeter Durchgangs-Cache geprueft. Chrome auf Desktop und im Handy-Querformat: Sichttest der kleineren Raeume und der Figur unter dem halbtransparenten Wandteil; native Tastaturbewegung passiert den Durchgang, bleibt an der massiven Wand und an der neuen vorderen Raumgrenze stehen. Native Touch-Entnahme aller drei groesseren Stapelkisten und freie Aussenablage weiterhin erfolgreich. Kein physischer Handytest.

## Test 0.41 - Eigene Randsteine, handlicher Innenraum und Dekostapel

Alle acht gelieferten paving_border-Dateien unveraendert eingebaut: top/bottom/left/right sowie topleft/topright/bottomleft/bottomright. Die 3x3-Eckstuecke verbinden die geraden 3-Pixel-Raender. Fuer Innenecken wird das jeweils gegenueberliegende Bild verwendet (tl->br, tr->bl, br->tl, bl->tr); dessen sichtbarer 3x3-Ausschnitt wird am richtigen inneren Verbindungspunkt platziert. An Pflasterflaechen ersetzt der eigene Steinabschluss die bisherige Schneeumrandung. Schneegrund bleibt aussen, Schneeumrandungen bleiben an Rasen und unbefestigten Wegen. Der Weg zwischen Kiosk und Auswechselbank ist zusammenhaengend gepflastert. Alle Abschlusskanten sind begehbare Grafik und erzeugen keine zusaetzlichen Barrieren.

11 neue/veraenderte PNGs uebernommen: acht Randsteine sowie aktualisierte paving_01.png, container_floor_meeting.png und bench_side.png. Namen und Zeichenflaechen bleiben erhalten. Die Figur im Container verwendet jetzt Faktor 1,08 gegenueber draussen. Fussanker und Bodenschatten folgen der neuen Groesse.

Die vorhandene container_wall.png wird als hohe Rueckwand, schmale gedrehte Seitenabdeckung und niedrige Vorderkante verwendet. Ecken und Sockel schliessen durchgaengig an. Partition und beide Ausgaenge bleiben frei. Neue separat gezeichnete Wandteile liegen noch nicht vor und werden fuer diesen Stand nicht vorausgesetzt.

Kleine pixelige Schlagschatten an Sitzbank, Tisch, Regalen, Bodenitems, Pfandkisten, Dekokisten und Wandsouvenir. Transparente Objekt-Silhouetten werden einmal eingefaerbt und wiederverwendet; feste Moebelschatten sind Bestandteil des Innenboden-Caches. Keine Schatten auf getragenen Gegenstaenden und keine neuen Canvas-Filter pro Bild.

Die drei Dekokisten stehen als Stapel neben der Sitzecke bei 492/286. Alle teilen denselben Boden-Fussabdruck und dieselbe Verdeckungstiefe; die Bilder werden von unten nach oben mit 11 Pixeln Hoehenversatz gezeichnet. Nur die oberste verbleibende Kiste ist als Aktion verfuegbar. Auch ein alter oder manipuliert uebergebener unterer Aktionsindex wird abgewiesen. Zuruecklegen baut den Stapel wieder auf; gelieferte IDs bleiben erhalten. Jede Kiste darf weiterhin an jeden freien Aussenplatz. Bestehende Spielstaende mit beliebiger Lieferreihenfolge oder bereits getragener Kiste bleiben kompatibel.

Pruefung: Regressionen fuer Laufwege, Kollisionen, Spielfortschritt und Minispiele bestanden. Alle vier ueberkreuzten Innen-Eckausschnitte sowie die vollstaendigen Aussenraender geprueft. 1,08-Figurmass mit gleichem Fussanker, Sperre unterer Kisten, Zuruecklegen, Kisten-/Schatten-Caches und freie Aussenplatzwahl geprueft. Chrome auf Desktop und im Handy-Querformat: Pixelpruefung der Randanschluesse, 24-Pixel-Pflasterphase und schneefreier Kreidelinien; native Touch-Halteaktionen fuer alle drei Kisten und freie Ablage in den Slots 2/0/1 erfolgreich. 120 normale Bilder ohne erneuten Aufbau der Boden-/Wandflaechen. Kein physischer Handytest.

Die vom Nutzer neu entworfenen Container-Minispiele und das neue Feature werden nach deren konkreter Beschreibung umgesetzt; sie sind nicht Teil dieses Grafik-/Stapelupdates.

## Test 0.40 - Seitliche Auswechselbank und mehr Wandtiefe

Neue props/bench_side.png am westlichen Spielfeldrand eingebaut, ohne Spiegelung oeffnet die Bank nach Osten zum Platz. Zeichenflaeche 96x128 wird unverzerrt als 72x96 dargestellt. Kollision folgt dem unteren Sitz-/Bodenbereich, die transparente Umgebung und der Durchgang Richtung Spielfeld bleiben offen. Die Bank bleibt an den Stadionausbau gekoppelt. Ein befestigter Stellbereich verbindet ihre Bodenflaeche mit dem seitlichen Zugangsweg. props/bench_front.png liegt fuer spaetere andere Perspektiven bereit, wird hier nicht zusaetzlich geladen.

Alle 17 neuen/veraenderten Quell-PNGs uebernommen: beide Bankansichten, drei Schneehaeufen und zwoelf Schneerandbilder. Versionierte URLs laden den neuen Stand. Die vorhandenen Schnee-Kollisionsflaechen und Aufgaben bleiben erhalten.

Die vorhandene Innenwand erhaelt im statischen Bodencache eine obere Abdeckung, Sockelkanten, dunklere Seitenflaechen und abgestufte pixelige Kontaktschatten. Der Durchgang in der Zwischenwand und beide Ausgaenge bleiben frei; Moebel und Laufwege bleiben an ihren vorhandenen Positionen. Das ist die erste Raeumlichkeitskorrektur, keine fertige neue Wandgrafik. Das konkrete Sechs-Dateien-Paket fuer neue Wandteile und endgueltige Pflasterabschluesse steht am Anfang von TEXTURE-CHECKLIST.md. Drei neutrale Pflasterkanten-Grundmotive werden in die vier Richtungen gedreht; keine zwoelf Einzelzeichnungen erforderlich.

Pruefung: bestehende Regressionen einschliesslich Wegsuche, Moebelkollisionen, Kiosk, Training, Pokalfinale und Spielstand-Wiederherstellung bestanden. Seitenverhaeltnis, Boden-Fussabdruck, freier Platzdurchgang und Texturauswahl der Bank geprueft. Sichttest in Chrome fuer Desktop und Handy-Querformat; statische Boden-/Wandflaechen bleiben zwischengespeichert. Kein physischer Handytest.

## Test 0.39 - Innenecken, feinere Pflasterung und Gebaeudeanschluesse

Alle zwoelf Schneerand-PNGs aus der Quelle aktualisiert: acht ueberarbeitete Aussenraender/-ecken mit erhaltener Teiltransparenz und vier neue Innenecken. Innenecken erscheinen, wenn nur das diagonale Nachbarfeld Schnee enthaelt; die beiden direkten Nachbarn bleiben als offene Bodenverbindung erhalten. Die gelieferten i-Eckbilder tragen den Schneebogen in der dem Bodenecknamen gegenueberliegenden Bildecke und werden entsprechend zugeordnet. Keine Bilddateien veraendert.

Pflastermuster auf 24 statt 32 Weltpixel verkleinert (25 Prozent). Das 32er-Kartenraster bleibt bestehen; auch die Randbilder behalten ihre Groesse. Eine kleine wiederholbare Pflasterflaeche und phasenabhaengige Randkombinationen halten das Muster ueber alle Tilegrenzen durchgaengig. Der Containerhof reicht nun ab y224 statt y288 unter beide Gebaeude. Dadurch endet kein oberer Schneerand mehr an der sichtbaren Gebaeudefront. Schneehaeufen vor den Tueren bleiben als eigene Aufgaben bestehen.

Trainingsstangen und transportiertes Stangenbuendel etwa 20 Prozent groesser, auch die Stangen im Dribbelspiel. Ihre Bodenanker und die bestehende Steuerung bleiben erhalten.

Pruefung: Regressionen fuer Laufwege, Kollisionen, Spielfortschritt und Minispiele bestanden. Alle vier Inneneck-Zuordnungen und der Bodenanker der groesseren Stange geprueft. Chrome in Desktop- und Handy-Querformat: durchgehendes 24er-Pflaster pixelweise geprueft; Pflaster unter den Fundamenten, schneefreie Kreidelinien und Boden-Caches ohne Neuaufbau in 120 aufeinanderfolgenden Bildern geprueft. Kein physischer Handytest.

## Test 0.38 - Eigene Bodenflaechen und Schnee-Uebergaenge

Containerhof mit zusammenhaengendem Pflaster und Wegen zu Training und Spieltag. Trainingsrasen mit festen abgenutzten Stellen. Hauptplatz nach Einschalten der Heizung mit Rasenrand ausserhalb der Kreidelinien sowie befestigten Bereichen an Kiosk, Auswechselbank und Tribuene. Die vorhandenen acht 32x32-Schneerandbilder werden anhand der Nachbarfelder ausgewaehlt; an verbundenen Wegen bleibt der Zugang offen. Die aeussere Transparenz der Schneekontur zeigt den Schneegrund, die innere Transparenz den Boden. So bleiben an den runden Ecken keine eckigen Pflaster- oder Grasreste stehen. Dateinamen mit tl/tr/bl/br werden unveraendert verwendet.

Innenraum: eigener Boden fuer Material/Pfand und Treffpunkt sowie container_wall.png. Die obere Wand endet an der bisherigen begehbaren Bodenlinie. Durchgang, Ausgaenge und die bestehenden Kollisionsflaechen von Bank, Tisch und Regalen bleiben erhalten. Die Minimap verwendet dieselben Aussengrundrisse und unterscheidet die beiden Innenboeden.

13 neue oder aktualisierte PNG-Dateien aus dem tiles-Ordner uebernommen, einschliesslich des verbesserten snow.png. Rohgrafiken bleiben unveraendert. Aussengelaende und Innenboden werden zwischengespeichert: ein wiederverwendeter Welt-Canvas, ein Innenraum-Canvas und kleine 32x32-Randkombinationen. Keine erneute Pixelanalyse oder komplette Tile-Zeichnung waehrend normaler Laufbilder. Keine Zaeune.

Pruefung: bestehende Regressionen fuer Laufwege, Gebaeude-/Moebelkollisionen, Spielfortschritt und Minispiele; offene Weganschluesse, gefrorener Platz vor der Heizung, Cache-Wiederverwendung und unterschiedliche Innenraumtexturen. Chrome-Sichtpruefung in Desktop- und Handy-Querformat; Pixelpruefung der runden Ecken und der freien Kreidelinien. Kein Test auf einem physischen Handy.

## Test 0.37 - Drei-Spuren-Training, Pierre und kurze Wege

Dribbeln als laengere Drei-Spuren-Runde: 27 Hindernisreihen mit Aufstellfiguren, Stangen und Huetchen; immer mindestens eine freie Spur. Vorwaertsbewegung beschleunigt moderat; eine fehlerfreie Runde dauert im Test ca. 40,2 Sekunden. Spurwechsel per horizontalem Wischen, Antippen einer Spur, A/D, Pfeiltasten oder den Bildschirmtasten. Spieler und Ball laufen Richtung Tor, Hindernisse naehern sich perspektivisch. Bei einer Kollision wird nur der aktuelle kurze Abschnitt wiederholt. Nach Ankunft folgen beliebig viele Torschuesse bis drei Treffer erreicht sind. Alte Trainingsfortschritte bleiben erhalten; bereits abgeschlossene Runden koennen ueber Parcours wiederholen erneut getestet werden.

Auf ausdruecklichen Wunsch bleiben die drei Schussphasen erhalten: X stoppen, Y stoppen, dann 1,5 Sekunden den gruenen Kraftbereich verfolgen. Pixelanzeigen markieren die gueltige Toroeffnung. Eigene vorhandene Gras-/Schneetexturen und eine gemeinsame bildschirmfuellende Fussballoberflaeche ersetzen die unterschiedlichen vereinfachten Hintergruende. football-scene.css verwendet kompakte Kopf-/Fussleisten und passende Touchflaechen. Die verdeckte Welt bleibt waehrenddessen pausiert; Texturmuster werden wiederverwendet.

Toransichten goal_large_front/back integriert; am Hauptplatz stehen unterschiedliche Vorder-/Rueckansichten an den beiden Enden. Pierre liegt unveraendert unter characters/penalty/fc/ mit zwei Stand- und vier Paradenbildern. Unterschiedliche Zeichenflaechen und Seitenverhaeltnisse werden ueber Pose-Metadaten ausgeglichen. Der Heimkeeper nutzt Pierre, fuer den gegnerischen Keeper bleibt die bisherige Platzhalterfigur. Pierre wartet vor dem gegnerischen Schuss mittig. Das Datenmodell laesst weitere FCL-Spieler zu. Keine Zuschauertextur erforderlich; die alten vervielfachten Platzhalter-Zuschauer entfallen vorerst.

Schaufel direkt links am Container (510/322), Aufnahme, Ablage und Hinweise angepasst; kein zweites Schaufelbild im Innenraum. Garage um 13 Prozent verkleinert (334,08 x 167,04 statt 384 x 192), unten mittig verankert und mit passender Kollisionsflaeche.

Pruefung: ca. 40 Sekunden Kursdauer, alle Spuren/Hindernisse loesbar, Abschnittswiederholung, Touch-Besitz und Wischsteuerung, X-/Y-Stopps und Kraftkontrolle, beide Toransichten, alle Pierre-Posen ohne Verzerrung, Heim-/Gastrolle, neue Garage-/Schaufelpositionen und bestehende Regressionen. Chrome mit nativen Tastatur-/Touch-Eingaben bei 1280x720, 844x390, 640x360 und 1933x938; Runner-, Ziel-, Kraft-, Pierre- und Hof-Screenshots kontrolliert. Kein physischer Handytest. Acht neue PNGs integriert; keine Autorendateien geloescht. Versionsparameter 37.

## Test 0.36 - Zaeune entfernt und Tribuene vollstaendig gesperrt

Zaeune komplett aus der Laufzeit entfernt: keine Bildladeeintraege, keine Zeichenobjekte, keine Planung/Caches und keine Zaunkollision. Die aeusseren Kartengrenzen und Bereichsuebergaenge bleiben erhalten. Die Boden-Zwischenspeicherung aus 0.35 bleibt aktiv.

Die bisher nur am unteren Rand gesperrte Tribuene hat jetzt drei Kollisionsflaechen passend zu den gestuften Reihen der gespiegelten Grafik. Obere Sitzreihen, Mittelteil und unterer Aufgang sind nicht mehr begehbar. Transparente Bereiche oberhalb der niedrigen Stufe sowie die Wege rundherum bleiben frei. Alte Speicherpositionen innerhalb der Tribuene werden beim Laden durch die bestehende sichere Positionspruefung abgefangen.

Pruefung 0.36: bestehende Regressionen und Kollisionspruefungen fuer alle drei Stufen sowie alte Speicherpositionen bestehen. Chrome-Pruefung bei 1280x720, 844x390 und 1933x938: keine Zaun-Texturanfragen, Figur stoppt beim Laufen an der Tribuene. Kein physischer Handytest. Versionsparameter 36.

## Test 0.35 - Zeichenlast reduziert und Tribuene gedreht

Der feste Boden wird einmal je Bereich/Heizungszustand in eine wiederverwendete 960 Pixel breite Zeichenflaeche gerendert. Pro Bild wird nur deren sichtbarer Ausschnitt gezeichnet. Der Rasen wird ebenfalls in dieser Flaeche vorbereitet und nicht staendig ueber die ganze Karte gekachelt. Die Zeichenflaeche wird bei Bereichswechsel oder An-/Abschalten der Heizung neu befuellt, nicht bei Bewegung. Maximal eine solche Flaeche bleibt gespeichert.

Zaungeometrie und Zeichenobjekte werden je Bereich einmal geplant und wiederverwendet. Ausserhalb des sichtbaren Ausschnitts liegende Zaunabschnitte werden nicht gezeichnet. Kollisionsdaten und Durchgaenge bleiben erhalten. Hinter den bildschirmfuellenden Trainings-/Elfmeter- und Kioskspielen pausiert die verdeckte Weltzeichnung einschliesslich Schneefall; die Minispiele und ihre Zeitmessung laufen weiter.

Die Tribuene rechts des Platzes ist horizontal gespiegelt und blickt jetzt zum Feld. Position, Groesse und Kollision bleiben erhalten, beide Abnutzungszustaende verwenden die gleiche Orientierung.

Messung im gleichen Chrome-Testaufbau (1280x720, 180 Bilder je Bereich): etwa 468 auf 122 Zeichenaufrufe im Hof, 461 auf 114 beim Training, 479 auf 122 im kalten Stadion, 764 auf 123 mit aufgetautem Rasen. Die Werte nach der Aenderung enthalten das einmalige Vorbereiten des Bodens. Das sind ca. 75-84 % weniger Aufrufe; daraus wird keine feste Bildrate fuer ein physisches Handy abgeleitet. CPU-Profil vor/nach der Aenderung aufgenommen.

Pruefung: Wiederverwendung des Bodens und der Zaunobjekte, Neubefuellung bei Bereichs-/Heizungswechsel, Begrenzung auf den sichtbaren Ausschnitt, keine verdeckte Weltzeichnung bei geoeffnetem Kiosk, Spiegelung beider Tribuenenversionen. Bestehende Spiel-/Kreide-/Sammelheft-/Pokaltests bestehen. Chrome-Pruefung mit Maus-/Touch-Eingaben bei 1280x720, 844x390 und 1933x938 sowie Stadion-Screenshots kontrolliert. Keine PNGs geaendert. Skript-/Grafikversion 35.

## Test 0.34 - Feste Fensterplaetze und laengeres Hauptfeld

Kioskkunden erhalten beim Ankommen einen festen von drei Plaetzen. Nach Bedienung oder Weggehen bleibt dieser Platz frei, bis ein neuer Gast kommt; andere Gaeste ruecken nicht nach. Bestellungen und Trefferflaechen folgen der Platznummer statt dem Array-Index. Die drei Figuren stehen enger innerhalb des tatsaechlichen transparenten Fensters (x=88..217) und werden hinter kiosk_inside / kiosk_inside_trash gezeichnet. Sprechblasen und Geduldsbalken bleiben bedienbar davor.

Hauptplatz bei gleicher Breite von 450 jetzt 560 statt 420 Welteinheiten lang, nach unten erweitert. Nur der Spieltagsbereich hat dafuer 864 statt 704 Einheiten Hoehe. Vier Flutlichtfuesse sitzen exakt auf den vier Feldecken, vor dem Ausbau aus und danach eingeschaltet. Spielfeldlinien, Mittelkreis, unterer Strafraum, Finale-Interaktionspunkt, Kamera, Minimap und Erkundung passen zur verlaengerten Karte. Vollstaendig gekreidete alte Spielstaende bleiben vollstaendig; Teilfortschritt wird auf die entsprechenden Linien des neuen Layouts uebertragen.

Neue stand_worn / stand_restored rechts des Platzes, Auswechselbank getrennt links. Die vorhandene Ausbau-Aufgabe restauriert die Tribuene, stellt die Bank bereit und schaltet vier Lampen ein. Horizontale/vertikale Zauntexturen ersetzen die provisorischen Balken an den Kartenraendern; gemeinsame Pfosten ueberlappen beim Kacheln. Alle Bereichsuebergaenge bleiben offen. Tribuene, Bank, Lichtfuesse und Zaun haben passende Kollisionen.

Pruefung: feste Kundenplaetze bei Bedienung und abgelaufenen Bestellungen, zielgenaue Bedienung rechts, vier korrekte Lampenfuesse, neue Texturen/Zustaende, Erreichbarkeit aller Aufgaben sowie jeder Kreidelinienprobe, laengere Erkundung und Laden alter Kreidespielstaende. Bestehende Regressionen bestehen. Chrome-Pruefung mit nativen Maus-/Touch-Eingaben bei 1280x720, 844x390 und 1933x938; Kioskschichtung, feste Plaetze und Stadion-Screenshots kontrolliert. Kein physischer Handytest. Alle lokalen PNGs abgeglichen, vier neue Dateien uebernommen; Asset-Version 34 laedt sie frisch.

## Test 0.33 - Drei verlorene Kunden und verlaessliches Ablegen

Ziel der Kiosk-Schicht: zehn Kunden innerhalb von drei Minuten bedienen. Drei X oben in der Bildschirmmitte markieren verlorene Kunden; beim dritten roten X endet die Runde sofort ohne Erfolg. Ein Neustart setzt alle drei Markierungen zurueck. Gleichzeitiges Ablaufen mehrerer Bestellungen wird ebenfalls gezaehlt. Der normale Zeitablauf und der Erfolg bei zehn Kunden bleiben erhalten.

Gezogene Gegenstaende folgen jetzt direkt dem Zeiger ohne kuenstlichen Hoehenversatz. Bei einem ungueltigen Ziel, ausserhalb der Szene oder abgebrochener Touch-Geste kehren Flaschen, Zutaten, Teller und gegartes/verbranntes Essen zum Ursprung zurueck. Mengen, Tellerinhalt und Garzustand bleiben erhalten. Antippen zum Aufnehmen und anschliessendes Antippen zum Ablegen bleiben moeglich.

Papierschalen um 10 % vergroessert, etwas links/oben platziert. Kisten und ihre Trefferflaechen um zwei Szenenpixel angehoben; Pommesbeutel im Zutatenfach und beim Tragen vergroessert. Die beiden aktualisierten verbrannten Einzeltexturen (96x32 / 96x64) ersetzen alte Ausschnitte der grossen Szenenbilder. Rauchvarianten behalten ihre unterschiedlichen 3-, 8- und 16-Pixel-Groessen.

Pruefung: bestehende Regressionen und neue Verlust-/Neustarttests, automatische Rueckgabe mit Bestandserhaltung, Zeigerposition, neue Einzelbilder und Rauchgroessen bestehen. Chrome mit nativen Maus-/Touch-Eingaben bei 1280x720, 844x390 und 1933x938 geprueft; Screenshots kontrolliert, dritte verlorene Bestellung beendet die Runde. Kein physischer Handytest. PNG-Abgleich aller lokalen Quelldateien: zwei geaenderte verbrannte Texturen uebernommen. Grafik-/Skript-Version 33 erzwingt frisches Laden.

## Test 0.32 - Einzelportionen und getrennte Zubereitungsplaetze

Drei unabhaengige Kuehlschrankplaetze mit jeweils eigener Flasche und Kuehlzeit. Drei getrennte Balken zeigen den Fortschritt; kalte und warme Flaschen verwenden die jeweiligen eigenen Bilder. Eine vierte Flasche kann keinen belegten Platz ueberschreiben.

Eine Wurstpackung enthaelt zwei Wuerstchen und belegt zwei freie von acht Grillplaetzen. Vier Packungen fuellen den Grill. Jeder Platz hat eine eigene Gar-/Verbrennzeit. Ein Pommesbeutel befuellt genau einen ausgewaehlten der beiden Koerbe, der zweite Korb braucht einen weiteren Beutel. Einzelne fertige Portionen verwenden sausage.png und fries.png, rohe Packungen frozen_sausage.png/frozen_fries.png. Drei leere Papierschalen sind mit empty_plate.png von Anfang an sichtbar.

Leergutkisten verwenden jetzt die eigens gelieferten empty_1 bis empty_6, nicht die Vollflaschenbilder. Kisten um 10 % vergroessert und mit transparenten Raendern enger in die beiden offenen Faechern unter der Theke gestellt. background_window.png liegt unveraendert hinter dem Fensterausschnitt. hot_1..4 markieren fertiges Essen und vorbereitete Teller; smoke_1..4 verbranntes Essen. Bei reduzierter Bewegung bleiben die Hinweise statisch.

PNG-Abgleich: alle 151 PNG-Dateien im lokalen Asset-Quellordner verglichen, 24 neue/geaenderte Dateien uebernommen. Darunter auch kiosk_worn.png, red_key.png, training_dummy.png und training_pole.png. Keine nur im Repository vorhandenen Dateien geloescht. Neue Versionsparameter laden die Grafiken frisch.

Pruefung: vier Zweierpackungen/acht Plaetze, belegte Koerbe, getrennte Gar-/Kuehlzeiten, drei Flaschen und Abweisung einer vierten, Bestands- und Ruecklegepruefungen, zehn Kunden weiterhin erreichbar, Dampf-/Rauchdarstellung ohne Spielstandsveraenderung. Echte Chrome-Browserpruefung mit nativen Eingaben bei 1280x720, 844x390 mit Touch und 1933x938; Screenshots der Szene geprueft. Bestehende Spiel-/Kreide-/Heft-/Pokaltests bestehen. Physischer Handytest noch offen.

## Test 0.31 - bildfuellender Kiosk und nachvollziehbare Mengen

Kiosk fuellt die Browserflaeche ohne aeusseren Dialograhmen. Hintergrund, Lebensmittel und Trefferbereiche nutzen dieselben relativen Szenenkoordinaten. Kleine HUD-Elemente liegen darueber; eigener Vollbild-Schalter im Kiosk. Das Fenster zeigt Gaeste aus der vorhandenen Figur mit Bildbestellungen in Sprechblasen statt grosser Textkarten. Der transparente Fensterausschnitt zeigt keinen zufaelligen Ausschnitt der Spielwelt mehr.

Links drei volle Kisten mit je sechs Flaschen, rechts drei Leergutkisten. Alle sieben gelieferten Fuellstandsvarianten 0 bis 6 werden aus dem jeweiligen Bestand gewaehlt. Aufnehmen, Rueckgabe und Abbrechen erhalten den Bestand. Zutatenfaecher: eine Grillladung enthaelt acht Wuerstchen, eine Fritteusenladung zwei Portionen. Portionen werden einzeln entnommen und verschwinden einzeln aus dem Overlay. Keine kostenlose Speisenerzeugung durch Antippen des leeren Geraets. Drei unabhaengige Tellerplaetze ersetzen den einzelnen Ablageplatz.

Kleinere Teller und Flaschen. Kein unsichtbarer oder automatisch unten rechts geparkter Handgegenstand: beim Ziehen folgt er dem Finger, danach zeigt eine Handanzeige den Inhalt und bietet Zuruecklegen/Wegwerfen. Falsche Abgaben verbrauchen nichts. Gar-/Verbrennzeiten fuer groessere Chargen angepasst. 

Kreidewagen: aktualisierte Seitenansicht sowie line_marker_up.png und line_marker_down.png werden richtungsabhaengig verwendet; Fuss-/Spuranker bleibt gleich.

Pruefung: bisherige Spielablauf-Tests; Zutatennachschub, 8/2 Portionen, drei Tellerplaetze, sieben Kistenbilder, Bestandsbilanz und Abbrechen, zehn Kunden erreichbar. Zusaetzlich echter Headless-Chrome-Browser bei 1280x720, 844x390 mit Touch-Emulation und 1933x938: Szenenrechteck exakt gleich Viewport, native Eingaben fuer Kiste/Kuehlschrank/Zutaten/Grill/Teller, Ruecklegen-Schalter und Screenshotkontrolle. Eine reale Handypruefung bleibt offen.

## Test 0.30 - eigener Kiosk-Innenraum

Eigene 320x180-Szene mit deckungsgleichen Lebensmittel-Overlays, ohne einzelne Maschinenbilder neu zu positionieren. Grill-/Fritteusen-Overlays und verbrannte Varianten liegen ueber dem gesamten Originalhintergrund. Hintergrund mit offenem Muelleimer beim Ziehen zur Entsorgung. Eigene Teller fuer Wurst, Pommes und gemischte Bestellung. Neue Aussenvarianten des Kiosks ebenfalls aktualisiert.

Bedienung durch Ziehen oder Aufnehmen und Ziel antippen: volle Flasche aus gruener Kiste, in den Kuehlschrank stellen, Kuehlfortschritt abwarten, cup_full_cold ausgeben. Leere Flaschen kommen an die Rueckgabestelle und werden in die leere Kiste zurueckgestellt. Essen am Geraet zubereiten/abholen, links neben dem Grill auf dem Teller zusammenstellen, erst den passenden Teller zum Kunden bringen. Verbranntes Essen muss aufgenommen und im Muelleimer entsorgt werden. Falsche Ablagen und Bestellungen verbrauchen nichts. Ein Gegenstand gleichzeitig in der Hand.

Menue: Kiosk ausprobieren oeffnet die Szene auch vor dem Aufbau. Test- und echte Spieltagsrunde sind getrennt; Vorschau erfuellt keine Aufgaben und ueberschreibt keine pausierte echte Runde. Erfolgreiche echte Schichten bleiben wie bisher gespeichert.

Geprueft: passende Original-/Overlay-Zeichenflaechen, Bildregistrierung als statische Komposition; Bierkuehlung und Leergutbilanz, Tellerrezepte, falsche Abgaben, Entsorgung, Pointer-Zuordnung, Ziehen/Tippen/Abbruch, pausierte Runden und isolierte Vorschau. Zehn Bestellungen ueber den vollstaendigen neuen Ablauf automatisiert erreichbar. Alle bisherigen Spielablauf-, Heft-, Kreide- und Pokaltests bestehen. Kein echter visueller Browser-/Handytest durchgefuehrt.

## Test 0.29 - neue Spielmechaniken, noch kein fertiger Grafikstand

Kiosk: echte Bedienrunde mit 180 Sekunden, Ziel zehn vollstaendig bediente Kunden. Drei Stationen (Bratwurst, Pommes, Bier) mit Zubereitungs-/Kuehlzeit, Abholen, Vorrat, individuellen Bestellungen und Geduld. Essen kann verbrennen und muss entsorgt werden. Pause stoppt die Runde; abgeschlossene Schicht wird gespeichert. Die alten zwei Bestueckungs-Halteaktionen sind ersetzt.

Kreiden: Wagen aufnehmen und alle transparenten Hilfslinien wirklich abfahren. Umriss, Mittellinie, Mittelkreis und Strafraeume haben dieselbe Geometrie fuer Vorschau und fertige Farbe. Fortschritt entsteht nur durch Bewegung, wird gespeichert und toleriert kleine Restluecken. Rasen wird exakt an der Platzbegrenzung zugeschnitten.

Pokalfinale: FC Lachendorf gegen TuS Lachendorf. Gegner spielt unabhaengig; keine Anpassung an Tore oder Fehlschuesse des Spielers. Abwechselnd schiessen und selbst im Tor reagieren. Fuenf Versuche je Team, vorzeitige Entscheidung bei uneinholbarem Vorsprung; bei Gleichstand Sudden Death mit vollstaendigen Versuchspaaren. Unsichtbare 5x3-Zielzonen. Torwart steht beim Zielen in der Mitte und springt erst beim Schuss. Sein Abwehrbereich und der gegnerische Schuss werden vor der jeweiligen Spielerentscheidung festgelegt. Sieg, Niederlage, Wiederholung und Zwischenstaende werden korrekt getrennt. Das groessere Finaltor hat touchfreundlichere Reaktionsbereiche. Fanreihe zunaechst aus vorhandenen eigenen Figuren, Torwartanimation zunaechst aus der vorhandenen Figur.

Platzkorrekturen: Auswechselbank seitlich am Feld statt als Tribuene. Keine separate Tribuene erfunden. Freistehende Pommes/Bier vor dem Kiosk entfernt. Tor zur Torlinie ausgerichtet; Flutlicht aus Baumgruppen herausgesetzt und nach Tiefe gezeichnet. Rueckseitiges Gegentor folgt erst mit passender Textur.

Vorhandener Aufbau, Training und Taler bleiben erhalten. Fruehere Kreide-Haltepunkte und drei Trainings-Finaltore gelten nicht als absolvierte neue Kreide-/Kiosk-/Pokalaufgaben. Kein Zuruecksetzen des gesamten Spielstands erforderlich.

Validiert: komplette Bestellungen, falsche Ausgaben, Vorrat, Verbrennen, Geduld, Sieg/Timeout im Kiosk; keine Kreidefarbe im Stillstand/bei Teleport, gespeicherte Abdeckung, Erreichbarkeit der Linien; Pokalsieg/-niederlage, Sudden Death, vorher festgelegte Botziele, Rollenwechsel, Reaktion und gespeicherte Cupresultate; bisherige Steuerungs-/Heft-/Ablauftests. Kein vollstaendiger visueller Browser-/Handytest moeglich. Art- und Layoutabnahme sind weiterhin offen, siehe TEXTURE-CHECKLIST.md.

## Test 0.28 - Spielablauf bis zum Finale

Nach dem Training folgen Pfand/Rasenheizung, Kiosk herrichten (25 Taler), Essen und Getraenke bereitstellen, Sitzbaenke/Flutlicht vorbereiten (20 Taler), Kreidewagen aufnehmen und fuenf Platzmarkierungen abarbeiten. Danach ist das Finale am Hauptplatz freigeschaltet. Neue eigene Kiosk-, Essens-, Getraenke-, Bank-, Gross tor-, Kreidewagen- und Flutlichtgrafiken eingebaut. Training zahlt einmalig 40 Taler ueber den gespeicherten Drei-Tore-Fortschritt; das Budget reicht ohne Muellbonus auch bei gekaufter optionaler Dekoration.

Finale: bekannte X/Y/Kraftsteuerung, jetzt mit beweglichem Torwart. Trefferwertung unterscheidet Tor, vorbei, schwache Kraft und gehalten. Drei Finaltore schliessen die Mission ab, beliebig viele Versuche. Trainings- und Finalzaehler bleiben getrennt, Wiederholen erzeugt keine zusaetzlichen Trainingspraemien. Nach dem Finale bleibt Erkunden und Dekorieren moeglich. Der Torwart verwendet vorerst die vorhandene Spielertextur; eigener Torwart und Minispielgrafiken gehoeren zum anschliessenden Art-Durchgang.

Bestehende Spielstaende werden migriert. Aufgabenfreigaben, Budget, einmalige Kaeufe, volle Kreide-/Finalabfolge, Speichern/Laden nach jedem Kreidepunkt, abgewehrte Schuesse, getrennte Torzaehler und Erreichbarkeit der neuen Aufgabenpunkte sind automatisiert geprueft. Bestehende Spielablauf- und Bedienungstests bestehen. Visueller Handytest und Abstimmung der Gesamtspielzeit stehen aus.

## Test 0.27

Trainingsdialog mit voller verfuegbarer Feldbreite, kompakter Kopf-/Bedienzeile und adaptiver Canvas-Aufloesung. Feldhintergrund fuellt die Buehne aus; Grafik und Eingabekoordinaten verwenden denselben gleichmaessigen Massstab ohne Sprite-Verzerrung. Breite und schmale Viewports sowie Eingabe-Ruecktransformationen getestet.

Kraftwertung verwendet dieselbe begrenzte horizontale Markerposition wie die Anzeige. Ein gefangener Finger darf unter den Balken gleiten. Die vertikale Fingerposition beeinflusst die Wertung nicht mehr; Touch-Abbruch/Loslassen entfernt die aktive Position. Zweiter Finger oder fremde Maus koennen den aktiven Zeiger nicht uebernehmen. Erfolgreiche volle Kraftwertung mit Finger unterhalb des Canvas getestet.

Regale 50 % groesser an der Rueckwand (Oberkante 153), alle drei Ablagehoehen und Vorratsobjekte skaliert. Kollisionsflaechen entsprechen den einzelnen Regalen statt der bisherigen grossen unsichtbaren Sperrzone. Abgabeaktionen stehen davor. Tisch und Heft um 18 Weltpixel zur Bank gerueckt; Seitenwege und Gang bleiben erreichbar.

Bestehende Spielablauf- und Laufwegtests bestanden. Praktische visuelle Handypruefung bleibt erforderlich.

## Test 0.26

Banktextur in hinteren Mittelteil und vordere Seitenarme getrennt. Auch die unterhalb der bisherigen horizontalen Trennlinie liegenden Boxen und Bankfuesse in der Mitte werden jetzt hinter der Figur gezeichnet. Die Seitenarme behalten ihre Tiefenverdeckung. Kein Teil der Textur fehlt oder wird doppelt gezeichnet.

Tisch um 10 % vergroessert, mit unveraenderter rechter Kante fuer den rechten Laufweg. Heft bleibt mittig auf dem Tisch; Kollision skaliert aus denselben Tischmassen. Tests fuer die konkrete Figurposition im Gang, vollstaendige und eindeutige Texturaufteilung, beide Seitenwege, Erreichbarkeit und bestehende Spielablaeufe bestanden. Visuelle Handypruefung steht aus.

## Test 0.25

Tisch und Heft um 94 Weltpixel nach unten versetzt. Ein durchgehender Gang zwischen Bank und Tisch sowie Wege links und rechts bleiben erreichbar. Bankkollision umfasst jetzt auch die Kissenarme, Fussbereiche und Boxen unter der Rueckenbank; Tischkollision umfasst die sichtbare Ausdehnung bis zu den Beinen. Elliptische Standflaeche der Figur (10 x 6 Weltpixel Radius) statt eines einzelnen Punkts bei den Moebelkollisionen.

Pruefung: konkrete ehemalige Ueberlappungspositionen gesperrt, Wegsuche vom Eingang in den Bankzwischenraum und um beide Tischseiten, reale Tastaturbewegung von vier Seiten und diagonal gegen die Moebel, Heft-/Fundstueck-/Dekoboxaktionen erreichbar. Bestehende Ablauf-, Speicher-, Album- und Minispieltests bestanden. Kein visueller Handytest durchgefuehrt.

## Test 0.24

Innenraum-Proportionen korrigiert: Figur drinnen 35 % groesser, einschliesslich Schaufel, Schatten und getragener Gegenstaende; Fussanker und Aussengroesse bleiben gleich. Bank 10 % kleiner, ihre sichtbare rechte Kante liegt direkt an der rechten Wand. Kollisionen folgen der neuen Bankgeometrie. Tisch und Wandfundstueck werden nach der Bank gezeichnet; der BH haengt sichtbar an der rechten Wand und ist jetzt 64 Weltpixel hoch.

Jedes fertig sortierte Regal erhaelt neun passende Vorratsobjekte auf drei Boeden. Das gilt getrennt fuer Baelle, Trikots und Trainingsmaterial. Die Ergaenzung ist rein visuell und aus dem vorhandenen Sortierfortschritt abgeleitet; keine neuen Belohnungen, Gegenstaende oder Sammelaufgaben. Alte Spielstaende werden automatisch passend dargestellt.

Pruefung: Innen-/Aussenmassstab und Fussanker aller Richtungen, Schaufelanker, Wandanschluss, Zeichenreihenfolge, erreichbare Heft-/Fundstueck-/Kartonaktionen, kategorieweise Regalbefuellung und Erhalt nach Laden; bestehende Spielablauf-Tests bestanden. Praktischer Handytest der neuen Proportionen steht aus.

## Test 0.23

Neue U-Bank hinten rechts im Treffpunkt, eigener Tisch mit Heft und doppelt so grosser BH an der rechten Wand. Die Dekoboxen stehen erreichbar links neben der Bank. Trikots sind 25 % groesser; einsortierte Gegenstaende stehen auf den echten Regalboeden. Bei zwei Gegenstaenden bleibt das mittlere von drei Faechern frei.

Alle Heftbilder werden beim Betreten vorgeladen, mit hoechstens vier gleichzeitigen Downloads und vorab abgeschlossenem Bild-Decoding. Beim Blaettern bleibt die aktuelle Seite sichtbar, bis die naechste bereit ist; Ladefehler lassen sich erneut versuchen. Sticker haben keine Vergroesserungsfunktion mehr. Die neue Seitentextur wird verwendet, ihre obere Titelbox enthaelt die Seitenueberschrift.

Nach vier Sekunden ohne Eingabe zeigen rein visuelle Geisterhinweise die Bedienung der Fenster-, Schnee- und Trainingsaufgaben. Sie erzeugen keinen Fortschritt, putzen keine Pixel und verschwinden bei echter Eingabe. Reduzierte Bewegung wird beruecksichtigt.

Geprueft: Erreichbarkeit der Innenraumaktionen, Regalhoehen, begrenztes Vorladen mit Decoding und Fehlerwiederholung, Seitenwechsel ohne leere Zwischenansicht, entfernte Stickerinteraktion und Geisterhinweise ohne Spielfortschritt sowie bestehende Spielablauf-Tests. Die neue Darstellung muss noch praktisch auf einem Handy geprueft werden.

## Test 0.22

Gedruckte Stickerformen liegen als feste, gerade Ebene unter den Karten. Nur die aufgeklebten Vorderseiten einschließlich Glanz und Schatten erhalten die stabilen Klebeversätze. Alle bereits vorhandenen empty-cards-Dateien werden dafür verwendet.

Der BH an der Wand ist auf exakt ein Drittel der gerenderten Spielerhöhe verkleinert, mit erhaltenem Seitenverhältnis. Interaktionspunkt und Beschriftung sind an die neue Wandposition angepasst; die Inspektion zeigt weiterhin die große Textur.

Restende Dekoboxen haben Bodenellipsen und werden gemeinsam mit Spieler, Schneehaufen und Vegetation nach Tiefe gezeichnet. Hinter den Kartons wird die Figur teilweise verdeckt; durch die Bodenfläche kann sie nicht laufen. Beim Abstellen unter der Spielfigur wird ein naher freier Standpunkt gewählt. Alte Spielstände innerhalb neuer Boxenkollisionen bleiben sicher ladbar; Fortschritt und freie Kartonzuordnung bleiben erhalten.

Seitenhintergrund sowie Innenraum-Tisch und L-Bank sind optionale nächste Art-Dateien, siehe ASSETS.md. Rückseitentext ist noch nicht festgelegt und bleibt unverändert.

## Test 0.21

Sammelheft mit eigenen Cover- und Kartenbildern, vollständig lokal im Repository: Vorderseite, Doppelseite 1–2, Doppelseite 3–4, Rückseite. Erste Innenseite enthält Kader p26 und Logo p25; erste 3×3-Spielerseite beginnt mit p23/p24, daneben ein freies Feld, dann p13/p14/p19 und p22/p20/p16. Nächste Seite beginnt mit p09. Alle 26 Sticker erscheinen genau einmal.

Leicht ungleich eingeklebte Sticker mit festen Winkeln und Versätzen. Pfeile nur in verfügbare Richtung, Wischen und Tastatur blättern Doppelseiten. Antippen vergrößert einzelne Karten. Lade-/Fehleranzeige und erneutes Laden; verspätete Antworten alter Seiten werden ignoriert. Keine separate album_closed-Textur nötig: Das echte Cover liegt leicht gedreht auf dem Tisch.

BH-Wandtextur in ihrem 64×208-Seitenverhältnis und eigener Fundstück-Ansicht eingebaut. Einheitliche Pixelrahmen/Buttons und segmentierte Interaktionsmarkierungen ersetzen weitere Prototyp-Formen. Spiel pausiert bei Heft- und Fundstückansichten. Karton-/Trainingsfortschritt bleibt erhalten. Praktischer Handytest der neuen Darstellung steht noch aus.

Hinweis zur Asset-Vollständigkeit: p19_n.jpg fehlte im neuen lokalen Albumordner und wurde aus dem bestehenden öffentlichen Vereins-Sammelheft-Repository unverändert ergänzt. Alle anderen neuen Albumdateien stammen aus den hochgeladenen Assets.

## Test 0.20

Der Trainingsparcours wird tatsächlich genutzt: automatische Bewegung von oben nach unten, frei links/rechts lenken, an der Aufstellfigur vorbei, drei Stangen und Hütchen im Slalom. Fehler starten nur den aktuellen Abschnitt neu. Der absolvierte Parcours wird gespeichert; danach Schießen bis zu drei Treffern.

Neue Schussmechanik: erster Tipp fixiert die X-Achse, zweiter die Höhe; der dritte startet 1,5 Sekunden Kraftverfolgung. Finger oder Maus müssen dem beweglichen grünen Bereich mindestens 65 % der aktiven Zeit folgen. Richtung/Höhe reichen über das Tor hinaus; ungenaue Kraftkontrolle ergibt einen zu schwachen Schuss. Noch ohne Torwart. Kein Wischschuss und keine festen Schieberegler mehr.

Dekoboxen sind frei auf die drei Außenplätze verteilbar. Gespeichert wird die Zuordnung von Karton zu Platz, mit Migration älterer Lieferungen. Belegte Plätze und doppelte Lieferungen werden abgewiesen.

Nächster fest eingeplanter Schritt: GUI und Containerdetails vor weiteren Stadionfunktionen; siehe UI-DESIGN.md. Vollständiger visueller Handytest der neuen Mechanik steht noch aus.

## Test 0.19

Weihnachtsdekoration ist optional. Drei echte decoration_1/2/3-Texturen (128×128) stehen hinter der Sitzbank im Treffpunkt. Drei getrennte Ablagen am Container: links, Mitte, rechts; anschließend für 20 Taler dekorieren. Training und seine gespeicherten Lieferungen sind unabhängig von gekaufter Dekoration.

Uwes Hinweise auf kurze Texte reduziert, schnellerer Textaufbau. Kurze Tipp-Ankündigung (0,5 Sekunden Abstand, 0,65 Sekunden sichtbar) statt längerem Anrufablauf. Kleintor 25 % kleiner und auf der Linie, getragene Trainingsgeräte ohne Verkleinerung.

Neue Schussübung am Kleintor ohne Torwart: vom Ball nach oben wischen, Richtung und Stärke bestimmen Treffer; alternativ Regler und Schießen-Taste. Drei Treffer als Lernziel, unbegrenzt wiederholbar. Treffer und Versuche werden gespeichert. Gemeinsame Schussauswertung berücksichtigt optional einen späteren Torwart; das Finale selbst ist noch nicht implementiert. Tests prüfen optionale Deko, getrennte Ablagen, Größen, Schussgesten, Fehlschüsse, doppelte Eingaben und Speichern.

## Test 0.18

Uwe ruft nach Fortschritten deutlich sichtbar an: 1,8 Sekunden Abstand, dann mindestens 2,5 Sekunden Ankündigung. Gespräch startet automatisch nach kurzem Stillstand; laufende Bewegung, Halteaktionen und Minispiele werden nicht unterbrochen. Annehmen und Später sind möglich. Neuer Hinweis nach dem Fenster. Containertüren erst nach sechs Fundstücken und gereinigtem Fenster freischaufelbar, auch direkt im Minispielstart geprüft.

Erster Trainingsabschnitt: Nach der Weihnachtsdekoration Trainingsmaterial und Ballsack einzeln am Geräteraum abholen, ins Trainingsfeld bringen und drei Stationen aufbauen. Feld längs ausgerichtet; vorhandene Stangen, Hütchen, Aufstellfigur, Ballsack und Kleintor eingesetzt. Transport und Stationen werden gespeichert, volle Hände bleiben gesperrt. Dribbeln und Torschuss sind noch nicht implementiert. Vier neue Stadiontexturen synchronisiert und für spätere Ausbauten verfügbar.

## Test 0.17

Aufgabenfolge: sechs Fundstücke, Fenster, Außenrestaurierung, Innenraum sortieren, drei unterschiedliche Dekoboxen einzeln zur DEKO-Ablage hinaustragen, dort Dekoration für 20 Taler aufhängen. Ausbau-Schild restauriert nur noch außen. Belegte Hände verhindern weitere Aufnahmen; Rücklege-Taste für Schaufel, Sortiermaterial und Dekoboxen. Uwes neue Hinweise werden am Button angekündigt und nur auf Wunsch geöffnet; Begrüßung bleibt automatisch. Uwe 15 % größer. Fortschritt, getragene Boxen und bereits gekaufte Dekoration bleiben erhalten.

## Test 0.16

Uwe Bartsch als wiederkehrender Begleiter mit fünf Posen und Sprechblase. Schneller Textaufbau, Tippen zum vollständigen Anzeigen, danach Weiter. Wichtige Dialoge pausieren das Spiel; abgeschlossene Gespräche werden gespeichert. Uwe-Button wiederholt den aktuellen Auftrag. Begrüßung und Hinweise zu Material, Container und Heizung; Trainingsaufgaben bleiben der nächste Entwicklungsschritt.

## Test 0.15

Lappen liegt beim Reinigen sichtbar rechts neben dem Fenster. Mit Finger oder Maus greifen und auf das Fenster ziehen; beim Loslassen kehrt er an seinen Platz zurück. Pixelige Wischmaske und 100-%-Anzeige mit Resttoleranz bleiben erhalten. Fünf neue Trainingstexturen synchronisiert (noch keine Trainingsaufgabe damit implementiert).

## Test 0.14

Sechs feste Mischgruppen aus Bäumen, Büschen und Schnee statt verstreuter Einzelobjekte. Alle 61 lokalen Asset-Dateien abgeglichen, 17 neue/geänderte Dateien übernommen; Schneehaufen nach environment verschoben. Versionierte Bild-URLs verhindern veraltete Cache-Bilder. Priorisierte Zeichenliste in ASSETS.md und nächste Spielaufgaben in ROADMAP.md. Bestehende Aufgaben, Kollisions- und Erreichbarkeitstests bestehen.

## Test 0.13

Wintervegetation mit zwei Bäumen und drei Buschvarianten, passenden Bodenankern, Kollisionen und Verdeckung. Schneeflocken fallen mit individuellen Zufallspositionen und Bewegungen statt regelmäßiger Reihen.

## Test 0.12

Reinigungsanzeige bis 100 % mit unsichtbarer Resttoleranz. Stärkeres kontinuierliches Wackeln beim Nagelziehen. Engere seitliche Kollisionen an Garage und Container anhand der sichtbaren Wände.

## Test 0.11

93 % Reinigung mit passender Lappenmaske, korrigierte Nagelpositionen und vollständig sichtbarer Hammer. Hintere Nägel bleiben sichtbar, Ziehen dauert länger und hat eine Hebelbewegung. Schneehaufen verdecken die Figur abhängig von ihrer Position und blockieren an der Basis.

## Test 0.10

Fenster als große Nahansicht ohne Dialograhmen, korrekte Nagel-/Hammer-Ebenen und echte Lappentextur. Pixeliges Wischen mit 89-%-Ziel. Schaufel-Laufanimationen und alle fünf Schneeflocken eingebaut; Schneehaufen blockieren auch von oben.

## Test 0.9

Fenster-Minispiel mit Originaltexturen: zwei Bretter nacheinander entfernen (vier Nägel), danach 78 % des Fensters sauberwischen. Beide Türen werden getrennt freigeschaufelt. Schaufel am Geräteraum ablegbar. Schneehaufen besitzen Kollisionen; fertige alte Spielstände bleiben erhalten.

## Test 0.8

Restaurierung mit zwei einmaligen Minispielen: Nägel am Fenster ziehen und den Eingang mit der Schaufel freiräumen. Danach hilft Jörg im Spiel beim Herrichten (40 Materialtaler); Weihnachtsdeko kostet weitere 20 Taler. Größere Garage, 10 % näherer Blick und stärkerer Schneefall.

# Mission Spieltag Â· FC Lachendorf

Mobiles 2D-Browserspiel im Querformat, Testversion 0.6. Live-Test: https://fclachendorf.github.io/mission-spieltag/

## Bereiche und Orientierung

Containerhof: Vereinsbasis, zwei ContainerrÃ¤ume und Garage. Dem Weg nach rechts folgen, um ins Trainingsfeld zu wechseln; dem Weg nach unten folgen, um zum Spieltag zu gelangen. Training fÃ¼hrt links zurÃ¼ck, Spieltag oben zurÃ¼ck. Die Wege mÃ¼ssen bis zum Kartenrand verfolgt werden. Die Minimap zeigt nur erkundetes GelÃ¤nde. Kartenfortschritt und Bereich werden lokal gespeichert. Bei Ãœbernahme Ã¤lterer SpielstÃ¤nde bleibt der Fortschritt bestehen, der Standort beginnt im neuen Containerhof.

Im Treffpunkt liegt ein interaktives Sammelheft mit 25 Originalkarten. Zwei Karten pro Ansicht, 13 Seiten. Die Bilder stammen aus dem Ã¶ffentlichen Vereinsarchiv im Repository FCLachendorf/FCLachendorf-Sammelheft und werden bei Bedarf von dessen Ã¶ffentlicher Bildquelle geladen. Das Spiel funktioniert ohne externe JavaScript-Bibliotheken; das Kartenheft benÃ¶tigt zusÃ¤tzlich eine Verbindung zu dieser Bildquelle.

## Spielen

Smartphone: Im linken Drittel berÃ¼hren und ziehen. Der Joystick erscheint am Finger. FÃ¼r Aktionen nahe herangehen und Gegenstand, TÃ¼r oder Schild gedrÃ¼ckt halten, bis der Ring voll ist. Beim Loslassen oder Weglaufen wird abgebrochen. Desktop: WASD/Pfeiltasten, E; alternativ Objekt mit der Maus halten.

Sechs GegenstÃ¤nde sammeln â†’ Container am Ausbau-Schild herrichten (40 Taler) â†’ Lichter (20 Taler) â†’ Pfand an der Garage einlagern (+40 Taler) â†’ Rasenheizung am Hauptplatz kaufen (40 Taler). ZusÃ¤tzlich nach der Renovierung im linken Materialraum: sechs Materialien aufnehmen und zu den passenden Regalen tragen (+20 Taler einmalig). Beide ContainertÃ¼ren sind benutzbar. Noch eine frÃ¼he Testversion, kein fertiges Spiel.

## Ohne Browserleiste

Vollbild-Knopf im Spiel, soweit unterstÃ¼tzt. Auf iPhone in Safari Ã¼ber Teilen â†’ Zum Home-Bildschirm hinzufÃ¼gen und Ã¼ber das neue Symbol starten. Auf Android Ã¼ber das BrowsermenÃ¼ installieren/zum Startbildschirm hinzufÃ¼gen. AbhÃ¤ngig von GerÃ¤t und Browser kann die Ansicht vom Vollbild abweichen. Die App bleibt online; es gibt keinen Offlinecache. SpeicherstÃ¤nde kÃ¶nnen zwischen normalem Browser und Home-Bildschirm-App getrennt sein.

## Dateien und Entwicklung

Statisches HTML/CSS/JavaScript, keine externen LaufzeitabhÃ¤ngigkeiten. `index.html`, `style.css`, `game.js`, `manifest.webmanifest`, `assets/`. Lokal Ã¼ber einen statischen Server starten, z.B. `python -m http.server 8080`. Tests: `node check-mobile.cjs` und `node check-fonts.cjs`. GitHub Pages: main, /(root). FÃ¼r ALL-INKL kÃ¶nnen die gleichen Laufzeitdateien hochgeladen werden.

Grafiken: Boden 32Ã—32, Kiste 64Ã—32, Spieler 64Ã—96, im Spiel 32Ã—48. Spielerdateien: player_front_s/w.png, player_back_s/w.png, player_left_s/w.png, player_right_s/w.png; _s steht, _w geht. Je Richtung wechseln die zwei Bilder. ZusÃ¤tzliche Bodenvarianten und Figurenanpassung folgen erst nach der Hauptspielschleife.

Speicherung: lokal, automatischer Spielstand, MenÃ¼ zum ZurÃ¼cksetzen. Keine Registrierung und keine Cloud-Synchronisierung. Siehe STATUS.md fÃ¼r den aktuellen Entwicklungsstand und ASSETS.md fÃ¼r die Asset-Konventionen. Schriften: Minecraftia fÃ¼r Texte und RasterForge fÃ¼r Titel, lokal in assets/fonts. Nunito bleibt als Fallback. Die DarstellungsgrÃ¶ÃŸen werden im Code festgelegt und sind unabhÃ¤ngig von der PixelgrÃ¶ÃŸe der PNG-Dateien.
