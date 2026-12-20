## Test 0.133 - Heft-Ueberschrift etwas kleiner

Das Wort zum Sonntag auf der Rueckseite um 8 % verkleinert; mittige Position und Vers bleiben bestehen. Nur CSS-Cacheversion angehoben.

## Test 0.132 - Das Wort zum Sonntag auf der Heft-Rueckseite

Auf der bestehenden Rueckseiten-Grafik steht im roten Balken jetzt Das Wort zum Sonntag. Der bisherige kurze Platzhalter wurde durch Simons drei Strophen aus der Vorlage ersetzt: Lewin/Muenzen/Leiter, Fritze/Bahnhofsluft, Moods und Alter Bahnhof. Wortlaut beibehalten, Antwort grossgeschrieben und mit Doppelpunkt verbunden. Vorhandene RasterForge-Ueberschrift und Minecraftia-Fliesstext, drei getrennte Strophen. Schriftgroesse und Textfelder skalieren mit dem Heft, ohne die Originalgrafik oder die Sammelheft-Navigation zu aendern.

Visuell im isolierten Browser bei 667x375, 844x390, 956x440 und 1920x1080 geprueft: Titel im roten Band, vollstaendiger Text im hellen Druckfeld, kein Textueberlauf und keine Browser-Ausnahmen. Cache-Version nur fuer die beiden geaenderten Laufzeitdateien (game.js und container-polish.css) erhoeht; unveraenderte Bild-/Audioadressen bleiben im Cache. Keine neuen Texturen oder Desktop-Aenderungen.

## Test 0.131 - Lesbare Grossansicht fuer die Homescreen-Vorfuehrung

Sichtbarer GUI-Button Video vergroessern unter dem Clip, mindestens 44 Pixel hoch und mit groesserer Schrift. Der Hinweis behaelt einen festen Bedienbereich, auch bei nur 315 Pixel hoher mobiler Browserflaeche. Zusatzhinweis zum direkten Weiterspielen steht bei den Erklaerschritten.

iPhone: vorhandenen nativen Video-Vollbildplayer direkt aus der Button-Geste oeffnen. Andere passende Browser: Fullscreen-API fuer die grosse Vorfuehrung mit ausgeblendeter Navigationsleiste anfragen. Ohne Unterstuetzung oder bei Ablehnung vergroessert dieselbe Ansicht innerhalb des Spiels; keine neue Datei, kein zweiter Player und kein Neustart des Clips. Sichtbare Rueckkehr zur Erklaerung, Pause/Abspielen, Escape-/Browser-Vollbild-Ende und iPhone-Ende-Ereignis. Titel/Weiterspielen raeumen den Vollbildzustand auf. Einmaliger Hinweisstand v3, damit die verbesserte mobile Erklaerung im Browser noch einmal erscheint; vorhandene Spielstaende bleiben erhalten.

Gezielte Browserpruefung fuer iPhone-/Android-Ansichten bei 667x315, 667x375, 844x390 und 956x440 mit sicheren Raendern. Button sichtbar/antippbar, Video deutlich groesser, Rueckkehr ohne Sprung oder Aenderung einer Pause, nicht verfuegbares/abgelehntes Vollbild, nativer iPhone-API-Aufruf aus echter Button-Geste sowie echtes Chromium-Vollbild und dessen Rueckkehr. Echte iPhone-Systemplayer-Steuerung bleibt am Geraet zu pruefen. Keine Desktoptexturen angefordert oder abgeglichen; bestehende Clips unveraendert.

## Test 0.130 - Homescreen-Clips, gemischte Bierponggegner und Endkarte

Zwei zwoelf Sekunden lange stumme MP4-Vorfuehrungen fuer iPhone/Safari und Android/Chrome, je mit dem vorhandenen Spiel und erkennbaren Beispiel-Browsermenues, Hinzufuegen/Installieren und Spielsymbol. Keine echten Handyaufnahmen. Text bleibt daneben. H.264/yuv420p/faststart, 768x432 bei 15 FPS, zusammen 303.219 Bytes. Poster statt Autoplay bei reduzierter Bewegung, eigener Pauseknopf, Pause beim Weiterspielen oder versteckter Seite. Laden erst beim mobilen Hinweis. Hinweis v2 einmalig; als Web-App und am Desktop weiterhin uebersprungen. Schritte anhand offizieller Apple-/Google-Hilfe formuliert.

Bierpong: keine sichtbaren Trefferquoten oder Levelnummern. Koepfe jetzt 80 statt 60 CSS-Pixel, gleiches Auswahl-GUI/Pfeil/Gradient. Zufallsreihenfolge und individuelle Trefferwerte im bestehenden Spielstand gespeichert. Grundwerte auf 40/60/75/90/100 % erhoeht, bis vier Prozentpunkte Variation; Samuel exklusiv 100 %, Chrissi/Lewin 96-99 %. Pong-Goetter mit 20 % Aufsetzerchance und derselben Tisch-/Becherphysik wie der Spieler, inklusive zweitem Becher. Laufende alte Runden erhalten die neuen Werte fuer kommende Wuerfe ohne laufende Flugbahn zu veraendern.

Endkarte: Pokalfinale/Elfmeterschiessen und Taler-aus-Aufgaben-Zeile entfernt. Vorhandene Taler-, Ball- und Pokalicons plus Pixeluhr neben den Zahlen, an sichtbaren Fontmetriken ausgerichtet. Figur vom Kopf bis zur Mitte des Oberkoerpers neben Gespielt mit/Name, auch fuer alte Karten per gespeicherten Namen. Neue Karten bewahren zusaetzlich die Charakter-ID. Hintergrund, Schrift, Exportformat und mobiles Teilen bleiben.

Pruefung: 30.000 Botwuerfe ueber alle 20 Gegner, Samuel 1.500/1.500 Treffer, Pong-Goetter-Aufsetzeranteil nahe 20 %. Speicherung von Variation/Reihenfolge, Migration, normale Flugphysik, echte UI-Aufsetzer des Bots mit zwei Bechern und bestehende Spielermechanik bestanden. Browserpruefung mit/ohne Bierpongrang, Bildicons/Charakterzuschnitt, nativer Share-Dateivorbereitung, Videos/Wiedergabe/Pause, reduzierter Bewegung, Tastaturfokus und bestehendem Spielstand. Kleine/grosse Querformate, sichere Raender und iPhone-/Android-Weiter-Button geprueft. Keine neuen Desktoptexturen angefordert oder abgeglichen; alle neuen Demo-Artefakte aus vorhandenen Spielbildern und eigener UI-Zeichnung erzeugt.

## Test 0.129 - Bierpong-Stufen, Aufsetzer und mobile Abschluesse

Fuenf Gegnerstufen in Simons Reihenfolge mit Ziel-Trefferquoten 20/40/60/75/90 %. Mittig ausgewaehlte horizontale Portraetliste, Original-Abwaertspfeil, Level ueber jedem Kopf und abgestuft ausblendende Nachbarn. Siege als status_success am Portraet, dauerhaft gespeicherte Siegmenge und Rang Ultimativer Bierpong-Gott nach allen 19 auswaehlbaren Gegnern. Rang bleibt verdient und wird beim erneuten Oeffnen auch alter Abschlusskarten eingeblendet.

1,5 aktive Sekunden Zielen ab echtem Ziehen, danach automatischer Wurf ohne Doppelwurf bei spaeterem Loslassen. Neuer Aufsetzer-Schalter, berechneter Tischkontakt mit Geschwindigkeitsverlust und anschliessend freie zweite Becherwahl; Bonusauswahl wird mitgespeichert. Optionale Anleitung unten links neben Verlassen, Runde waehrenddessen pausiert. Neue Originale assets/sounds/pong_bounce.ogg, pong_cup.ogg und assets/gui/selection_arrow_down.png: genau drei genannte Dateien gelesen, SHA-256 geprueft und bytegenau kopiert; Desktop-Quellen unveraendert.

Drehkorrektur: stabile Messung ueber zwei Animationsframes, ResizeObserver, Abgleich tatsaechlicher Canvas-Masse und neuer Transform bei jeder Zeichnung. Mobil einmaliger freiwilliger Homescreen-Hinweis nach Titel-Start fuer iPhone/Safari und Android/Chrome, inklusive In-App-Browser-Hinweis; vorhandene Web-App und Desktop ueberspringen ihn.

Story-PNG vor dem Klick vorbereitet, Speichern mobil per nativer Datei-Teilen-Funktion mit echter Buttonaktivierung. Ohne Unterstuetzung Bildvorschau fuer langes Beruehren; Desktop-Download bleibt. Foto-/Galerie-Aktionen bestimmt das Betriebssystem, kein direkter stiller Schreibzugriff auf Fotos. Anleitungstexte anhand offizieller Apple-, Google- und MDN-Dokumentation geprueft.

Pruefungen: 3.000 Botwuerfe je Stufe (19,0 / 41,3 / 58,8 / 74,3 / 89,7 %), 48 Aufsetzerkonstellationen, Bonus- und Siegstand-Wiederherstellung, letzter Becher, Timer, echte Touch-/Mausgesten und normale Flugphysik. Browser bei kleinen/grossen Querformaten, wiederholte Drehung, Dateiteilen mit PNG/Benutzergeste und Vorschau-Fallback, mobile Homescreen-Wege, Siegmarkierung und Rang auch auf zuvor erzeugter Storykarte. Echte iPhone-Safari-Rotation und native Betriebssystem-Fotos-Aktion bitte beim Spielen gegenpruefen; isoliertes Chromium kann diese nicht vollstaendig ersetzen.

## Test 0.128 - Spielbares Bierpong mit Originaltexturen

Vier neue PNGs im Desktopbereich assets/minigames/beerpong gezielt gelesen und bytegenau uebernommen: Tisch 320x240, beide Becher 32x40, Tischtennisball 16x16. Keine anderen Desktopdateien oder Quellbilder veraendert. Vorhandenen Welttisch beibehalten; bedienbarer Einstieg neben dessen rechter Seite nach aktiver Weihnachtsdeko, ausserhalb von Tisch-/Bankkollisionen.

Gegnerauswahl aus vorhandenen Spielfiguren und Portraetrahmen, eigenes Gesicht ausgeschlossen. Horizontaler Touch-Scroll ohne versehentliche Auswahl, Tastatur-/Buttonbedienung. Sechs gegen sechs Becher, abwechselnde Wuerfe, gemeinsames Ergebnis-GUI und erneute Gegnerauswahl. Keine neuen Titelboxen, Tafeln oder Container; vollstaendige Originaltischgrafik, Randportraets und Zahlen, Verlassen unten links. Vorhandene gedimmte Umgebung und native Spielbuttons.

Mobile Wischlaenge/Kraft und seitliche Richtung, kleine Zielhilfe, identische Maussteuerung. Reale berechnete Ballhoehe mit fester Zeitschrittphysik, Tisch-/Becherrand-/Becherwandabprallern, absteigender Becheroeffnungspruefung, Schatten und Verdeckung beim Versinken. Der Bot nutzt dieselbe Physik mit Zielstreuung, keine nachtraeglich vorgegebenen Treffer. Inklusive Kurzgesten-/Pointercancel-Schutz und Primary-Pointer-Filter.

Lokaler Spielstand speichert Gegner, Becher und laufende Wurfphase. Verlassen, Neuladen, versteckte Seite und Hochformat pausieren; Rueckkehr passt das Canvas an. Welt-/Minimaprendering und NPCs werden waehrenddessen angehalten. Portraets nur bei Aenderung gezeichnet, Speicherung bei Phasenwechseln und begrenzt waehrend laufender Animation. Keine Aenderung von Talern, Pflichtfortschritt oder bisherigen Belohnungen. BIERPONG-PLAN.md auf umgesetzten Stand aktualisiert.

Pruefung: zwoelf zentrierte Wuerfe in beide Richtungen, Treffer bei 20/30/60/120 FPS, normale und Rand-/Wandabpraller, skalierungsunabhaengige Wischdaten, gespeicherter Flug und vollstaendige Sechs-Becher-Partie ohne Doppelzaehlung. Echter Browser bei 667x375, 844x390 und 1920x1080 mit Touch-Scroll, echtem Wischen, Maus, Pointercancel, sichtbarem Treffer, beiden Ansichten der Auswahl, bestehendem Ergebnis-GUI, Rueckkehr und Seitenneuladen sowie Drehung ohne Spielverlust. Taler unveraendert. Bestehende Sammlerrouten, Aufgabenziele, Trainingsserien und Kauf-/Belohnungslogik bestanden. Keine Browser-Ausnahmen. Echtes iPhone bleibt fuer subjektives Wurfgefuehl zu spielen.

## Test 0.127 - Gleichzeitige Trainingsmarker und PC-Taskleiste

Alle drei noch nicht aufgebauten Trainingsstationen erhalten gleichzeitig die vorhandenen Objective-Ringe und Marker. Freie Aufbaureihenfolge bleibt erhalten; bereits gebaute Stationen verschwinden aus den Zielen. Der Richtungspfeil orientiert sich am naechsten fehlenden Stationspunkt. Fruehe Interaktionskreise fuer Fenster, Telefon und Rasenheizung entfernt: Fenster erst nach dem ersten Trainingsabschluss, Telefon nach Fenster/Schnee, Heizung erst nach Container/Material/Pfand. Wiederholungen nach abgeschlossenem Spiel bleiben.

Trainingsanleitung passt sich an den gespeicherten Parcoursabschluss an: davor gesamte Vorfuehrung, danach nur neun Sekunden Schussanleitung mit Richtung, Hoehe und Kraftkontrolle. Gleiche Anleitung-Schaltflaeche, kein weiterer Hilfeknopf. Tutorial pausiert die aktive Mechanik wie bisher.

PC-Verlassen und Nah-/Gesamtansicht sind jetzt echte Windows-Schaltflaechen innerhalb der Taskleiste. Externe Leiste und ihr reservierter Bildschirmbereich entfallen. Taskleiste 40 Pixel, Fenstersymbole groesser; Safe Areas weiter beruecksichtigt. Beide Ansichten bleiben bedienbar, Startmenue begrenzt sich auf die verfuegbare Monitorhoehe und laesst sich scrollen. Bestehende normalisierte Symbolpositionen und verschobene eigene Anordnungen bleiben gespeichert. Ueberfluessige Winalachs-Fusszeile entfernt.

BIERPONG-PLAN.md dokumentiert den vorhandenen Assetbestand, eine mobile Wischmechanik, Ball-/Becherrandphysik, Gegnerportraets aus vorhandenen Figuren und vier zuerst benoetigte neue Texturen. Minispiel noch nicht als fertiges neues Spiel eingebunden; Welt-Tisch unveraendert. Feste Kamera von Rot nach Blau vermeidet eine zweite Pflichtperspektive; weitere Regeln/Perspektiven erst nach getestetem Kern.

Pruefung: freie Stationsreihenfolge 3-1-2, Markerzahl 3/2/1, Aufgabenfreischaltung und Heizung-Wiederholung bestanden. Trainingsmaterial-/Serien- und Sammlerrouten-Pruefungen bestanden. Echter isolierter Browser bei 667x375, 844x390 und 1920x1080: PC-Buttons innerhalb der Taskleiste anklickbar in beiden Ansichten, Taskleiste am blauen Bildschirm, Nahansicht nutzt volle Hoehe, Mines-Raster/Abrechnung/Wechsel, Plinko, Tippfelder und Winalachs unveraendert funktionsfaehig. Schussanleitung nach Parcours ohne Laufteil und vollstaendige Anleitung davor geprueft. Keine Browser-Ausnahmen. Echte iPhone-Safari-Abnahme weiterhin durch Spielen pruefen.

## Test 0.126 - Bedienbarer Vereins-PC und ruhigere Vereinsanlage

Training: Verlassen statt Zurueck, daneben wieder Anleitung mit der vorhandenen Schuss-/Parcoursvorfuehrung. Anleitung pausiert die Trainingsmechanik. Finale-Steuerung unveraendert.

NPCs gehen mit 100 bis 112 statt 128 bis 136; Platzrunden mit 108. Z-Laeufe: lange Seiten im Gehen mit 82, Diagonalen mit 146. Laengere Ruhepausen. Ein Teil der Personen bevorzugt bei Ortswechseln echte Wege und Pflaster, andere nutzen weiterhin direkte freie Wege. Trainingslaeufe bleiben auf ihren vorgesehenen Strecken. Gewichtete kollisionsgepruefte Wegsuche mit zwischengespeicherten Nachbarschaften; kein staendiges Neuberechnen je Frame. Bestehende Aktivitaetsreservierung, Gespraeche und Ballholen bleiben.

PC: separate sichtbare Bedienzeile mit hohem Stapelrang in beiden Ansichten, Monitorbild verdeckt keine Buttons mehr. Taskleiste sitzt an der Unterkante des tatsaechlichen blauen Bildschirms, kein verschobener Innenausschnitt. Nahansicht mit 42-Pixel-Symbolen und 116x72-Pixel-Treffbereich; kleine Gesamtansicht nutzt kompakte Symbole. Native Apple-Auswahloptik fuer die Tippfelder abgeschaltet, eigene eckige Felder mit Pixelpfeil. Der systemeigene geoeffnete iOS-Auswahldialog bleibt eine Betriebssystemfunktion.

Mines: Spielen bestaetigt nur den Einsatz. Erst das erste angeklickte Feld startet und belastet eine Runde atomar; Ergebnis-Weiter spielen bereitet das leere Raster ohne neue Abbuchung vor. Jederzeitiger Spielwechsel zwischen Runden. Einsatzaenderung erfordert neue Bestaetigung. Bestehende Explosion und sichere-Feld-Vignette bleiben. Plinko: eine, drei oder fuenf leicht versetzt zugleich fallende Kugeln pro bestaetigtem Start, Einsatz pro Kugel und Gesamtkosten sichtbar. Eine Buchung des Gesamteinsatzes, Auszahlung ist die Summe der je Kugel abgerundeten Gewinne; feste Pfade beim Speichern erhalten.

Winalachs behaelt 16 Sekunden. Weniger Nebeneignisse, innerhalb beider Haelften lesbarer verteilt, langsamere Spielerlaufwege. Statistiken optisch getrennt und auf kleinen Hoehen kompakter; letzte drei Aktionen bleiben sichtbar. Neue Maerkte fuer gelbe Karten (hoechstens/mindestens zwei beziehungsweise drei) und rote Karten (keine, mindestens eine, mindestens zwei). Eigene exakte Kartenverteilung unabhaengig von Torwahrscheinlichkeiten: Kombiquote und Abrechnung verwenden dieselben Ereignisse. Alte gespeicherte Spielausgaenge/Quoten bleiben unveraendert.

Funktionsreferenzen: manuelle Mines-Ablaeufe und parallele Plinko-Kugeln in den offiziellen Spielbeschreibungen https://stake.com/blog/how-to-play-mines-on-stake und https://stake.com/blog/how-to-play-plinko-on-stake; technische Select-Darstellung nach https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/appearance. Eigenes Pixel-GUI und ausschliesslich fiktive Taler bleiben erhalten.

Pruefung: gezielte echte Browserpruefung mit 667x375, 844x390 und 1920x1080: beide PC-Ansichten, sichtbare und tatsaechlich anklickbare Verlassen-/Umschaltbuttons, Taskleistenkante, Symbole, Mines ohne Sofortabbuchung/nach Ergebnis ohne Zwangsneustart, Spielwechsel, fuenf Plinko-Kugeln, sechs Tippmaerkte, eckige Selects, drei sichtbare Aktionen und Trainingshilfe. 600 simulierte Sekunden mit allen NPC-Aktivitaeten, Kollisionspruefung, Ballholen, Tempo und Wegalternative; 250 Karten-Abrechnungen, exakte Kombiquoten, gespeicherte Mehrkugel-Pfade, einzelne Auszahlung und atomarer Mines-Start. Bestehende Trainingsserien und Uwe-/Gespraechspruefungen bestanden. Echte iPhone-Safari-Abnahme fuer Bediengefuehl bleibt offen.

## Test 0.125 - Vereins-PC und letzte GUI-Details

Vereins-PC startet ohne kuenstlichen Monitorrahmen bildschirmfuellend; Gesamtansicht mit Originalmonitor bleibt umschaltbar. Verlassen/Gesamtansicht bleiben unten links, ueberfluessiger Fenstersatz entfernt. Coin, Mines und Plinko oeffnen maximiert. Eckige groessere Einsatzfelder mit ausreichend Platz fuer Minecraftia-Ziffern; Mines-Raster richtet sich nach der tatsaechlich freien Hoehe, ohne Einsatzzeile oder letzte Reihe abzuschneiden.

Mines zeigt sichere Felder mit gruener Vignette, Minen mit kurzem pixeligem Explosionsblitz vor dem Ergebnis. Weiter spielen startet genau eine neue Runde und zeigt deren Einsatz direkt am Button. Kopf und Zahl sind zwei Schaltflaechen mit animierter Muenze dazwischen: Spielen bestaetigt den Einsatz, die Seite startet die einzelne Runde; jede Einsatzaenderung erfordert erneute Bestaetigung. Plinko mit groesserem rotgoldenem Feld, leuchtenden Pins, kurzer Kugelspur und ausgepraegteren ballistischen Rueckspruengen. Einsaetze bleiben sichtbar und werden fuer alle Spiele auf das verfuegbare Guthaben begrenzt; kein automatischer Spieleinsatz ohne Klick. Auszahlungen und Gewinnwahrscheinlichkeiten unveraendert.

Winalachs: 16 Sekunden insgesamt, zwei Haelften von je 7,25 Sekunden plus 1,5 Sekunden Halbzeit. Weniger zufaellige Nebeneignisse, jeweils drei letzte Aktionen mit Farbsymbolen, kompakte Statistik. Spieler mit unterschiedlichen Phasen, Laufwegen und Ballorientierung statt gespiegelten Teams. Ergebnis-Weiterleitung zur Begegnungsauswahl. Gespeicherte laufende 53-Sekunden-Spiele werden zeitlich umgerechnet; feststehende Resultate bleiben erhalten.

Abschlussbild nach jedem gespielten Finale direkt im normalen Menue erneut aufrufbar. Erneutes Ansehen erzeugt keinen weiteren Dank. Fundstuecke mit grosser mittiger Grafik, zentriertem Titel darueber und lesbarem Text darunter. Zusaetzliche Anleitung-Buttons fuer Schnee und Fenster entfernt; erste automatische Vorfuehrung und Hinweis bleiben. Containerabschluss und Dank erst zurueck auf dem Vereinsgelaende aus 0.124 bleiben erhalten.

Pruefung: isolierter echter Browser bei 667x375, 844x390 und 1920x1080: bildschirmfuellender PC, Einsatzfeld/Raster ohne Ueberlagerung, einmalige Abbuchung, direkter Mines-Neustart mit 120/70/50, Kopf/Zahl und Einsatzbestaetigung, 16-Sekunden-Spiel mit Halbzeit und Rueckkehr zur Auswahl, mittige Fundstuecke und Abschlussbild im Menue. Keine Browser-Ausnahmen. 180 konsistente Fussballsimulationen, Einzelabrechnung und Spielstanderhalt, 50 Mines-/Plinko-Runden und acht sichtbare Pinspruenge bestanden. Container-/Uwe-Ausloeser und Finale-Abschlussvarianten einschliesslich gespeicherter Danke-Phase bestanden. Subjektives Ballgefuehl und Klang auf echtem iPhone bleiben der Spielabnahme vorbehalten.

## Test 0.124 - Containerabschluss und Dank auf dem Vereinsgelaende

Neuer container-ready-Hinweis nach Materialsortieren und Pfandspiel, vor Anschluss der Rasenheizung. Optionale Deko ist keine Voraussetzung. Nutzersatz grammatikalisch geglaettet. Kennung wird gespeichert, dadurch kein staendiges Wiederholen.

Dank nach Sieg und Niederlage erst nach Schliessen der Abschlusskarte auf der Weltkarte: Finalszene, Konfetti und Crowd-Audio werden vorher beendet, Weltbild sofort gezeichnet, Uwe verwendet die normale Welt-Sprechblase. Dank-Endbutton lautet Alles klar statt erneut Zum Vereinsgelaende. Gespeicherte thanks-Phase setzt beim Laden direkt auf dem Gelaende fort, ohne Finalszene erneut zu oeffnen. Abschlusskarte erneut ansehen loest weiterhin keinen weiteren Dank aus.

Gezielter Browsertest fuer beide Dankvarianten einschliesslich gespeicherter thanks-Phase und Container-Ausloesertest bestanden. Finale-Regressionspruefung auf neuen Welt-Uebergang angepasst. UWE-DIALOGE.md aktualisiert.

## Test 0.123 - Uwes neue Dialoge und laengere NPC-Gespraeche

Nutzervorlagen sprachlich geglaettet und nah am Wortlaut eingesetzt. Trainingsmaterial in materials zusammengefuehrt, Schneeanweisung in practice-done; training, snow, tidy und zusaetzlichen complete-Dialog aus dem aktiven Ablauf entfernt. practice-done hat je nach drei ersten Treffern oder vorherigen Fehlversuchen eine andere erste Seite. Container-Hinweis erst beim Betreten eines Innenraums, Kioskhinweis erst nach fertigem Kreiden. Sieg-/Niederlagen- und Danke-Seiten wie vorgegeben, inklusive 25-Taler-Scherz; Kaufpreise unveraendert. UWE-DIALOGE.md entspricht dem neuen Stand.

NPC-Gespraeche dauern zwoelf Sekunden mit vier etwa dreisekuendigen Sprechphasen. Jede Antwort verwendet ein anderes Originalmotiv als die unmittelbar vorherige Blase. Linke Person verwendet gespiegelte Grafik, rechte das Original mit entsprechendem Zipfel. Gespraechsorte bleiben reserviert.

Pruefung: gezielte Text-/Ausloesertests, 12-Sekunden-Gespraech mit Antwortwechsel und Spiegelung, 600-Sekunden-NPC-Simulation und Hof-/Spielstandlogik bestanden. Browser fuer Karten-/Kaufhinweise, Original-Sprechblasen und Finale-Abschlussvarianten geprueft.

## Test 0.122 - Schnellere Minimap, Kaufhinweise und Original-Sprechblasen

M oeffnet und schliesst am PC die Karte, ohne Bildschirmhinweis. Keine Reaktion in Eingabefeldern, anderen Dialogen oder bei gehaltenem M; Grossbuchstabe ebenfalls unterstuetzt.

Kleine Karte hat harten dunklen Erkundungsschatten. Terrain und Schatten werden direkt in einem kleinen Hintergrundbild von Minimapgroesse vorbereitet; kein grosses verschwommenes Nebelbild mehr fuer die kleine Karte. Hintergrund nur bei geaenderter Erkundung oder Ausbau neu; Spieler und Marker getrennt, im Stillstand kein erneutes Zeichnen. Die grosse akzeptierte Karte bleibt weich und optisch unveraendert. Weltbild wird hinter pausierender Karte und Menue nicht weiter neu gezeichnet. Offene Kreideziele verwenden Set-Abfragen statt wiederholter linearer Array-Suchen. Vergleich in demselben isolierten Desktop-Browsertest, je 180 Updates: Aufdecken 963,2 ms vorher, 78,6 ms nachher; dabei 180 Blur-Durchlaeufe vorher, null nachher. Stationaer null Minimap-Zeichenaufrufe statt 540. Keine Aussage ueber reale iPhone-FPS.

Kreiden bringt einmalig fuenf Taler ueber den gespeicherten Linienabschluss. Kein Mehrfachgewinn beim Laden oder Wiederholen; schon abgeschlossene 0.121-Spielstaende erhalten die fuenf Taler still im Guthaben. Neue Finale-Abschlussstatistiken zaehlen die Belohnung mit.

Geldmangel bei Container, Weihnachtsdeko, Heizung, Tribuene, Kiosk und kostenpflichtigem neuen Finalantritt: kurze zentrale dunkelrote Nachricht mit exaktem Fehlbetrag und rote Vignette. Keine Wiedereinfuehrung allgemeiner Aktionsmeldungen. Erst dieser gescheiterte Kauf setzt das gespeicherte Trainingsziel. Genug Guthaben oder abgeschlossener Kauf setzt es zurueck und fuehrt wieder zum Ausbau. Telefon: erst richtige Nummer und Hoererklick pruefen die Zahlung; bei Geldmangel schliesst es in den sichtbaren Hinweis, ohne Kauf und Anruf. Andere fehlende Voraussetzungen loesen keine Trainingsumleitung aus.

Windows-Zugriff wieder vorhanden. Genau zehn originale assets/characters/bubble_1.png bis bubble_10.png vom Desktop gelesen und bytegleich uebernommen, je 49x42 Pixel. Keine Quelldatei veraendert und keine der zwoelf Library-Alternativen benutzt. Gespraeche zeigen ein konsistentes zufaelliges Thema aus den zehn Originalen; vorhandene kurze Dauer bleibt.

UWE-DIALOGE.md enthaelt die unveraenderten Texte mit stabilen Kennungen, 18 festen Faellen (inklusive beider Danke-Varianten), 32 Sprechblasenseiten, Ausloesern und dynamischem Aufgabenhinweis. Markiert ungenutzten tidy-Text, alten complete-Text und den bereits ueberholten Heizungsauftrag in matchday. Noch keine Uwe-Texte geaendert; Nutzer liefert seine Fassungen.

Pruefung 0.122: Geldmangel-/Wegfuehrungsmodell fuer alle sechs Kaufarten, Erhalt des Guthabens bei Ablehnung, Speichern/Laden der Trainingsumleitung, Rueckkehr nach genug Geld und einmalige Kreidebelohnung samt Finale-Statistik bestanden. Browser: M/Shift-M, kein Wiederholen beim Halten oder in Eingabefeldern/Menue, sichtbarer exakter Kiosk-Fehlbetrag, zeitliches Verschwinden, gueltiger Telefonanruf ohne genug Geld, +5 Kreiden und gruene Vignette, alle zehn Originale geladen sowie tatsaechlich gerenderte bubble_1/bubble_10 geprueft. Bestehende Karten-/Menuepruefung auf fuenf Viewports samt Safe Areas, Zoom, Drehung und Innenkarte bestanden. Aktueller Finale-v113-Test mit sechs Abschlussvarianten und unterbrochenem Schuss bestanden. Hof-/Spielstandlogik, 600-Sekunden-NPC-Test, Trainingsserie, Audio und Feedback bestanden. Historischer v101-Finale-Browsertest bricht im alten starren Schussablauf ab; identischer Fehler mit unveraenderter 0.121-Spielquelle reproduziert, daher kein neuer 0.122-Fehler und keine Produktionsaenderung daran. Echte iPhone-FPS und subjektive Bewegungsabnahme bleiben offen.

## Test 0.121 - Schlichte Karte und Pause, ruhigere Hintergrundfiguren

Die Gesamtkarte ist ein transparentes Popup mit ausschliesslich Schliessen und Legende. Keine Werkzeugleiste, Sprungtasten oder Gesamttitel mehr. Aussenbereiche grenzen direkt aneinander; Hof-/Trainingsweg und Weg zum Spielfeld treffen sich ohne Verbindungslinien. Originale Bodentexturen samt Uebergaengen, proportionale Originalgebaeude, gespiegelte environment-Tribuene, Spieler-Sprite statt Richtungspfeil und dunkelrote Beschriftungen. Container/Geraeteraum auf gleicher Beschriftungshoehe. Ein gemeinsamer weich ausgesparter dunkler Erkundungsnebel statt Rautenmuster; keine sichtbare Aussenkarte im Container. Ziehen, Zweifinger-Zoom und Mausrad bleiben, Zoomanker beruecksichtigt zentrierte Kartenraster. Die Karte pausiert auch die aktive Spielzeit. Zwischenspeicher und Zehn-Millionen-Pixel-Grenze bleiben.

Pause zeigt nur Weiterspielen, Musik/Geraeusche mit An/Aus und Reglern, Zum Titelbildschirm und den Abenteuerfortschritt. Vorhandenes GUI mit dunkelrotem Innenfeld und Originalbuttons. Test-/Entwicklerfunktionen bleiben technisch erhalten, sind aber verborgen und nicht fokussierbar. Fortschritt ueber Hauptaufgaben mit Teilfortschritt; optionale Deko und Wiederholungen erhoehen ihn nicht. 100 Prozent nach Pokalsieg. Individuelle Audioeinstellungen bleiben erhalten.

Keine zusaetzlichen Anleitung-Buttons bei Tribuene, Kiosk, Heizung, Pfand, Materialsortieren und Training. Erste automatische Vorfuehrung und vorhandene Hinweis-Funktionen bleiben erhalten, ebenso Finale-Hilfe. Erfolgreiches Kreiden loest genau einmal Erfolgston und gruene Vignette aus, auch bei Wiederholung. Unteres Tor und hintere Kollisionskante vier Weltpixel hoeher.

NPC-Gehen 128 bis 136 bei Spielertempo 140; Laufrunden 140. Z-Laeufe: lange Seiten joggen mit 136, Diagonalen mit 150; direkte freie Wege erlauben echte Diagonalen. Pro Bereich nur eine Lauf-/Fussballaktivitaet und ein Kleintorschuetze; Aufenthaltsorte und weitere Routenziele werden reserviert. Paarbildung unterbricht keine Laeufe. Gespraeche dauern 4,5 bis sechs Sekunden. Feste Passpositionen statt winziger fortlaufender Laufbewegungen verhindern Stand-/Gehflackern. Nach jedem Paartorschuss laeuft der Schuetze zum Ball und bringt ihn an seinen Platz zurueck, bevor weitergespielt wird.

Offen: Die zehn eigenen bubble_1 bis bubble_10 im lokalen Desktopordner assets/characters sind im GitHub-Stand nicht vorhanden. Diese Cloud-Sitzung hat keinen Zugriff auf den vorherigen Windows-Desktop. Keine der zwoelf abweichenden Library-Vorlagen uebernommen. Exakte zehn Dateien als Anhang oder in GitHub werden noch benoetigt; bis dahin bestehende einfache Gespraechszeichen.

Pruefung: 600 simulierte Sekunden mit bis acht NPCs, allen vier Bereichen, Z-Diagonalen, Aktivitaetsreservierung und Geschwindigkeitsgrenze; gezielter Stadion-Paartest mit Ballholen und Rueckkehr; maximal sechs Sekunden Gespraech. Kreiden-Einmalsignal, Torversatz und Fortschritt 0/Teilstand/100 bestanden. Browser 667x375, 844x390, 956x440, 1920x1080 und 390x844 einschliesslich Safe Areas: Menue, Stumm/Regler, Titelrueckkehr, Kartenbedienung, Nebel, Zweifinger-Zoom ohne Seitenzoom, Drehung, Puffergrenze und Spielstanderhalt. Keine Browser-Ausnahmen. Bestehende Hof-/Spielstandlogik, Audio, Trainingsserie und Feedback bestanden; sechs Finale-Abschlussvarianten samt unterbrochenem Schuss bestanden. Optik per Screenshot geprueft. Echte iPhone-Abnahme fuer Bewegungsgefuehl und Karte bleibt offen.

## Test 0.120 - Neue Vereinskarte, klare NPC-Aktivitaeten und Original-Ergebnisse

Minimap rechts oben als echte bedienbare Schaltflaeche im bestehenden GUI-Panel, mit proportionaler Kartenzeichnung und Bereichsname. Kleine Originalgebaeude, Baeume und vereinfachte Wege/Rasenflaechen statt blosser Rechtecke. Antippen oeffnet eine native pausierende Kartenansicht: Containerhof oben links, Trainingsfeld rechts, Spielfeld darunter mit Verbindungen. Nur persoenlich erkundete 64er-Zellen sichtbar, ungefundene Bereiche bleiben dunkel. Bereichstitel bleiben lesbar; Gebaeudenamen erst bei ausreichend grosser Darstellung, ohne verratene unbekannte Orte. Container, Geraeteraum, Telefon, Kiosk, Tribuene, Heizung, Parcours und Bank beschriftet. Heller Richtungspfeil fuer Standort, goldener Auftrag und bereits entdeckte Fundstuecke. Keine Reisefunktion oder Fortschrittsaenderung.

Karte mit Gesamtansicht, Bereichsauswahl, Mein Standort, Plus/Minus, Mausrad, Ziehen und Zweifinger-Zoom. Browserzoom bleibt auf 1. Im Container ausschliesslich Material-/Pfandraum und Treffpunkt mit Moebeln, PC, Ausgaengen und eigener Erkundung, ohne Aussenkarte. Sichere Raender, Erreichbarkeit auch nach Drehung und bewusst bestaetigtem Hochformat. Kleine Karte auf 12,5 Aktualisierungen/s begrenzt, statische Karten-/Nebelbilder zwischengespeichert. Maximal zehn Millionen Pixel fuer den grossen Kartenpuffer; beim Schliessen freigegeben.

Hintergrundbevoelkerung nutzt Meilensteine als Obergrenze statt Sofortspawn. Zielbelegung schwankt mit der Zeit, Neuankoemmlinge zeitversetzt (nach dem ersten Besucher sieben bis 19 Sekunden Abstand), einzelne Leute verlassen das Gelaende wieder. Taetigkeitswahl bevorzugt wenig belegte Bereiche, hoechstens zwei Containerbesucher. Normales Tempo 104 bis 128 statt 30 bis 43; Laufrunden etwa 188 bis 191 und damit schneller als die Spielfigur (140). Echte komplette zwei Runden am Trainingsfeld beziehungsweise gekreideten Hauptplatz, zwei Kleintorschuesse mit Anlaufpose, sichtbarem Ball und Ballholen, Pausen an sinnvollen Orten, Regal-/PC-/Treffpunktbesuche im Container. Wechselnde Zweiergespraeche mit kleinen Pixel-Sprechzeichen, Beerpong nur mit Deko und Heizung, Paesse/Torschuesse nach Kreiden. Alle Stillstandsphasen setzen walking zurueck.

NPCs wechseln Aussenkarten jenseits der tatsaechlichen Bildraender; sie verwenden eigene Randkorridore statt der innen liegenden Spieler-Portalkreise. Unten genug Abstand fuer eine komplett verdeckte Figur. Containerbesuche hingegen durch die Tuer. Bestehende echte Hindernisse und Tiefensortierung bleiben, keine NPC-Kollision fuer Spieler und keine aufdringlichen Dialoge. Fussbaelle 50 Prozent groesser (10,5 statt 7 Weltpixel); Beerpongball bleibt klein. Schritte nach tatsaechlichem Untergrund und Ballkontakte mit quadratischer Entfernungsabnahme bis 220 Pixeln. Nur drei naechste Figuren im selben Innen-/Aussenbereich hoerbar; kurze Segmente, gemeinsame Taktbegrenzung und bestehender Geraeuschregler/Stummschaltung. Keine zusaetzliche Musik.

Ergebnisfenster mit gelieferten separaten result_panel_sucess.png und result_panel_fail.png (Originalschreibweise erhalten), vorhandenen status_success/status_fail und bestehenden Buttons. Eigene alte Stern-/Kreuzgrafik und CSS-Zierrahmen entfernt. Vollstaendiger angeforderter Originalabgleich: 597 Bilder geprueft, fuenf bytegenau uebernommen: gui/panel_main.png, gui/result_panel_fail.png, gui/result_panel_sucess.png, gui/status_fail.png und props/goal_small.png. status_success bereits gleich. Keine Bearbeitung oder Aenderung der Desktopquelle.

Pruefung: 800 simulierte Sekunden mit unterschiedlicher Belegung bis acht Personen, allen vier Bereichen, neun Taetigkeiten, drei Paaraktivitaeten, 132 Zonenwechseln, Schritten und Ballkontakten; keine Hindernisverletzung und keine haengende Laufpose. Browserpruefung mit 667x375, 844x390, 956x440, 1920x1080 und 390x844 einschliesslich asymmetrischer Safe Areas: klickbare Minimap, Erkundungsschatten, Standort-/Bereichszoom, Innenansicht, Original-Panels und Fortschrittserhalt. Echte Zweifinger-Gesten ohne Seitenzoom, Drehung bei offener Karte und Pufferbegrenzung bestanden. Nahe/ferne NPC-Audioausloesung, quadratische Lautstaerke, Stumm und bestehende Audioeinstellungen getestet. Trainingsserie, Hof-/Spielstandlogik, Feedback und sechs Finale-Abschlussvarianten samt unterbrochenem Schuss bestanden. Subjektiver Klang und Bewegungsgefuehl auf echtem iPhone sowie kompletter Enddurchlauf bleiben offen.

Naechste Nutzerplanung: Vereins-PC reinigen/abstimmen, dann konkrete Uwe-Dialoge nach Nutzervorlage, Rueckseite des Vereinshefts und bei verbleibender Zeit Beerpong. Container selbst derzeit vom Nutzer abgenommen.

## Test 0.119 - Lebendiges Vereinsgelaende und Finale-Anleitung

Bankwaermer Aaron bleibt nach dem Training auf seiner Bank und spricht ausschliesslich nach einer bewussten Interaktion. Der Naehe-Autostart ist entfernt, Kopfverfolgung und hoehere Stimme bleiben. Name Bankwaermer Aaron (mit Umlaut im Spiel), Satz mit abschliessendem Punkt, Sitzposition zwei Weltpixel nach links und einen nach oben.

Pfandspiel wird erst nach vollstaendigem Materialsortieren angeboten. Dieselbe Voraussetzung gilt direkt beim Oeffnen, nicht nur beim Marker. Das untere Stadiontor steht 20 Weltpixel hoeher; Rueckwandkollision folgt. Roter Schluessel drei Weltpixel hoeher, ab Spielbeginn sichtbar, Hinweis exakt neseL toR ruN. Gegenstandsansichten zeigen Objekt im Bildschirmzentrum, Titel darueber und Beschreibung darunter, mit separat sicher platziertem Schliessen-Button. Telefon-LCD um knapp vier Texturpixel gesenkt.

Finale-Anleitung nach VS-Intro und dessen Startbutton: sechs Sekunden Schussmechanik, zwoelf Sekunden Halten. Originalfiguren und Tor; Richtung/Hoehe, 1,5 Sekunden Gruen verfolgen; dann sechs Keeperfelder, vier Sekunden Auswahl, Aenderung bis zum Anlauf und unten Mitte ohne Auswahl. Gemeinsame Tutorialoberflaeche, wiederholbare Vorfuehrung und Hilfe im Finale. Kein echter Schuss, Ergebnis oder Talerverbrauch im Demo. Auswahl- und Animationsuhren stehen waehrenddessen; Tutorialmerkmal bleibt nach Neuladen erhalten. Startzeit des ersten Demo-Frames auf null begrenzt, damit nie ein negatives Idle-Bild angefordert wird.

Optionale Hintergrundbevoelkerung: zwei Personen nach Container, je eine nach Heizung und Tribuene, je zwei nach Kreiden und abgeschlossener Kiosk-Schicht, maximal acht zusaetzlich zu Aaron. Einzigartige vorhandene Spielerfiguren, ausgewaehlte Spielfigur ausgeschlossen. Wechselnde Besuche, Spaziergaenge, Stadionanschauen, Laufrunden mit Ball und Kleintorschuesse. Zonenwechsel ueber vorhandene Ausgaenge; Wege meiden echte Hindernisse. Dekoration plus Heizung erlauben ein zeitweises Beerpong-Paar; gekreideter Platz ein Paar mit Paessen und Torschuessen. Gemeinsame Sitzungen wechseln, Figuren bleiben nicht dauerhaft einer Rolle zugeteilt. Keine Interaktion, keine neue Spielerkollision und keine wirtschaftlichen Auswirkungen. Fortschritt bestimmt nur die Anzahl; Laufwege und Taetigkeiten werden nicht in den Spielstand geschrieben. Menues und Minispiele pausieren die Simulation.

PC-Programme verwenden alle drei gelieferten Original-Icons. Gezielter Originalabgleich: drei Dateien geprueft, icon_headortails.png neu kopiert (64x64), icon_mines.png und icon_plinko.png bereits bytegleich vorhanden; alle drei erstmals mit Desktop, Startmenue und Fensterleiste verbunden. SVG-Ersatz nur noch fuer Konfigurationen ohne Original. Kein anderer Assetabgleich, Desktopquelle unveraendert. Audio-Standard ohne gespeicherte Einstellung: Musik 80 Prozent, Geraeusche 35 Prozent. Bereits gespeicherte Nutzervorgaben werden erhalten.

Zeichenvorgabe fuer passende Ergebnisgrafik in GUI-TEXTURES.md: gui/result_panel.png 192x112 mit acht Pixel Rand, freie Mitte und Stil der vorhandenen Buttons; optionale 24x24 Erfolg-/Fehlericons. Bis zur gelieferten Originalgrafik bleibt die bisherige Ergebnisoberflaeche.

Pruefung: 30 Minuten NPC-Simulation mit acht Figuren, allen drei Bereichen, sieben Taetigkeitsarten, Beerpong und Fussball; keine Hindernisverletzung, keine doppelte Identitaet, Pause und Voraussetzungen bestanden. Browserpruefung in 667x375, 844x390, 956x440, 1920x1080 und Hochformat mit asymmetrischen Safe Areas: Gegenstandsmitte, manueller Aaron, Telefon und alle Tasten, drei Original-PC-Icons, Tutorial nach Intro und ohne Fortschrittsaenderung. Keeper-Zeitpause und Tutorialmerkmal nach echtem Neuladen bestanden. Software-Chromium-Vergleich (240 Bilder): mittlere kombinierte Welt-/Updatezeit 3,9 ms ohne und 5,6 ms mit acht Personen; 95-Prozent-Wert 1,6/1,5 ms mit einzelnen hohen Software-Rendering-Ausreissern in beiden Messungen, Initialisierung 17,5 ms. Keine Aussage zur echten iPhone-Bildrate. Audio-Autoplay/Gesten/Fade, neue Standards und gespeicherte individuelle Werte; Trainingsserie, Welt-/Hoflogik und sechs Finale-Sieg-/Niederlagenpfade einschliesslich gespeicherter Unterbrechung bestanden. Echte iPhone-Abnahme und Enddurchlauf bleiben offen.

## Test 0.118 - Kleintor, direkter Telefonuebergang und Aaron

Startmusik wird bereits auf dem Titel ohne Spielstart angefragt. Native Audiowiedergabe bleibt vor einer Geste vom gegebenenfalls gesperrten AudioContext getrennt. Falls der Browser Autoplay verweigert, erscheint Musik starten; auch ein Tippen auf die freie Titelflaeche entsperrt die Musik, ohne die Partie zu starten. Gleicher Track, Musikregler, Hintergrundpause und Ausblenden beim Spielstart bleiben erhalten. Browserkoennen den ersten Ton weiterhin bis zur ersten Geste sperren.

Training wieder mit props/goal_small, urspruenglicher Torabmessung und ohne Keeper. Die ausgewaehlte Figur bleibt fuer Anlauf und Schuss sichtbar. Trefferflaeche und Zielmarker passen zum Kleintor; Sound und Ballkontakt bleiben gekoppelt. Serien-Fehlschuss mit scharfkantigem Pixelkreuz statt diagonaler CSS-Linien. Parcourstempo, feste Soundabstaende und Hilfe aus 0.117 bleiben.

Telefon zentral im Viewport, Original-Post-it oben rechts an der Ecke. Keine Zusatztexte, Buttons oder Joerg-Unterhaltung im Fenster. Richtige Nummer und Hoererklick bauen den Container sofort um, schliessen das Telefon und lassen den Klingelton ueber einer kurzen abklingenden Blende weiterlaufen. Uwe nennt Joerg Rodewald vorher. Abdunklung auf 88 Prozent reduziert. Ungueltige Eingabe kostet nichts; Voraussetzungen, 70 Taler und Schutz gegen doppelte Abbuchung bleiben. Escape und Antippen ausserhalb brechen kostenlos ab.

Eigene rot-schwarz-goldene Pixeloberflaeche fuer gemeinsame Minispiel-Ergebnisse, mit gestuftem Rahmen und Pixelstern beziehungsweise Fehlerkreuz, ohne panel_main und generischen gruenen Innenbalken. Positive und negative Taler-Zahlen sind wieder sichtbar. Die unerwuenschten zentralen Aktionsmeldungen bleiben ausgeblendet.

Aaron sitzt erst nach mindestens einem abgeschlossenen Training auf bench_front im Trainingsbereich. Naehe oeffnet dieselbe Sprechblasenform wie bei Uwe mit Aarons Originalportraet und dem Satz: Hier auf der Bank ist es eigentlich ganz bequem. Hoehere Stimme mit Faktor 1,32, eigener Name, keine Uwe-Unterzeile. Kein staendiges Wiederholen am selben Platz; erneutes Ansprechen per Aktion oder nach Weggehen moeglich. Bestehende Spielstaende benoetigen kein neues Speichermerkmal.

Gezielt vier neue Originaldateien geprueft und bytegenau uebernommen: characters/aaron_happy.png sowie aaron_sitting_left/right/straight.png. Kein Abgleich anderer Assets, keine Bildbearbeitung, Desktopquelle unveraendert.

Pruefung: Browser-Autoplay erlaubt/verweigert, Geste ohne Spielstart, geroutete und native Audioausgabe; Kleintor ohne Keeper, sichtbarer Schuetze und Treffer; Telefon in fuenf Viewportgroessen einschliesslich asymmetrischer iPhone-Safe-Area, falsche Nummer, sofortiger Umbau, weiterlaufendes Klingeln und einmalige Abbuchung. NPC-Freischaltung, Sitzposition, Naehedialog, Pitch und Wiederholung; Taleranzeige und eigene Ergebniskarten mit erreichbaren Buttons. Speicher-, Altstand-, Neustart-, Trainingsserien-, Hof-, Feedback- und Finaleabschlusspruefungen bestanden. Echte iPhone-Abnahme und kompletter Enddurchlauf bleiben offen.

## Test 0.117 - Ruhige Welt, schnelleres Training und Joergs Telefon

Nur die zwei angeforderten Startgrafiken aktualisiert: intro_icon.png (512x554) und startscreen_background.png (jetzt 1254x1254). Bestehendes Layout, Rotation, Schnee und Lichtschein erhalten.

Zentrale Aktionsmeldungen decken die Welt nicht mehr ab. Der bisherige Status bleibt fuer assistive Technik lesbar, ist visuell auf einen ausgeschnittenen Pixel reduziert und bekommt keinen show-Timer mehr. Auch grosse zentrale Zahlen-Popups entfallen; Kassenstand und Sounds bleiben. Im Telefon werden zusaetzlich die allgemeinen Erfolgs-/Fehlerblenden unterdrueckt, damit Anruf und Text frei bleiben.

Beschaedigte Zeichensequenz in der Trainingsanzeige entfernt: Fehlschuesse zeigen ein gezeichnetes rotes Kreuz ohne Abhaengigkeit von Sonderzeichen oder Symbolschriften. Laufende Figur von 61,6 auf 92 sichtbare Spieleinheiten vergroessert (knapp 50 Prozent). Tempo nun 185 bis 430 mit zunehmend staerkerer Beschleunigung. Rasenschritte alle 300 ms, Ballkontakte alle 600 ms, Laufbilder passen zu diesem festen Rhythmus. Erste Kollision erleichtert den Wiederanlauf um zehn Prozent; weitere Kollisionen bis zum bisherigen Minimum von 66 Prozent. Hilfe wird fuer noch unvollstaendige Laeufe gespeichert und beim Abschnittsfortschritt nicht mehr entzogen. Bestehende Checkpoints und Spurwechsel bleiben; vollstaendiger Erfolg setzt die Hilfe zurueck.

Schussabschluss mit derselben Tor-/Anlauf-/Ballflug-Geometrie wie im Finale, ausgewaehlter Originalfigur und Pierre im Tor. Tor und Trefferflaeche exakt auf 85 Prozent des Finaltors skaliert. Zielmarkierungen und Trefferpruefung liegen jetzt direkt in denselben Szenenkoordinaten, statt in zwei unterschiedlich projizierten Kleintor-Raeumen. Anlauf 700 ms, Ballflug 800 ms, Schusssound beim sichtbaren Ballkontakt. Pierre faengt zentral tiefe Schuesse berechenbar ab; seitliche/hohe Treffer bleiben erreichbar. Kurzer Ergebnistext und rote Serieanzeige bei Fehlschuss. Der erste Dreierserien-Erfolg zahlt weiterhin 60 Taler, weitere 15; gespeicherte Serien und Storyfortschritt bleiben erhalten. Anleitung nutzt die neue Tor-/Figurenpraesentation ohne Fortschrittsaenderung.

Telefonbox oeffnet eine eigene native Dialogansicht mit originalem telefon.png und note.png. Vier Ziffern vom Post-it eingeben, Hoerer antippen, Klingelphase und Antwort von Joerg Rodewald. Richtige Nummer 1985, * entfernt die letzte Ziffer, # leert die Eingabe; auch Tastatur/Backspace/Delete/Enter. Originale dial_1/dial_2 beim Waehlen und calling beim Anrufen. Die Welt und Uwe bleiben waehrenddessen gesperrt. Voraussetzungen und Taler vor dem Anruf und unmittelbar vor Abschluss erneut geprueft. Erst nach vollstaendigem Anruf wird der Container freigeschaltet und die bestehende einmalige Ausgabe von 70 Talern wirksam. Falsche Nummer, Abbruch, Tab-Hintergrund und fehlendes Geld kosten nichts. Timer und Sounds werden bei Abbruch invalidiert. Uwe, Aufgaben- und Aktionsbezeichnung nennen Joerg Rodewald.

Gezielter Originalabgleich: sieben angeforderte Dateien geprueft und alle bytegenau uebernommen (zwei aktualisierte Startbilder, zwei Telefonbilder, drei neue Telefonsounds). Keine anderen Grafiken abgeglichen, keine Bild-/Audiobearbeitung, Desktopquelle unveraendert.

Pruefung: Startmenues mit groesserer Strahlentextur, acht Drehwinkeln, Schnee, Save-Erhalt und Touch-Snap-Auswahl. Laufbeschleunigung, identische Soundabstaende am Anfang/Ende, gespeicherte Erleichterung und kompletter sicherer Parcours. 85-Prozent-Tor, Anlauf/Ballkontakt, Treffer/Parade/Fehlschuss und Dreierserien-Auszahlungen. Telefon in 667x375, 844x390, 956x440, 1920x1080 und Hochformat mit Safe Areas; alle Tasten und Hoerer getroffen. Falsche Nummer, Abbruch beim Klingeln, Hintergrundwechsel, fehlendes Geld, Erfolg und doppelte Abbuchung abgesichert. Hof-, Audio-, Save- und Finaleabschlussregressionen bestanden. Echte iPhone-Abnahme des schwierigeren Trainings und vollstaendiger Enddurchlauf bleiben offen.

## Test 0.116 - Originaler Strahlenstart, Schnee und klare Sammelwege

Originales startscreen_background.png rotiert langsam als quadratische Ebene um seinen Mittelpunkt. Die benoetigte Seitenlaenge folgt dem Abstand zur entferntesten Viewportecke plus Reserve; auch gedreht entstehen keine freien Raender. Weicher heller Schein trennt Wappen/Titel vom Strahlenbild. Derselbe Schnee mit denselben 90 Originalpartikeln wie in der Welt liegt auf einer separaten, nicht anklickbaren Menueebene, sowohl im Titel als auch bei der Figurenauswahl. Reduzierte Bewegung deaktiviert Drehung, Wippen und Schnee. Grauer Auswahlpfeil von 32 auf 42 Pixel vergroessert, Zusatzzeile ueber dem Spielernamen entfernt, Startbutton heisst Mit diesem Spieler starten.

ambient_start.ogg laeuft im Titel und in der Auswahl als Musikschleife ueber die vorhandenen Musikregler. Browsergesten entsperren Audio wie bisher. Beim bestaetigten Spielstart oder Fortsetzen blendet die Musik in 1,6 Sekunden aus und pausiert anschliessend. Rueckkehr zum Menue setzt dieselbe Spur fort; erneutes Oeffnen, Stummschalten und Hintergrundpause brechen alte Fade-Timer sicher ab. Web-Audio-Gain und HTML-Audio-Fallback getestet.

Grosse schwebende Ortsbeschriftungen im Containerhof, Trainingsfeld, Stadion und Container entfernt. Aufgabenbezogene Regalbeschriftungen und kleine physische Wegweiser bleiben. Minimap-Ueberarbeitung ist weiterhin ein eigener spaeterer Schritt.

Sammelfuehrung priorisiert weiterhin die Gegenstaende im aktuellen Gebiet. Sobald dort alles gefunden ist, zeigt sie zum Ausgang in die noch unvollstaendigen Bereiche. Im Containerhof zwei gleichzeitige Pfeile, solange Trainingsfeld und Spielfeld noch Funde enthalten; nach Abschluss eines Bereichs nur der verbleibende Weg. Auf fertig gesammelten Nebenfeldern weist der Pfeil zurueck zum Hof. Nach der gesamten Sammelaufgabe greift wieder die bestehende Aufgabenfuehrung.

Aufgebaute Huetchen, einzelne Stangen, Aufstellfigur und Trainingskleintor sind nun nach ihrem Bodenpunkt zusammen mit der Spielfigur sortiert. Begehbarkeit und bestehende Kollisionen bleiben erhalten. Getragene Dekokisten haben exakt dieselbe Weltgroesse wie auf dem Boden; Innen-/Aussen- und Figurenskalierung wird kompensiert, fuer alle vier Blickrichtungen.

Originalabgleich: 591 Dateien geprueft (588 Bilder, drei gezielte Audiodateien), zehn bytegenau uebernommen: gui/icon.png, intro_icon.png, intro_text.png, selection_arrow.png, neues startscreen_background.png; Lewin front_s/front_w; ambient_start.ogg, scroll.ogg, crowd_loop.ogg. Desktopquelle unveraendert.

Pruefung: Start/Touch-Picker mit Safe Areas und Rotation in 667x375, 844x390, 956x440, 1920x1080 und Hochformat; Strahlenabdeckung bei acht Winkeln, lebender Schnee in beiden Menues und Stillstand bei reduzierter Bewegung. Speicher-/Neustart-/Altstand-/Schreibfehlerregression, Zweiwege-Sammelfuehrung und Wegfall erledigter Ziele, Stations-Tiefensortierung und gleich grosse Kisten drinnen/draussen. Hof-, Training-, Stromkasten- und Finaleabschlusspruefungen bestanden. Echte iPhone-Abnahme und Enddurchlauf bleiben offen.

## Test 0.115 - Leuchtender Titel und mittige Figurenauswahl

Startstrahlen mit vielen rot-schwarzen Zwischenstufen, schmalen hellen Lichtstreifen und zentralem Schein. Originalwappen vom horizontalen Zentrieren getrennt animiert: nur vertikales Wippen, stabile Mitte bereits beim Laden und nach Drehungen. Sichtbare Startversion und linke Auswahlueberschrift entfernt; Versionsnummer bleibt in den Einstellungen.

Die mittlere Listenzeile bestimmt bei Touch-Scrollen, Mausrad, Klick und Tastatur automatisch die Vorschau. Originaler grauer selection_arrow steht rechts fest an dieser Mitte. Erste und letzte Figur lassen sich vollstaendig zentrieren. Die Nachbarzeilen werden stufenweise transparenter und dunkler; Listenraender laufen weich aus, mit Abstand zum Zurueck-Button und zu den Safe Areas. Schulternahe Originalportraets werden im jeweiligen Balken beschnitten, Namen sind groesser. Der grosse Name, die Figur und der Startbutton verwenden denselben horizontalen Anker. Beim Formatwechsel wird die Listenpolsterung neu berechnet, auch beim Rueckweg aus Hochformat.

Gezielter Originalabgleich: 196 Dateien geprueft, 28 aktualisierte Figuren-PNGs, neuer selection_arrow.png und aktualisierter scroll.ogg bytegenau uebernommen. Keine Bild- oder Audiobearbeitung, Desktopquelle bleibt unveraendert. Auswahlentwurf schreibt weiterhin keinen Fortschritt.

Pruefung: native Wischgeste mit mittiger Auswahl waehrend der Bewegung, Klick/Tastatur, erste/letzte Figur, Abstand und Fade, Logo direkt beim Start und nach neun Sekunden, mehrfacher Hoch-/Querformatwechsel sowie 667x375, 844x390, 956x440 und 1920x1080 mit simulierten Safe Areas. Bestehende Start-/Speichertests einschliesslich Altspielstand und Schreibfehler sowie Finale- und Audioregressionen. Echte iPhone-Abnahme bleibt am Geraet.

Als naechster Schritt nach der Auswahl-Abnahme vorgesehen: kurzes erklaerendes Intro zu den Aufgaben und dem abschliessenden Pokalfinale.

## Test 0.114 - Startbildschirm und Spielerauswahl

Eigener Einstieg vor der Welt und vor Uwes Einfuehrung: rot-schwarzer, langsam drehender Strahlenhintergrund mit hellen Akzenten auf niedrig aufgeloestem Pixelcanvas. Originales intro_icon wippt leicht, intro_text bleibt fest. Bestehende GUI-Buttons, Schriftarten und sichere Bildschirmraender. Querformat-Hinweis direkt im Einstieg, auch vor abgeschlossenem Laden und waehrend der Figurenauswahl. Reduzierte Bewegung wird respektiert.

Nach Spiel starten beziehungsweise Neue Partie folgt eine scrollbare Liste aller 20 vorhandenen Weltfiguren links. Die grosse Originalfigur steht rechts auf der Lichtflaeche des gelieferten Hintergrunds und wechselt dezent zwischen den vorhandenen Stand-/Gehposen. Auswahl per Touch, Maus oder Pfeiltasten/Home/End. Originaler Scrollsound bei Listenbewegung und Auswahlwechsel, gedrosselt und ohne zweiten allgemeinen Klick auf einer Figurenzeile. Vorschau und Zurueck veraendern keinen Spielstand. Die Figur wird erst beim bestaetigten Start uebernommen.

Speicherung bleibt lokal und ohne Account. Fortsetzen erscheint bei einem vorhandenen Abenteuer; neue Spielstaende besitzen zusaetzlich ein started-Merkmal. Aeltere Fortschritte werden anhand ihrer vorhandenen Aufgaben, Spielzeit und Erkundung erkannt und erhalten. Neue Partie mit vorhandenem Fortschritt verlangt eine klare Bestaetigung, sichert den bisherigen Stand zusaetzlich lokal und bricht bei Schreibfehlern ohne Ersetzen des bestehenden Fortschritts ab. Einstellungen bieten die Rueckkehr zum Startbildschirm; Spielstand zuruecksetzen fuehrt jetzt ebenfalls durch Auswahl und Bestaetigung. Speicherkennungen und Audioeinstellungen bleiben erhalten.

Titel, Figurenauswahl und Hochformat-Hinweis pausieren die Welt, ihre Eingaben, Uwe und die aktive Spielzeit. Die Zeit beginnt erst beim bestaetigten Spielstart beziehungsweise Fortsetzen. Gespeicherte Finale-Abschlussphasen werden erst nach Fortsetzen wieder gezeigt. Automatisierte Teststarts koennen den Einstieg bewusst verlassen; die normalen Spielregeln bleiben unveraendert.

Gezielt vier neue Originaldateien uebernommen und SHA-256-identisch zur Desktopquelle geprueft: gui/intro_icon.png (512x554), gui/intro_text.png (288x96), gui/player_select_background.png (320x180) und sounds/scroll.ogg. Keine Bearbeitung der Grafiken oder Sounds, kein Abgleich anderer Assetbereiche. Die drei Bilder werden mit den Spielgrafiken vorgeladen.

Pruefung: Start/Titel und Figurenauswahl in 667x375, 844x390, 956x440, 1920x1080 und Hochformat, inklusive Safe Areas. Native Touch-Wischgeste bewegt die Liste, Scrollsound wird gespielt; alle 20 Figuren per Tastatur und Touch erreichbar. Entwurf veraendert weder Speicherstand noch Spielzeit; Bestaetigung uebernimmt die Figur. Fortsetzen nach Neuladen, alte Spielstaende ohne started-Merkmal, abgebrochener Neustart und simulierter Speicher-Schreibfehler ohne Datenverlust bestanden. Finaleabschluss inklusive drei gespeicherter Phasen, Niederlage/Wiederantritt/Sieg/Freispiel/PNG-Export sowie Welt-, Hof- und Audiopruefungen bestanden. Echte iPhone-Abnahme und kompletter Enddurchlauf bleiben im Launch-Check offen.

## Test 0.113 - Goldener Pokalmoment und saubere Spielentscheidung

Pokal und Pokalsieger-Titel bleiben beim Eintritt von Uwe in der Bildmitte, ohne Verkleinerung oder Sprung nach oben. Der Titel steht darueber. Goldene Pixelstrahlen aus derselben Zeichenroutine wie im Intro, transparenter goldener Schein und leichte kontinuierliche Schwebeanimation heben das Originalmotiv hervor. Fester Viewportanker vermeidet die unterschiedlichen Innenmasse der Dialoge. Uwes Sprechblase liegt davor.

Vier Konfettikanonen: unten und mittig an jedem Seitenrand, insgesamt 280 Startpartikel statt 120. Leicht zeitversetzter Auswurf mit viewportabhaengiger Flugbahn bis ueber den oberen Rand, danach dauerhafter Regen. Alle Originalsprites im Spiel 60 Prozent groesser; maximal 520 gleichzeitig. Regen, Crowd und Finalszene laufen auch unter Uwes abschliessendem Dank weiter und enden erst mit dem Eintritt ins freie Spiel beziehungsweise Vereinsgelaende. Gespeicherte thanks-Phase setzt denselben Ablauf fort.

Bank um weitere 12 Weltpixel nach unten (y=498), Groesse aus 0.112 erhalten. Schluessel, Schatten und Kollision folgen mit. Ohne Torwartauswahl wird erst beim Fristende unsichtbar unten Mitte (Feld 4) benutzt. Es erscheint keine automatische Markierung vor der gegnerischen Schussanimation.

Ursache des vorzeitigen gruenen Rahmens behoben: eigener Schuss, Ergebnis und Sieg werden erst am sichtbaren Ballkontakt festgeschrieben. Die allgemeine Erfolgsumrandung wird im Finale unterdrueckt. Neuladen waehrend des Ballflugs fuehrt zum Stand vor diesem Schuss mit demselben Keeperplan und ohne neue Antrittskosten zurueck. Matchende und naechster Schuetze haben getrennte Zeitpunkte; Sieg und Niederlage bekommen keine weitere Vereinsblende. Eine sanfte neutrale Abdunklung leitet den Abschluss ein. Niederlagen haben vor Uwe einen kurzen 900-ms-Ergebnismoment.

Angeforderter Bildabgleich: 583 Bilder geprueft, genau fuenf geaenderte Dateien und keine neuen. Uebernommen: vier crowd_idle_1/2_front/back.png, jetzt je 480x96, und die aktualisierte vignette.png (320x180). Alle fuenf SHA-256-identisch zur Desktopquelle; keine Bildbearbeitung. Die breitere Crowd nutzt bei normalen Bildschirmbreiten denselben Personenmassstab wie 0.112 und deckt die gesamte Szenenbreite ab. Andere Assets unveraendert.

Pruefung: entscheidender eigener Treffer und Fehlschuss, eigene Parade und gegnerischer Treffer, Sieg/Niederlage im Sudden Death; kein gruener Rahmen vor oder nach Kontakt, keine naechste Schuetzenblende am Matchende. Pokalposition/-groesse beim Dialogeintritt, goldene Strahlen, vier Kanonenstarts, 60 Prozent groessere Teilchen und dauerhafter begrenzter Regen getestet. Automatisches Feld 4 ohne sichtbare Auswahl und Neuladen waehrend des Ballflugs ohne Doppelabbuchung getestet. Fuenf Bildschirmformate, drei Abschluss-Reloadphasen, vollstaendiger Niederlage-/Wiederantritt-/Sieg-/Freispiel-/Exportablauf sowie Hof-, Gesten- und Audiopruefungen bestanden. Echte iPhone-Safari-Abnahme weiterhin am Geraet.

## Test 0.112 - Klarer Pokalsieg und Finale-Feinschliff

Nach einem entschiedenen Finale wird keine Schuetzenwechsel-Blende mehr gezeichnet und kein naechster Schuss mehr hervorgehoben. Ballflug, Keeperlandung und Ergebnisphase laufen zu Ende. Beim Sieg bekommt der Originalpokal anschliessend 1,8 Sekunden allein in der Bildmitte, bevor Uwe gratuliert. Waehrend seiner Gratulation liegt der Pokal im selben nativen Dialog ueber dessen Hintergrundabdunklung. Beim Verlassen wandert das Motiv zurueck in die Finalszene; kein zweites Motiv und keine neue Grafik. Die bestehende gespeicherte ceremony/card/thanks-Folge, Niederlage, Wiederantritt, Export und Freispiel bleiben erhalten. Hintergrundpause haelt auch den Pokalmoment an.

Crowd exakt 20 Prozent kleiner als 0.111, weiterhin eine gemeinsame Flaeche mit zwei deckungsgleichen Ebenen. An den freigewordenen Seiten setzt sich der dunkle Stadionhintergrund fort. Bandenposition, Schatten und Vereinsfarben der regulaeren Rundenwechsel erhalten. Niklas: Elfmetersicherheit 1, Schusskraft 3; reine Anzeigewerte.

Hofbank um 24 Weltpixel nach oben verschoben und bei gleichem horizontalem Mittelpunkt um 14 Prozent verkleinert. Kollision und Bodenschatten folgen der neuen Groesse/Position. Roter Schluessel um 18 Prozent kleiner, an die neue Sitzflaeche gebunden; weiterhin erst nach einer erfolgreichen Trainingsrunde sichtbar.

Gezielt genau eine neue Originaldatei abgeglichen und unveraendert uebernommen: minigames/penalty/vignette.png, 320x180, SHA-256 56687b5b5251616e64216960fe7c003261b84737ee16fd3e8f71296895e0e8c7. Transparente Mitte, dunkle Aussenkanten. Die Vignette liegt ueber der Finalszene und unter HUD, Bedienung und Konfetti. Kein Abgleich anderer Assetbereiche und keine Aenderung der Desktopquelle.

Pruefung: echter entscheidender eigener Schuss und eigene Parade, keine letzte Rundenwechsel-Blende, sichtbarer 1,8-Sekunden-Pokalmoment mit Hintergrundpause, Pokal im obersten Dialog in 667x375, 844x390, 956x440, 1920x1080 und Hochformat ohne Ueberdeckung des Uwe-Textes. Vollstaendiger Niederlage-/Wiederantritt-/Sieg-/Freispiel-/Exportablauf, Reload in allen drei Abschlussphasen und Hof-/Audio-Regression bestanden. Echte iPhone-Safari-Abnahme weiterhin am Geraet.

## Test 0.111 - Crowd, Schatten, Pokal und mobile Korrekturen

Genau ein neuer Originalasset uebernommen: minigames/penalty/trophy.png, 96x96, transparent, SHA-256-identisch zur Desktopquelle. Keine Bildbearbeitung. Pokal im Siegesmoment statt FC-Platzhalter; auf kleinen Querformaten etwas groesser, ohne Dialogue zu ueberdecken.

Publikum besteht jetzt aus genau zwei grossen, deckungsgleichen Bildern (Vorder-/Hinterreihe) mit versetztem Huepfen. Keine vier kleinen wiederholten Gruppen. Breite mindestens 1000 Szenenpixel beziehungsweise 112 Prozent der sichtbaren Breite; seitlicher/oberer Ueberstand ist erlaubt. Banden in Reihenfolge 1..4 um 24 Szenenpixel abgesenkt. Gerichtete gecachte Silhouettenschatten an Tor/Schuetze/Keeper, Kontakt- und Bodenschatten an Bande/Ball; Ballbodenpfad unabhaengig von seiner Flughoehe. Blendenfarbe und Wappen richten sich nach dem kommenden Schuetzen-Team: FC dunkelrot, TuS dunkelgruen.

Kiosk vermisst die tatsaechliche Dialogflaeche nach Resize, Orientation, VisualViewport- und ResizeObserver-Ereignissen erneut. Verzoegerte Nachmessungen fangen mobile Browser-Chrome-/Layoutwechsel ab. Hochformat blendet einen lokalen Drehhinweis ueber der Szene ein und pausiert die Schicht, statt waehrenddessen Essen/Kunden weiterlaufen zu lassen. Kein neuer Spielstart oder Verlust der Runde beim Zurueckdrehen. Zusaetzliche Minimum-Scale-Bindung und zentraler Viewport-Reset bei vergroesserter Anzeige, ohne eigenes Scrollen der Dialoge anzutasten.

Korrekte Kabelverbindung: einmal ui_click, keine zweite automatische Port-Klickwiedergabe. Generator vorladen und beim letzten Kabel vor den Erfolgs-Callbacks starten. Playback-Offset 0,72 s ueberspringt die stille/pausierte Anlaufstrecke der Aufnahme; Popup weiterhin unmittelbar, unabhaengig vom Soundende.

Roter Schluessel vom Innenraum auf die sichtbare Holzbank im Containerhof verlegt. Er erscheint erst nach mindestens einer erfolgreichen Trainingsrunde, unabhaengig von freiwilliger Dekoration. Sichtbarkeit, Interaktionsziel und Renderer verwenden dieselbe Bedingung; innen entfernt. Originaler Fundstueck-/Raetseltext und Spielstaende erhalten.

Pruefung: genau zwei Crowd-Layer mit gemeinsamen Koordinaten, Bandenreihenfolge und -absenkung, Teamfarben im tatsaechlichen Uebergang, Pokal-Siegesmoment, Schluessel vor/nach Training und nicht im Container. Drei native Hoch-/Querformat-Wechsel mit Pausenpruefung und wiederhergestellter Szenengeometrie; angeforderte Page-Scale 2 wird auf 1 zurueckgefuehrt. Fuenf korrekte Verbindungen erzeugen fuenf Klicks, der letzte startet genau einen Generator vor Popup und state.heating. Kiosk-Rendering/Bedienung, Welt-/Audio-Regression und Finaleabschluss-Reloadpruefung bestanden. Echte iPhone-Safari-Abnahme weiterhin am Geraet.

## Test 0.110 - Finale-Atmosphaere und Abschlusssequenz

Gezielt 28 geaenderte/ergaenzte Dateien aus den angekuendigten Bereichen uebernommen, SHA-256-identisch zur Desktopquelle: 23 neue PNGs (4 Banden, 4 Crowd-Layer, 15 Konfettisprites), 4 neue OGGs und aktualisierter generator_start. Keine weiteren Bildbereiche abgeglichen. Nativ 320x96 fuer Banden/Crowd und 16x16 fuer Partikel; keine Bildbearbeitung oder Skalierung auf Dateiebene.

Banden in fester Reihenfolge 1..4 ueber die gesamte sichtbare Breite. Crowd-Layer mit gemeinsamem Ursprung und leicht versetztem Huepfen; Jubelpose nach FC-Tor/Parade und Sieg. Vierhundertzwanzig-ms-Pixelblenden in Vereinsfarben mit FC-Wappen beim Rundenwechsel ersetzen die knappe Schwarzblende; Keeperlandung hat weiterhin Vorrang.

Entscheidung -> Uwes Sieg-/Niederlagenreaktion -> Storykarte als transparentes Dialog-Overlay ueber der weiter animierten, abgedunkelten Finalszene -> Uwes Dankeschoen -> Freispiel beziehungsweise Vereinsgelaende/Training nach Niederlage. Kein direkter Sprung zur Karte. Sieg: einmaliger Siegessound und Konfettikanone von beiden Bildschirmraendern, danach fortlaufender Regen aus 15 Originalsprites (maximal 210). Niederlage: eigener Sound, kein Siegerkonfetti. Speichern/Teilen haelt das Popup offen; erst die Rueckkehr beendet die Loops. Bestehende Gebuehren- und Freispielregeln erhalten. Pflichtabschluss und historischer Kartenaufruf sind getrennt.

Abschlussphase pro Versuch gespeichert; Neuladen waehrend Uwe, Storykarte und Dankeschoen setzt genau diese Phase fort, ohne neue Abbuchung. Originale Stats bleiben eingefroren. Pokalgrafik noch nicht vorhanden; vorhandenes FC-Wappen als Siegesmotiv, konkrete 96x128-Vorgabe in PENALTY-TEXTURES.md.

Pruefung: native Touch-Abschlussfolge, Sieg/Niederlage, drei Reload-Phasen, Geraeusch-Aus/An mit echtem Konfettiloop, begrenzte Partikelzahl, reduzierte Bewegung, Reihenfolge und Abdeckung der Banden. Screenshots in 667x375, 844x390, 956x440, 1920x1080 und Hochformat, Export weiterhin 1080x1920. Vollstaendiger Niederlage/Wiederantritt/Intro-Reload/Sieg/Freeplay/Story-Export bestanden; bestehende 0.109-Touch-/Pinch-/Keeperpruefung und World-/Audio-Regression bestanden. Echte iPhone-Hoer-/Gestenprobe bleibt am Geraet zu beurteilen.

## Test 0.109 - Mobile Gesten und durchgehendes Pokalfinale

Pinch-Freigabe der Taktiktafel entfernt, zweifingerige touchstart/touchmove- und Safari-gesture-Ereignisse zentral nicht-passiv gesperrt. Viewport begrenzt auf 1. Alle 15 Dialoge einschliesslich PC im Shadow-DOM werden durch denselben Document-Listener abgedeckt. Einfinger-Scrollen der Tafel bleibt erhalten. Ein bereits vom ersten Finger begonnener Schussbedienschritt wird bei Erkennung der zweiten Beruehrung zurueckgenommen; Zoomversuche stoppen keine Richtung/Hoehe. Browser-Ctrl-Zoom am Desktop wird nicht gesperrt.

Pfiff vor jedem gegnerischen Versuch; danach vier Sekunden fuer die sechs Felder. Kein Bereit-Button. Botplan bleibt unabhaengig, Korrektur bis Fristende erlaubt. Keine Auswahl bedeutet kein Sprung. Hintergrundpause verschiebt Auswahlfrist und Uebergang. Originalraster der eigenen Schuesse bleibt unsichtbar; Richtung, Hoehe und Kraftbedienung wie im Training. Spielername und beide Hinweisleisten ausgeblendet. Originalwappen, Kuerzel FCL/TRS, Tore und je fuenf rote/gruene/offene Felder oben zentral. Eigene Treffer werden erst bei Ballkontakt angezeigt. Sudden Death nutzt den aktuellen Fuenferblock.

Falsche Linien hinter der Torlinie entfernt. Torraum/Strafraum jetzt vor dem Tor und breiter als die Toroeffnung. Keeper um 10 Prozent verkleinert; Sprungkontakt, anschliessende Rotation und 480-ms-Landung berechnen den Bodenkontakt an der echten sichtbaren Pixelkontur. Gehaltener Ball folgt der Hand beim Fallen. 1100-ms-Ergebnisphase mit kurzem Abdunkeln, danach automatische naechste Runde. Kein Weiter-/Rollenwechselklick noetig. Zurueck im Finale entfernt, Escape und closeShot duerfen eine laufende Partie nicht beenden; gespeicherte Fortsetzung bleibt moeglich. Crowd unveraendert als Platzhalter, keine neuen Grafiken aus der Bibliothek oder Desktopquelle uebernommen.

Pruefung: native Touch-Auswahl und Richtungs-/Hoehenbuttons, Kraftverfolgung per Touchmove, Pinch auf Tafel und Schussszene ohne Skalierung/ungewollten Schuss, Einfinger-Scrollen, Ereignis-Audit aller 15 Dialoge. Safe-Area-Simulation 59/59 Pixel und 21 unten in 667x375, 844x390, 956x440; zusaetzlich Desktop 1920x1080. Anzeigenwechsel erst beim Treffer, Farbfelder, Auswahlfrist, fehlende Eingabe, spaete Eingabe, Landung und automatische Rollenfolge. Kompletter Niederlage/Wiederantritt/Reload/Sieg/Freeplay/Story-Export weiterhin geprueft. Echte iPhone-Safari-Gesten und subjektive Lautstaerke bleiben am Geraet abzunehmen; Headless-Chrome ersetzt diese Hoer-/Gestenprobe nicht.

## Test 0.108 - Finalszene, Vorabwahl und neue Originalsounds

Eigene Schuesse bleiben beim Trainingsablauf mit Richtung, Hoehe und Kraftkontrolle. Unsichtbares internes 3x3-Raster: gegnerischer Keeper deckt genau ein Feld ab. Eigener Keeper waehlt sichtbar eines von sechs Feldern (3x2); Auswahl bis Bereit aenderbar, kein Reaktionslimit. Native Touchbuttons, Tastatur 1-6/Enter und gesperrtes Bereit ohne Auswahl. Botplan bleibt unabhaengig von der Nutzerwahl. Alte 15-Feld-Spielstaende werden kontrolliert umgerechnet, ohne Abbuchung oder Ergebnisverlust.

Neue gemeinsame Szenengeometrie mit Originaltor, Torlinie am nativen Pfostenboden (y=118), perspektivischem Rasen, Stand-/Handankern und Bodenschatten. Grosser Vordergrundschuetze schrumpft beim Anlauf zum Ball; Ball wird zuerst gezeichnet und teilweise verdeckt. Originale Keeperposen mit kurzer Bereitschaft und beschleunigter Streckbewegung. Die Zwischen-/Landebilder bleiben eine kuenstlerische Grenze des bestehenden Satzes, keine neuen Grafiken erfunden. Publikum vorerst aus vorhandenen Figuren; konkrete Streifenvorgabe 320x64 in PENALTY-TEXTURES.md.

Gezielt sieben Originalsounddateien uebernommen: sechs neue (crowd_loop, crowd_cheer, crowd_groan, keeper_save, generator_start, whistle) und aktualisierte row_clear. Crowd beginnt im Intro bei Lautstaerke null, steigt in 2,5 Sekunden an und laeuft ohne Neustart in die Partie weiter; Verlassen blendet aus. Geraeuschregler und verborgener Tab respektiert. generator_start beginnt beim letzten korrekten Kabel zusammen mit dem sofortigen Erfolgspopup, ohne Soundende abzuwarten.

Pruefung: erschopfende 9x9- und 6x6-Modellfaelle, Grenzen/Legacy-Migration, echter Touchablauf mit Auswahlwechsel und Bereit, beide Keeper, Ball-/Figuren-Tiefenreihenfolge, unsichtbares Schussraster, AudioContext-Fade/Loop/Pause/Resume und sofortige Heizungsmeldung. Browserbilder in 667x375, 844x390, 956x440 und 1920x1080 kontrolliert. Bestehende Niederlage/Bezahl-Wiederantritt/Reload/Sieg/Freeplay/Story-Export-Pruefung erfolgreich; keine Browserfehler. world-audio und world-update Regression bestanden. iPhone-Safari-Hoerprobe und subjektive Keeperbewegung weiterhin am echten Geraet abnehmen.

## Test 0.107 – Feste Kartenreihenfolge und mobile Bedienung

Nutzerkorrektur: kein erneutes Mischen beim Öffnen. Eine bewusst festgelegte Reihenfolge liegt direkt im gemeinsamen Kader; jede der zehn Kartenpaarungen enthält stärkere und schwächere Anzeigenwerte. Aufstellung, Figurenauswahl und nicht ausgewählte Nachrücker verwenden dieselbe Kaderbasis. IDs, gespeicherte Auswahl und die Reihenfolge der aktiv gewählten Schützen bleiben kompatibel. Keeper in der Tafel weiterhin Markus oben/Pierre unten. Vorherigen Fisher-Yates-Code vollständig entfernt.

Mobile Fußbuttons an die äußeren sicheren Bildschirmränder verschoben, statt sie vollständig auf die Tafel zu stellen. Aufstellen mindestens 120 Pixel breit und beide Knöpfe weiterhin 44 Pixel hoch; teilweise Überlappung bei schmalen Geräten bleibt zugunsten sicherer Ränder möglich. PC- und Tafelgrößen erhalten. Unterste native Porträtpixelzeile der Keeperquelle unter dem Kreisrahmen ausgeblendet, damit kein Trikotrest darunter hervorschaut; Hals/Kragen im Kreis bleibt erhalten.

Browsergesten: explizites touch-action:manipulation für Rahmen und Buttons verhindert unbeabsichtigtes Doppeltipp-Zoomen. Die Tafel und ihr Dialog erlauben Scrollen plus Pinch-Zoom, damit ein manuell vergrößerter Ausschnitt wieder verkleinert werden kann. Die alte allgemeine Dialogregel pan-y hatte dies auch nach Freigabe am Scrollbereich weiter blockiert; jetzt lokal korrigiert. Aktive Spielcanvases behalten ihre eigenen Gestensperren. Kein user-scalable=no oder maximum-scale=1 eingeführt.

Prüfungen: feste Reihenfolge bei erneutem Öffnen und Seitenwechsel, Werte nach ID statt alter Arrayposition, Farbmix pro Paar, native Safe-Area-Simulation, äußere Knopfpositionen und Portraitbeschnitt. Sechs schnelle echte Touch-Taps verändern keine Browser-Skalierung und verlieren keine Auswahlaktion; Alle Vorfahren der Tafel erlauben Pinch. Die native Pinch-Synthese ändert im lokalen Headless-Chrome auch auf einer leeren Kontrollseite die Skalierung nicht; deshalb kein behaupteter End-to-End-Nachweis der iPhone-Geste. Die Pinch-Rückkehr muss am echten Gerät gegengeprüft werden. Vollständiger Finale-/Wiederantritt-/Sieg-/Exportablauf weiterhin abgedeckt.

Eigentliche Finalszene und neue 9/6-Mechanik in dieser Version noch unverändert. Konkrete nächste Baustufe samt Perspektive, Torlinienanker, Tiefenreihenfolge, Keeperanimation und priorisierten Sounds in FINALE-NEXT.md dokumentiert. Für die erste Szenenkorrektur reichen die vorhandenen Texturen; keine vorsorglichen neuen 20-Spieler-Animationspakete nötig.

## Test 0.106 – Handy-Tafel und Safe Areas

Nur im Handy-Querformat (grober primärer Zeiger, ohne Hover, bis 1100 Pixel Breite) skaliert die gesamte Tafel samt Inhalt zusätzlich auf 82 %. Ein innerer, gemeinsam skalierter Bereich erhält Karten, Köpfe, Schrift und Original-Drehframes in denselben Proportionen. Der äußere Scrollkörper entspricht exakt der sichtbaren Größe. PC-Fenster und 1116-Pixel-Maximum unverändert, auch bei schmalem Mausfenster. Im Hochformat bleibt die bisherige optionale Darstellung erhalten.

Verlassen/Aufstellen bleiben unskaliert und innerhalb der sichtbaren Tafelbreite; zusätzlicher Abstand zu Safe Areas links/rechts/unten. Seitenpfeile berücksichtigen ebenfalls die sicheren Ränder. Mehr reservierter Scrollraum oberhalb der Fußbuttons, damit die letzten Karten erreichbar bleiben. Originale Scrollposition in beiden Drehrichtungen, Hintergrund-Tap und Wisch-Abgrenzung erhalten.

Beim Öffnen wird eine Kopie der 20 Karten mit Fisher-Yates gemischt, ohne globale Kaderdaten zu verändern. Reihenfolge bleibt auf derselben geöffneten Tafel beim Hin- und Herblättern stabil. Keeper bleiben passend zur Originaltextur Markus oben/Pierre unten. Ausgewählte Schützenreihenfolge, Nummern und gespeicherter Entwurf unabhängig von Kartenpositionen. Neue reine Anzeigewerte: Malte Elfmetersicherheit 3, Simon Elfmetersicherheit 4, Jamie Schusskraft 6. Einheitliche Spielphysik erhalten.

Prüfungen: check-penalty-v106.cjs mit nativer CDP-Safe-Area-Simulation 59/59 Pixel seitlich und 21 unten, drei Handy-Querformaten 667×375, 844×390 und 956×440; Tafelbreite exakt 82 %, sichere Fußbuttons/Pfeile, Aufstellen weiterhin mindestens 40 Pixel hoch. Desktop mit feinem Zeiger bei 844×390 und 1920×1080 auf unveränderte Maße geprüft. Alle 20 Karten genau einmal, gemischt und beim Rückweg gleich, Zähler/Nummern, neuer Wertebestand und gesamte Auswahl/Intro-Interaktion geprüft. check-finale-v101.cjs: kompletter Niederlage-/Wiederantritt-/Siegablauf und Story-Export weiterhin erfolgreich. Visuelle Kontrolle der mobilen Tafelseiten und unveränderten PC-Tafel.

## Test 0.105 – Kompaktere Tafel und „Mission FC Stadion“

Gesamte Originaltafel in beiden Ausrichtungen um 10 % verkleinert (maximal 1116 statt 1240 Pixel). Einträge, Köpfe und Schriften zusätzlich etwas kompakter, mehr freier Originalrand oben/unten, Zähler im Verhältnis präsenter. Zweispaltenliste bleibt. Porträt-Ausschnitt von 190 % auf 160 % zurückgenommen und verschoben, damit außer dem Kopf auch Hals und etwas Kragen sichtbar sind. Originalkreis und transparente Auswahlgrafik erhalten.

Unten links auf beiden Seiten ausschließlich „Verlassen“; Seitenwechsel nur über die seitlichen Pfeile. Kurzer primärer Hintergrund-Tap außerhalb der echten Tafel schließt ebenfalls. Tastflächen ausgenommen, Start und Ende müssen außerhalb liegen, Bewegung unter acht Pixel; Scrollen und Pointer-Abbruch schließen nicht. Tutorial und Drehung sperren diese Aktion. Vorbereitete Auswahl bleibt gespeichert. Physische Scrollposition beim Blättern unverändert.

Torwartstärke und Größe stehen linksbündig unter dem Keepernamen in zwei eigenen vertikalen Abschnitten. Einschlagpartikel hinter die Wappen gelegt, oberhalb der Hintergrundflächen. Strahlen und manuelle Startfreigabe unverändert.

Neuer Titel „Mission FC Stadion“ in HTML-Titel, Anwendungstitel, Einstellungen, Webmanifest und Story-Export; Kurzname am Home-Bildschirm „Mission FC“. Das vorhandene Original-Icon ist weiter unverändert als Apple-Touch-, Browser- und Webmanifest-Icon eingebunden, Cache-Verweise 105. Bestehende Speicherkennungen und Repository-/Seitenadresse bleiben kompatibel. Keine neuen Zeichnungen nötig.

Prüfungen: check-penalty-v105.cjs erweitert Touch- und Layoutprüfungen um die 10-Prozent-Abmessung, Ausschnitt, Verlassen auf beiden Seiten, Hintergrund-Tap und Wisch-Abgrenzung, erhaltenen Auswahlentwurf, linksbündig gestapelte Keeperwerte, Partikelebenen, Titel und Icon-Einbindung. check-finale-v101.cjs prüft weiterhin fünf Bildschirmformate, Niederlage, Wiederantritt ohne Doppelbuchung, Sieg/Freispiel und 1080×1920-Export. Visuelle Kontrolle der kleinen Querformatansichten.

## Test 0.104 – Beschriftete Werte, echte Auswahlgrafik und neue Finale-Assets

Erweiterten, ausdrücklich angeforderten Assetabgleich durchgeführt: 617 Bild-/Audiodateien per SHA-256 verglichen, acht neue Dateien gefunden, keine vorhandenen Änderungen. Sechs sinnvolle neue Assets unverändert übernommen: gui/profil_circle_selected.png (32×32, bereits teiltransparent), gui/credits_win/loss.png (270×480), gui/icon.png (512×512), characters/penalty/vs.png (180×84), sounds/badge_hit.ogg. Zwei MP3s sind Originale der bereits eingebauten Hymnen; dekodierte Zehn-Sekunden-Vergleiche mit Korrelation 0,980 und 0,990. OGG-Player bleibt ohne doppelte Titel bestehen, keine unnötigen 15 MB zusätzlichen Downloads.

Scrollbereich an den tatsächlichen oberen Bildschirmrand gelegt, Eröffnungsabstand als innere Auffüllung. Kein sichtbarer horizontaler Anschnitt mehr bei y12. Physische Scrollposition bleibt während der gesamten Drehung und auf beiden Tafelseiten gleich; keine Rücksetzung und kein automatisches Zentrieren eines Keepers. Original-Drehframes bewegen sich mit derselben Tafelposition. Welt gegenüber 0.103 um ungefähr weitere 25 Prozent abgedunkelt (Hintergrunddeckkraft jetzt 0,42).

Beschriftungen über jedem Wert: Elfmetersicherheit, Schusskraft, Torwartstärke und Größe. Zahlen 1–10 stufenlos Rot–Gelb–Grün. Kleine globale Standardränder gezielt entfernt, damit keine Zeilen überlappen. Großer dynamischer Zähler 0/5 bis 20/5 sitzt oben rechts auf der Tafel; ehemaliger schwebender Fußbalken entfernt. Beide fest eingezeichneten Keeper-Tore mit „Letzte 10 Elfmeter“ beschriftet.

Originale Auswahltextur statt CSS-Rotfläche. Kopf wird an der äußeren Pixelkontur abgeschnitten; die 70/255-Transparenz der Auswahlgrafik wird nicht als Kopfmaske verwendet. Keine glatte innere Kreisform oder helle Lücke mehr. Nummern per Minecraftia auf Pixelcanvas gezeichnet und anhand der echten Glyphengrenzen horizontal und vertikal zentriert, auch zweistellig. Spielwerte bleiben ohne Einfluss auf Schuss-/Haltemechanik.

Intro kompakter, Wappen näher zusammen und tiefer, neues VS-Bild. Kantige Anflugspuren und kurze Pixel-Einschlagpartikel werden ohne geglättete Verläufe auf 320 Pixel breiter Canvas gezeichnet. Beide Landungen spielen badge_hit statt Ballgeräusch. Strahlen und manueller Start bleiben erhalten; Pause im Hintergrund und reduzierte Bewegung weiterhin berücksichtigt. Originale blaue beziehungsweise rot/goldene Abschlusskarten im 1080×1920-Export, zusätzlich VS-Bild. Neues Original-Icon für Webmanifest, Apple und Browser.

Prüfungen: check-penalty-v104.cjs (Touch-Scroll bis zum echten Bildschirmrand, konstante Position in beiden Drehrichtungen, labels/farbige Werte ohne Zeilenüberlauf, echte Auswahlgrafik, 20/5 und zweistellig zentrierte Nummer, manuelles Finale, VS, Partikel und zwei badge_hit-Aufrufe). check-finale-v101.cjs prüft Layouts ab 667×375, kompletten Verlust-/Wiederantritt-/Siegablauf und PNG-Export weiter. Browserharness navigiert nach dem CDP-Anschluss explizit zur Testseite, um eine beobachtete anfängliche about:blank-Race zu vermeiden.

## Test 0.103 – Große Tafel und gestaffeltes Finalintro

Originaltafel auf bis zu 1240 Pixel verbreitert; zwei Schützen pro Zeile, größere Köpfe, Namen und getrennt gefärbte Werte. Im kleinen Querformat sind Köpfe rund 64 statt 40 Pixel groß. Oberkante beim Öffnen sichtbar, untere Tafel reicht aus dem Bildschirm. Bild und Liste scrollen als ein gemeinsames Objekt bis zum Bildschirmrand; kein separater Ausschnitt kappt Köpfe oberhalb der festen Bedienelemente. Zusätzlicher Scrollraum macht den unteren Originalrand oberhalb der Buttons sichtbar. Seitliche Originalpfeile aus dem Sammelheft wechseln zwischen Schützen und Keepern. Mindestens fünf Schützen schalten den rechten Pfeil frei; nach der Keeperwahl bestätigt „Aufstellen“. Verlassen/Zurück bleibt unten links.

Fünf benannte Tafeldateien gezielt per SHA-256 verglichen: vier identisch, nur coaching board_back.png übernommen. Feste Tore und Treffermarken aus der Nutzertextur unverändert integriert, generierte Zusatz-Tore/Marken entfernt. Markus oben und Pierre unten, groß neben den gezeichneten Toren. Die Rückseite scrollt beim Aufdecken zum ersten Keeper, damit sein Gesicht und seine Werte sofort vollständig sichtbar sind. Die echte Fünf-Frame-Drehung dauert 275 statt 550 ms, mit dezenter vorübergehender Unschärfe; bei reduzierter Bewegung ohne Animation. Hände entfallen vollständig.

Der Tutorialtext und die animierte Bildunterschrift enthalten keinen Gag-/Spaßwerte-Hinweis mehr. Die Bewertungen bleiben intern rein dekorativ; keine Änderungen an Schuss- oder Keepermechanik.

Intro: FC-Wappen von oben mit Schräglage und kurzem Rückstoß, schnell VS, TuS von unten mit entsprechendem Einschlag. Vorhandene Woosh-/Ballgeräusche vorläufig synchronisiert. Großer zentraler „Elfmeterschießen starten“-Button direkt unter POKALFINALE. Subtile helle Strahlen rotieren ab der unteren Mitte, auf einer 240 Pixel breiten Canvas ohne geglättete Skalierung. Bei verborgenem Tab pausieren Bewegung und Effekte, bei reduzierter Bewegung stehen die Strahlen still. Keine automatische Matchfreigabe; Escape startet ebenfalls nicht.

Prüfung: check-penalty-v103.cjs mit echtem Fingerscroll, Bild-/Inhaltsversatz, Zweispaltenlayout und Mindestgrößen, Mindestanzahl, 275-ms-Drehung, Originalrückseite ohne Zusatzplots, beide Keeper per Touch, Reihenfolge beim Zurückblättern, gestaffelte Wappen und bewegte Pixelstrahlen, manuellem Start sowie freiem Weg zum oberen Elfmeterpunkt. check-finale-v101.cjs deckt weiterhin vollständige Niederlage, bezahlten Wiederantritt, Neuladen ohne Doppelabbuchung, Sieg/Freispiel und 1080×1920-PNG ab; Navigation auf die sichtbaren Pfeile angepasst. Echte Handy-Abnahme bleibt in LAUNCH-CHECKLIST.md.

## Test 0.102 – Originaltafel, reine Spaßwerte und bewusster Finalstart

Nutzerkorrektur verbindlich umgesetzt: Bewertungen beeinflussen das Spiel überhaupt nicht. Alle 20 Schützen haben identisches Zieltempo, 55 Pixel Kontrollhalbbereite und 650 ms Flugzeit. Beide Keeper haben 650 ms Eingabefenster und 72 Pixel Reichweite; die unterschiedliche Körpergröße verändert nur die Zeichnung. Zahlen und Zehn-Elfmeter-Bilder sind reine fiktive Deko. Werte aus dem eigentlichen Schuss-HUD entfernt.

Sechs neue Originaltexturen gezielt per SHA-256 geprüft und übernommen: gui/profil_circle.png (32×32), coaching board_front/back sowie drei Drehphasen (je 125×168). Originalrahmen um ausgeschnittene Köpfe, Minecraftia für Reihenfolgenummern, kein Unicode-Haken beim Keeper. Kompakte Namen/Werte, vertikale Textausrichtung korrigiert. Die Tafel ist deckend; nur die Welt um die Seiten bleibt sichtbar. Bild und Liste bewegen sich als ein physisches Objekt beim Scrollen, bis der untere Originalrand sichtbar ist. Keeper auf der Rückseite, Umblättern mit den drei echten Frames. Zwei fiktive Zehn-Schuss-Verteilungen auf dem vorhandenen Spieltor, bis eine eigene Statistik-Torgrafik geliefert wird.

Fülltexte, Seitennummern und Hinweisbutton aus der Liste entfernt. Einmalige Anleitung nach demselben System wie die übrigen Minispiele, danach nur kurze Mindestanzahl und Auswahlbedienung. Bestehende Reihenfolgen, Kosten, Bank→oberer Punkt, Ergebnis und Speichern erhalten.

Intro startet nicht automatisch, auch Escape startet es nicht. „Finale starten“ ist die bewusste Freigabe. Hintergrund zeigt echte Spielpixel statt generischer Verläufe/Schrägstreifen. Die Wappen kommen weiterhin von links/rechts; reduzierte Bewegung bleibt unterstützt.

Weitere native Winterpflanzen im Stadion, ohne zusätzliche Kollisionen. Schutzrechtecke für gesamtes Spielfeld, beide Tore, Bank, Kiosk, Heizung/Arbeitsfläche, Kreidewagen, Tribüne, Zufahrt und Lampen. Die sichtbaren Bilder bleiben komplett innerhalb der 960×864-Karte. Wege sowie Fundstücksicherheitsprüfung bleiben erreichbar.

Neue Prüfung check-penalty-v102.cjs: identische Personenphysik, einmaliges Tutorial ohne Hilfe-Button, Originalkreis/Nummernschrift, keine Fülltext-/Seiten-DOM-Elemente, echter Fingerscroll mit gemeinsam bewegtem Tafelbild und Inhalt, unterer Rand, alle Original-Drehframes, beide sichtbaren Keeper, kein Haken, zehn Dekomarken pro Keeper, kein Start nach über vier Sekunden oder Escape, Start nur per Button, Spielfeldroute und nicht blockierende Begrünung. Screenshots für Tafel, Keeper, Intro und Stadion visuell geprüft. Fortbestehende Welt-, Figuren- und Kiosk-Modellprüfungen sowie vollständiger Finale-/Retry-/PNG-Export-Ablauf geprüft. Cache-Version 102.

Offene Zeichenaufträge mit konkreten nativen Pixelmaßen in PENALTY-TEXTURES.md: getrennte Hände, eigene Keeper-Torgrafik, optional zwei Ereignismarker, eigener Intro-Hintergrund sowie Sieger-/Niederlagenkarten. Vorhandene Tafel, Kreise und Köpfe nicht erneut zeichnen. Startscreen/Charakterwahl/App-Icon bleiben im anschließenden Launch-Block.

## Test 0.101 – Bank, oberer Elfmeterpunkt, Intro und Storykarte

Nutzerablauf umgesetzt: halbtransparente Taktiktafel über sichtbarer Welt, Schützen und Keeper wählen, danach zurück in die Welt. Keine direkte Finalöffnung. Zielring/Pfeil zum oberen Elfmeterpunkt (450,255), Bank bleibt (190,492). Erst am Punkt eigenständiges, überspringbares Wappen-Intro mit FC von links und TuS von rechts, VS und Pokalfinaltitel. Etwa 3,9 Sekunden, reduzierte Bewegung, Pause bei verborgenem Tab. Laufende Partien werden am Punkt fortgesetzt.

Abschlusskarte nach entschiedenem Match: Sieg rot/gold, Niederlage blau; aktueller Hintergrund vorläufig im Code. 1080×1920-PNG speichern, optional native Dateifreigabe; kein automatischer Post. Endstand, aktive Zeit, Taler aus Aufgaben/Training, Trainingstore, Finalversuch und Figur werden beim Abschluss eingefroren. „Meine Abschlusskarte“ im Menü öffnet dieselbe Karte erneut. Ältere abgeschlossene Partien bekommen einen kompatiblen Kartenschnappschuss. Alte, nicht gemessene Zeit wird nicht erfunden: „seit Update“. Spielzeit pausiert bei verborgenem Tab, im Einstellungsmenü und auf der Ergebnisansicht; nach erstem Sieg eingefroren. Regelmäßige Speicherung und vorhandene gesicherte Teststände bleiben erhalten.

Erstantritt gratis, nach Niederlage zunächst 25 Taler pro neuem Versuch. Abbuchung gemeinsam mit neuem Match am Punkt, nicht bei der Aufstellung. Fortsetzen oder Neuladen im Intro ohne zweite Zahlung. Speicherfehler rollen neue Buchung zurück. Training bleibt zum Verdienen weiterer 15 Taler pro Dreierserie verfügbar. Nach erstem Pokalsieg Freispiel und weitere Finalantritte kostenlos; spätere Niederlage sperrt Freispiel nicht erneut.

182 relevante Grafiken gezielt per SHA-256 abgeglichen: 86 neue und 11 geänderte Dateien importiert, Desktop unverändert. Alle 20 Figuren mit acht 64×128-Posen, eigene Köpfe und Schützenansichten; nun auch alle 20 im vorhandenen Spielfiguren-Menü und Kioskpool. Sören/Tobi mit tatsächlichen Ordnern sören/tobias und stabilen IDs. Beide FC-Keeper mit den verbesserten sechs Posen und gemeinsam normalisierten 80er-/120er-Metadaten. Gegnerkeeper erhält eigene kleinere Metadaten, keine versehentliche Ableitung vom größeren Pierre-Satz.

Neue Browser-/Modellprüfung check-finale-v101.cjs: sichtbare Welt/Overlay, 20 Porträts, freie Route Bank→oberer Punkt, Intro/Überspringen, vollständige reguläre Drei-Paar-Niederlage und Drei-Paar-Sieg über echte Schuss-/Keeperhandler, Geldmangel, bezahlter Wiederantritt, Neuladen während Intro, genau eine Zahlung, Freispiel, unveränderte Originalsicherung, eingefrorene Karte, tatsächlicher PNG-Download mit geprüften 1080×1920-Abmessungen. Layout in 844×390, 956×440, 1920×1080 und 390×844 mit Sicherheitsabstand geprüft, Screenshots visuell kontrolliert. Bestehende Welt-/Training-/Stadion-/Kioskprüfungen einschließlich Sicherung/Wiederherstellung bestanden. Alter Auswahlcheck ruft nun den aktuellen Ablaufcheck auf, behält seine Werte-/Reihenfolgenverträge. Cache-Version 101.

Noch offen: Nutzerabnahme des eigentlichen Finales und der Paraden, weitere Balance und individuelle Abschluss-Hintergründe. Danach eigener Startbildschirm, anfängliche Charakterwahl und vom Nutzer geliefertes App-Icon; verbindlich in LAUNCH-CHECKLIST.md festgehalten. Texturmaße und Datenflächen in PENALTY-TEXTURES.md.

## Test 0.100 – Schützen und Keeper an der Auswechselbank

Alle 20 angegebenen Schützen mit Sicherheit/Schusskraft übernommen; Pierre 7,8/10 und 1,61 m, Markus 5/10 und 1,67 m. Neues Menü an der Bank nach dem Kiosk: zuerst Schützen, dann Keeper. Kreisgesichter, rote halbtransparente Reihenfolgenummern, Entfernen mit Nachrücken, mindestens fünf / maximal 20, Weiter grau bis fünf und dann rot. Keeper dürfen schießen. Übrige Personen folgen im Sudden Death in Listenreihenfolge; alle 20 kommen vor der ersten Wiederholung dran. Diese Regel steht im Menü. Eingabeentwurf und Matchaufstellung separat gespeichert; eine laufende Partie bleibt fest und wird an der Bank fortgesetzt. Ältere Partien ohne Aufstellung bleiben mit Standardauswahl und Pierre fortsetzbar. Neuer gesicherter Elfmeter-Test im Menü, vorhandene Originalsicherung wird nicht ersetzt.

Werte erstmals wirksam: Sicherheit auf Markierungstempo und grüne Kontrollzone, Kraft auf Flugzeit und physikalisch verfügbare Gegnerreichweite, Keeperwert auf Eingabefenster/Reichweite, Größe auf Reichweite und Grafik. Name und Werte des aktuellen Schützen sowie gewählter Keeper im Finale sichtbar; tatsächlicher Schütze bleibt während Flug/Ergebnis derselbe. Kein automatischer Treffer bei zehn, keine Änderung der unabhängigen gegnerischen Zielwahl. Fünferregel, vorzeitiges Ende und paarweises Sudden Death erhalten.

Gezielter Assetabgleich: 45 relevante Dateien per SHA-256 geprüft, neun Änderungen und 18 neue Bilder übernommen. Dreizehn vorhandene Front-/Rückenansichten nutzbar, sieben fehlende Personen mit Initialen. Simons drei benötigte Ansichten jetzt eigenständig. Markuss sechs neue Keeperposen sind 1,25-mal so groß wie früher; Metadaten samt Fuß-/Kontaktpunkten und Zeichenskalierung entsprechend normalisiert. Pierres neue Laufansichten übernommen, alte Paraden vorläufig beibehalten; Sprungfeinschliff mit Nutzer noch offen. Keine Desktopdateien verändert. Weltfiguren-Auswahl weiterhin sechs vollständig eingebundene Figuren. Details und Texturvorschläge in PENALTY-PLAN.md und PENALTY-TEXTURES.md. Cache-Version 100.

Validierung: neue Modell-/Browserprüfung check-penalty-v100.cjs bestanden. Alle Werte, Auswahlgrenzen, Nummerierung, Entfernen, echte Touch-Auswahl und Finger-Scrollen, Tastatur, 20er-Reihenfolge, beide Keeper, geänderte Schussdauer, Eingabefenster, geometrische Paraden, Sudden Death, feste Matchaufstellung, Entwurf bei Abbruch, neue Aufstellung und Speichern/Neuladen geprüft. Layout bei 844×390, 956×440, 1920×1080 und 390×844, zusätzlich mit 21 Pixeln unterem Sicherheitsabstand; Screenshots visuell geprüft. Bestehende Welt-/Training-/Stadion-/Kiosk-/Feedbackprüfungen einschließlich Sicherung/Wiederherstellung bestanden. Ein gefundener Unterschied zwischen leerer gespeicherter Vorauswahl und Anfangszustand durch gemeinsame Normalform behoben. Echte Handyabnahme und subjektive Balance bleiben offen.

## Test 0.99 - Kiosk abgenommen, nur Hinweis unten links

Nutzer hat Kiosk mit Tafel, Kunden, Pfand und bisheriger Schwierigkeit abgenommen. Auf ausdrücklichen Wunsch den Verlassenbutton aus dem laufenden Kiosk entfernt, einschließlich UI-Update und Handler. Hinweis übernimmt allein dessen linken Platz und Autofokus. Keine gestapelten Buttons am Mülleimer, deutlich schmalere Bedienleiste unter Kühlschrank/Kisten. Verlassen im Ergebnisfenster und vorhandene Escape-Bestätigung bleiben funktionsfähig. Keine neue Textur und keine Balanceänderung.

Bestehenden vollständigen Touch-/Maus-Kiosktest an Escape statt den entfernten Button angepasst; Zehn-Kunden-Schicht, Tutorial-Pause, Ergebnis/Neustart und Fortsetzen bestanden. Tafel-/Pfand-/Layoutprüfung mit vier Bildschirmgrößen und 21-Pixel-Handysicherheitsabstand bestanden, entfernten Button ausdrücklich geprüft. Kiosk damit als abgeschlossen markiert. Nächster Schritt: Vorbereitung an der Auswechselbank und Finale. Pierre und Markus haben im Desktop-Quellordner inzwischen jeweils sechs gleich dimensionierte Torwartposen; Namens-/Dimensionsprüfung, noch kein Import/keine neue Auswahl. Bewertungen für die Spieler bleiben offen. Cache-Version 99.

## Test 0.98 - Kreidetafel als Kioskstatus und einzeln sichtbares Pfand

Beide vom Nutzer aktualisierten Originalhintergründe kiosk_inside.png und kiosk_inside_trash.png gezielt per SHA-256 abgeglichen, als unveränderte 320×180-Dateien übernommen. Keine weiteren Texturen gescannt oder Desktopdateien verändert. Die längere leere Tafel trägt jetzt oben die drei X, am gezeichneten Personen-Symbol bedient/10 mit kleiner Zusatzzeile für offene Kunden und an der gezeichneten Stoppuhr die verbleibende Zeit. Gemeinsame Formatierung FCLKioskScene.status für echte Canvaszeichnung und Screenreaderwerte. Derselbe Tafelrenderer auch in der unabhängigen Tutorialvorschau. Obere Leiste und eigener Vollbildbutton komplett aus HTML/Handler entfernt; keine zweite sichtbare Statusanzeige. Bildfüllender Hintergrund und direkte Zeichenauflösung aus 0.97 bleiben erhalten.

Sichtbaren Pfandzähler samt DOM-Element entfernt; die Anzahl bleibt nur im zugänglichen Namen der Aufnahmefläche. Flaschen einzeln aufrecht nebeneinander, bis zu drei pro blockiertem Teller; bei mehr Pfand weitere Reihe dahinter. Sechs Flaschen sind sechs vollständig getrennte Grafiken. Jede Rückgabe transportiert genau eine Flasche; Plätze bleiben blockiert, solange dort noch eine steht. Essen darunter bleibt erhalten. Verlassen/Hinweis unten links bleiben verfügbar: der Vorschlag, zum Abbrechen bis zu drei Minuten warten zu müssen, wurde zugunsten eines freiwilligen Abbruchs nicht übernommen. Kein neuer Schwierigkeits- oder Zeitwert.

Validierung: neue Browserprüfung check-kiosk-v98-browser.cjs in 844×390 (Pixeldichte 2, unterer Sicherheitsabstand 21), 956×440 (Pixeldichte 3), 1600×736 und 1920×1080. Tafel bei zwei Fehlern, 4/10 bedienten Kunden, sechs offenen und 0:51 Restzeit auf tatsächliche Zeichenaufrufe und zugängliche Werte geprüft. Sechs getrennte Flaschengrafiken gezählt und alle sechs einzeln per Touch in eine Leergutkiste geräumt; Plätze anschließend frei, vorbereitetes Essen erhalten. Vollständige Zehn-Kunden-Schicht per Touch, Mausdrag, Ergebnis/Sounds, Testsicherung sowie bestehende Kiosk-/Weltprüfungen bestanden. Cache-Version 98.

## Test 0.97 - Bildfüllender Kiosk und wieder erkennbare Originalfiguren

Die Darstellungsänderung aus 0.96 war vom Nutzer abgelehnt: dunkle Restflächen, zu kleine Szene und Detailverlust in den Kunden. Vergleich mit der Rasenheizung: dort proportionaler cover-Hintergrund über den ganzen Dialog. Kiosk nun ebenfalls bildfüllend mit einheitlichem Maßstab, unten verankert. Auf breiten Handys wird obere Dekoration beschnitten; keine Geräte oder Kisten seitlich abgeschnitten. Kein zweites Hintergrundstück und kein dunkler Szenenrahmen.

Ursache der groben Kunden: Originale 64×128 wurden in den festen 320×180-Gesamtcanvas auf etwa 23×45 heruntergerechnet und danach vergrößert. Zeichenfläche nun an tatsächliche Szenengröße und Pixeldichte angepasst (bis Faktor 2), Layout bleibt 320×180. Originalgrafiken werden direkt in diese Fläche gezeichnet. Dadurch bleiben Gesicht, Trikot, Teller, Flaschen und Zutaten deutlich detaillierter. Geometrie und Touchflächen verwenden weiterhin denselben Maßstab; Ankunft, Pfandhindernisse, Sounds und gemeinsames Tutorial erhalten.

Sechs Kisten samt Treffflächen drei logische Pixel höher, damit auch mit 21 Pixeln unterem Handy-Sicherheitsabstand mindestens 44 Pixel freie Bedienhöhe vor den Footerbuttons verbleiben. Mobile Kopfzeile auf 40 Pixel, damit sie die oberen Bestellblasen nicht überdeckt. Vorhandene Geräte-/Tellerpositionen und sämtliche Zeitwerte beibehalten.

Validierung: Screenshots visuell in 844×390 mit Pixeldichte 2, 956×440 mit Pixeldichte 3, 1600×736 entsprechend Nutzerscreenshot und 1920×1080 geprüft. check-kiosk-v97-browser.cjs prüft bildfüllende unverzerrte Szene, native Kundendetails ohne kleinen Zwischenraster, freie Touchflächen mit simuliertem 21-Pixel-Sicherheitsabstand und echte Pfandrückgabe. Vollständige Touch-Schicht und Mausdrag sowie bestehende Kioskmodelle/Sounds/Testsicherung geprüft. Keine neuen Assets übernommen. Cache-Version 97.

## Test 0.96 - Kiosk-Ankunft, Pfandhindernisse und proportionale Szene

Kunden laufen mit zwei vorhandenen seitlichen Posen in 0,9 Sekunden hinter der Ausgabe an ihren Bestellplatz. Bestellung und Geduld beginnen erst bei Ankunft; die Schichtzeit läuft weiter. Hinweis pausiert auch die Ankunft. Die gewählte Spielfigur bleibt aus dem Gästepool ausgeschlossen.

Leere Flaschen belegen jetzt konkrete Tellerplätze, gleichmäßig auf die drei Plätze verteilt. Zwei Flaschen blockieren zwei Plätze, drei alle drei. Antippen einer Flasche und Abgabe in eine freie Leergutkiste gibt genau diesen Platz frei. Vorbereitetes Essen darunter bleibt erhalten. Abgebrochene/ungültige Abgabe stellt die Flasche an ihren ursprünglichen Platz zurück; volle Kisten überschreiben nichts. Die obere Handanzeige samt Zurücklegen-/Wegwerfen-Buttons entfällt, der Gegenstand selbst bleibt beim Zeiger sichtbar. Wegwerfen geht weiterhin an der Mülltonne. Keine zusätzlichen Fehlerpunkte für liegen gebliebenes Pfand und keine verkürzten Gar-/Geduldzeiten: zunächst diese neue Organisationsaufgabe testen.

Gemeinsamer nativer 320×180-Szenenrenderer kiosk-scene.js für echtes Spiel und Ghost-Hand-Vorschau. Kisten, Teller, Zutaten, Kühlschrank und Gäste verwenden dieselben Positionen; alle drei Leergutkisten sind im Tutorial sichtbar. Die 22-Sekunden-Vorschau zeigt auch den blockierten Teller und dessen Freigabe. Die echte Runde bleibt dabei unverändert und pausiert.

Mobile/Desktop: Kioskszene proportional in die verfügbare Fläche oberhalb der Footerbuttons eingepasst, inklusive Safe Areas. Kein Strecken auf ein fremdes Bildverhältnis und kein zweiter Hintergrund unter dem Bild. Dunkle Restflächen bei abweichenden Bildschirmformaten. Der Canvas zeichnet die vorhandenen Assets mit ausgeschalteter Glättung; DOM-Treffflächen folgen derselben Geometrie.

Validierung: Modelltest check-kiosk-v96.cjs für Ankunft, Geduld, konkrete Flaschenplätze, Rückgabe, volle Kisten und erhaltene Teller. Neuer Browsercheck für 844×390, 956×440, 1920×1080 und 390×844, echten Touch zum Freiräumen, pausierte Ankunft und identische Kistenkoordinaten in Spiel/Tutorial. Komplette Touch-Schicht mit zehn Bestellungen inklusive Aufräumen, Mausdrag, Gewinn/Verlust, Sounds, Testsicherung sowie bestehende Welt-/Stadion-/Audio-/Feedbackprüfungen bestanden. Keine neuen Assets übernommen. Cache-Version 96.

## Test 0.95 – Übergabesounds, Servicefehler und neue FC-Figuren

Essgeräusch kiosk_customer_happy jetzt ausschließlich bei erfolgreicher Tellerübergabe, neuer bestätigter Originalsound kiosk_drink.ogg ausschließlich bei Getränkeübergabe. Beide auch vor Abschluss einer gemischten Bestellung, unabhängig von der Lieferreihenfolge. Falsche Übergabe bleibt ohne Konsumgeräusch. Letztes Essen/Trinken darf beim Ergebnisfenster ausklingen; generischer Erfolg weiterhin genau einmal. Eigene Konsum-Audiogruppe wird bei Hinweis/Schließen/neuer Runde beendet. Ankunfts-/Verlustereignis allein löst kein Essgeräusch mehr aus.

Alle Kisten drei logische Pixel nach oben, volle linke Kisten zusätzlich drei nach rechts; Trefferflächen folgen. Pappteller und getragener Teller +5 Prozent (17 → 17,85), Reihe links bei x=69/86,85/104,7. Leere Rückgabeflasche etwas links, damit sie den ersten größeren Teller nicht verdeckt. Alle Änderungen relativ zur nativen 320×180-Szene; der sichere Holz-Bodenabschluss aus 0.94 bleibt bestehen. Verlustfenster mit „MISERABLER SERVICE!“ und „Das war ja ein miserabler Service! Versuch es noch einmal.“.

Erste Schwierigkeitsänderung: verbrannte Zubereitungsportion zählt als X. Jede Wurst-Zweierpackung erhält eine gemeinsame batch-ID; einmal verbranntes Päckchen gibt ein X, nicht zwei. Einzelne Pommesportion hat eigene ID. Unabhängige Päckchen zählen getrennt, auch bei gleichem Zeitpunkt. Erneutes Zeichnen, Aufnehmen oder Zurücklegen bereits verbrannten Essens erzeugt keine weiteren Fehler. Gemeinsames Limit: gegangene Kunden plus verbrannte Portionen; beim dritten Fehler Schicht verloren. r.lost bleibt die echte Kundenzahl, r.burnMistakes separat, r.mistakes liefert die Summe. Reset leert Zähler und Batch-IDs. Keine weitere Verschärfung der Garzeiten oder Kundengeduld in diesem Update.

Angeforderter vollständiger Texturabgleich: 459 Bilder per SHA-256 verglichen, acht geänderte und 34 neue Bilder übernommen. Sechs aktualisierte Timo-Posen, beide aktualisierten 320×180-Kioskhintergründe; vollständige neue Chrissi-/Florian-/Lauro-/Simon-Sätze mit je acht 64×128-Posen. Alle fünf geprüften Front-Sprites haben sichtbare Höhe 113 und Fußzeile 119; vorhandener Fußanker 120 und Welt-/Innengrößen bleiben. Sechs unterschiedliche Figuren im Menü und Kioskgäste aus den jeweils anderen fünf; unvollständige Ordner bleiben draußen. Simons acht Dateien sind per SHA-256 vollständig identisch mit Lauro; deshalb zwar übernommen, aber bis zur eigenen Gestaltung nicht als zusätzliche Figur freigeschaltet. So erscheint kein optischer Doppelgänger der gewählten Figur. Neues FC-Wappen und snow_defrost.png in den passenden Assets übernommen, aktuell für spätere Szenenarbeit vorgemerkt. Desktop unverändert. Dazu ein neuer Trink-Sound, insgesamt 43 übernommene Dateien. Nachkontrolle keine offenen Bilddifferenzen.

Nach dem Kiosk künftig zur Auswechselbank, dort Keeper und Schützenreihenfolge mit Bewertungen 1–10 wählen. Als nächster Arbeitsschritt in PENALTY-PLAN.md gespeichert; noch keine erfundenen personenbezogenen Werte, keine vorgezogene unfertige Bank-Aktion.

Validierung: neue Modell-/UI-Prüfung check-kiosk-v95.cjs für batchbasierte X, kombinierte Niederlage, Reset, beide Lieferreihenfolgen, Teilbestellungen, reine Getränke, falsche Übergaben und letzten hörbaren Konsum. Bestehende komplette Touch-Kioskschicht mit zehn Kombiteller-/Bierkunden und echten Mausdrags, sicherer Kühlschrank, Tutorial-Pause, erneute Tests/Replay und Originalsicherung bestanden. Originaldrink im echten Browser dekodiert (0,47 s). Alle sechs aktiven Figuren-/Dateigrößen/Fußanker geprüft, Kundenausschluss für die ausgewählte Figur. Welt-/Stadion-/Audio-/Feedbackprüfungen. Cache-Version 95.

## Test 0.94 – Direkt zum Kiosk, Originalpositionen und eigene Sounds

Neuer Menübutton Kiosk-Test: nach dem Kreiden öffnet den reparierten Kiosk direkt mit frischer Runde/Tutorial. Bestehende Originalsicherung bleibt unangetastet; Charakterwahl bleibt erhalten. Heizung und Suchbild mit gültigen gewonnenen Snapshots, alle tatsächlichen Kreidemarken gesetzt. Eigener neuer kioskTest-Hinweis und Ladevalidierung. Container-/Spielfeld-/Kiosk-Teststarts leeren alte live/preview-Kioskrunden. openKitchen erzeugt nach jeder beendeten, erlaubten Runde eine neue Instanz: kein alter 10/10-Stand. Normale Wiederholung weiterhin erst nach Pokalsieg. Fortsetzen laufender Schichten wie bisher innerhalb derselben Seite.

Verkauf startet direkt nach Spielen im Tutorial. Gemeinsame Tutorial-Hooks für Öffnen/Abschluss; bekannte Anleitung überspringt den Extra-Startschritt. Zentraler Button aus HTML/Handler/UI entfernt. Kisten wieder bei nativer Bildposition y=141,5, Treffer y=142. Teller x=72/89/106, groß wie 0.93; Dampf folgt ihren Zentren. Mobile Szene endet etwas früher, darunter wird der native Holzfußboden fortgesetzt, statt Kisten gegenüber ihrem gezeichneten Hintergrund hochzuschieben. Dadurch echte Touch-Mittelpunkte frei von den linken Footerbuttons; Mindesttreffflächen beibehalten.

Kühlschrank mit einem sichtbaren Gesamtziel während eine warme/kalte volle Flasche gehalten wird. Einzelne Hotspots dann verborgen; Modell place('beer') sucht den ersten freien Platz. Beim Herausnehmen einzelne Fächer wie bisher. Pointer-, Tap- und Tastaturabgabe vereinheitlicht. Nicht überschreibbar; bei vollen Fächern bleibt die Flasche erhalten/zurücklegbar. Bubble-Capture-Verlust von Kind-Elementen bricht keinen laufenden Szenen-Drag ab.

Alle sieben angekündigten kiosk_*.ogg gezielt per SHA-256 übernommen (213026 Bytes), Desktop unverändert. Grill 5,20 s/Fritteuse 4,54 s als genau eine leise Schleife je Gerät, keine Vervielfachung durch Portionen. Originale ready/burnt/plate/customer_happy/customer_leave bei echten Zustandswechseln. Letzte Bestellung wertet nur über das gemeinsame Ergebnisfenster, damit kein zweiter Erfolgston entsteht. Schleifen stoppen bei Tutorial/Bestätigung/Ergebnis/Schließen/Hintergrund und ausgeschalteten Effekten. Bestehende Audio-Epochen verhindern nachträglich startende, zuvor noch ladende Schleifen. Dauerstatus unten rechts entfallen; kurze echte Fehlerhinweise sind möglich.

Validierung: aktualisierter kompletter Kiosk-Browsertest mit zehn Kombiteller-/Bierbestellungen per Touch, echten Mausdrags, Zeitablauf/drittem verlorenen Kunden, Figurenausschluss und einer Ergebniswertung bestanden. Neue gezielte Prüfung check-kiosk-v94.cjs für Menüstart/Backup, Auto-Start, native Kisten/Tellerpositionen, Gesamt-Kühlschrankziel ohne Überschreiben, einzelne Entnahme, sieben Originalsounds, Loop-Deduplizierung/Stop und pausierten Hinweis, neue Runde nach abgeschlossenem Test und erlaubtem Replay. Bestehende Welt-/Stadion-/Audio-/Feedback-Modellprüfungen. Cache-Version 94. Keine Balanceänderung.

## Test 0.93 – Kioskbedienung und gezielte Korrekturen

Tribünenfund spielt ausschließlich den üblichen ui_click. Eigenes clean.ogg nur noch beim abschließenden Glanzwischen. Tonnenankunft weiterhin trash.ogg. Suchbuttons vom allgemeinen Click-Listener ausgeschlossen, damit der explizite Klick nicht doppelt ausgelöst wird. Nordwagen wieder exakt zentriert (x−16 statt x−4), Höhe y−40 unverändert; teilweise verdeckt wie vom Nutzer gewünscht. Kreideprozent nur bei lineCarry, beim Abstellen sofort ausgeblendet.

Kiosk: Verkauf starten mittig im Bildschirm, Teller/mitgeführte Teller von 12,1 auf 17 logische Pixel vergrößert. Alle Hotspots mindestens 44×44 CSS-Pixel, nächstgelegene Fläche löst gemeinsame Ränder kleiner Kühlschrankfächer auf. Tellerplätze gleichmäßig nebeneinander. Kistenreihe etwas höher, damit Verlassen/Hinweis links unten keine Kistenfläche verdecken. Mülltonne über ihren oberen sichtbaren Bereich bedienbar, ohne Überschneidung mit dem Footer. Doppelte Kistenbeschriftungen entfernt. Handzustand, Zurücklegen und Wegwerfen bleiben erhalten.

Kunden aus allen vollständig eingebundenen WORLD_CHARACTERS außer der ausgewählten Spielfigur. Zufällig gemischter Vorrat deckt die übrigen Personen ab, bevor er neu gemischt wird; vermeidet unmittelbare Wiederholung an der Vorratsgrenze. Mehrfache Besuche und gleichzeitiges Wiederauftauchen erlaubt. Bei Figurenwechsel wird ein inzwischen unzulässiger Kunde ersetzt. Momentan jeweils zwei mögliche Kunden aus Julio/Phillip/Timo. Leere Personenordner werden nicht geladen. Gäste mit korrektem 64×128-Quellverhältnis, unter der transparenten Ausgabetheke. Dieselbe Ausschlussregel gilt für den Tutorialgast.

Eigenständiges Ghost-Hand-Tutorial mit echten Kioskgrafiken für eine vollständige Kombiteller-/Bierbestellung samt Leergut. Erstes Öffnen automatisch, Hinweis wiederholt es. Tutorial nutzt eigenen Canvas und verändert keine Zutaten, Kunden oder Runde. Spielzeit, Geduld und Geräte pausieren während Tutorial/Verlassen-Bestätigung/Ergebnis. Kiosk-Tutorialkennzeichen im gespeicherten Fortschritt zugelassen. Gemeinsame Ergebnisfenster für zehn bediente Kunden, drei verlorene Kunden und Zeitablauf; Erfolg genau einmal beim Popup. Bei Verlust erneut versuchen, Verlassen führt zurück ins Stadion und der bestehende Aufgabenfortschritt bleibt maßgeblich. Laufende Kioskschicht wie bisher innerhalb derselben Seite beim Schließen/Öffnen fortsetzbar; kein neuer Reload-Speicher für Schichtzustände.

Acht unabhängige Grill- und zwei Fritteusen-Teilbalken: Garfortschritt gold, fertig grün, danach zunehmend orange/rot bis dunkelrot. Färbung pro Portion; Zusatzanzeige nennt die früheste verbleibende Zeit bis zum Verbrennen und Anzahl verbrannter Portionen. Zeitwerte unverändert: Wurst 6+24=30 Sekunden, Pommes 7+20=27 Sekunden; Bier 4 Sekunden bis kalt. Geduld/Ankunft/Rezepte/Schichtziel nicht neu ausbalanciert. Neue eigene Kiosk-Sounds erst nach Upload gemäß KIOSK-SOUNDS.md einbinden.

Browserprüfung bei 844×390 mit echten Touch-Eingaben: Tutorial pausiert die echte Runde auch mitten im Braten; falsche Abgabe behält Zutaten; zehn vollständige Kombiteller-/Bierbestellungen erfolgreich, genau ein Erfolgston, danach korrekter Ausstieg. Dritte verlorene Bestellung und Zeitablauf mit Verlustfenster, jeder gewählte Charakter ausgeschlossen und beide anderen vertreten. Desktop-Mausdrag in einen einzelnen Fritteusenkorb. Warnung eine Sekunde vor Verbrennen und tatsächlicher Texturwechsel geprüft. Alle 19 Kiosk-Hotspots mindestens 44×44 und im Bildschirm. Bestehende Stadionprüfungen einschließlich der neuen Klicksound-Regel und Spielstandsicherung. Keine neuen Desktop-Assets übernommen; Cache-Version 93.

## Test 0.92 – Tribünenabschluss und TuS Rasendorf

Heizung und bisherige Tribünenbedienung vom Nutzer abgenommen. Die neuen Originaldateien clean.ogg (1,55 s), trash.ogg (0,91 s) und minigames/grandstand/vignette.png eingebunden. Reinigen beim Entfernen von Netzen/Schmutz und beim Glanzübergang; Müllgeräusch bei Ankunft in der Tonne. Kein Pfandkistenklang. Native Vignette bildschirmfüllend über der Szene, unter Tonnen und Bedienelementen, ohne Zeigerereignisse. Im echten Browser Alpha links 133/255, Mitte 0, rechts 76/255; Touch-Fund trotz Vignette erfolgreich.

Nordwagen von y−64 auf y−40 und zwölf Weltpixel zur rechten Hand versetzt. Bleibt hinter der nordwärts laufenden Figur, ist seitlich sichtbar und schwebt nicht mehr über ihrem Kopf. Originalgrafik ohne Rotation; andere Richtungen unverändert. Radpunkt/Kreideauftrag folgen derselben Berechnung. Zentriert nur nach unten; der alte Zentrierungstest für Norden ist entsprechend angepasst.

Fiktiver Gegner überall TuS Rasendorf, einschließlich Spielstandmigration und Startkarte mit Originalwappen. Alle 15 PNG-Dateien aus characters/penalty/tus/ übernommen. Sechs native Torwartposen ersetzen den alten Skin; gleicher Pose-/Kontaktpunkt-Vertrag wie Pierre. Gegnerischer Schütze mit den neuen Rückenposen sichtbar. Eigener Torwart Pierre bleibt bestehen; Auswahl der Spielfigur unabhängig. Elfmetermenü und Balance werden später gesondert finalisiert.

18 angekündigte Originaldateien gezielt per SHA-256 abgeglichen/übernommen, Desktop unverändert. 345 Spielbilder geladen. Cache-Version 92. Neue Prüfung check-stadium-v92.cjs für Gegnername/Posen/Schütze, Nordlayout, Vignette und dekodierbare Originalsounds; bestehender vollständiger Stadion-Browsertest einschließlich Maus/Touch, Ghosts, Popup-Erfolg nur einmal, Fortschritt, Wiederholungen und Spielstandsicherung bestanden.

Kiosk nur geprüft, Bedienung/Balance unverändert. Tatsächlich bereits vorhanden: 10 Kunden in 180 Sekunden, Niederlage beim dritten verlorenen Kunden, drei Plätze, alle sieben Rezepte sofort zufällig, 60 Sekunden Geduld und sieben Sekunden Ankunftsabstand. Keine gemeinsamen Ergebnis-/Ghost-Tutorial-Abläufe. Nächster konkreter Arbeitsschritt in KIOSK-PLAN.md; vorgeschlagene schwierigere Werte sind noch nicht spielgetestet oder aktiviert.

## Test 0.91 – Figurenwahl, lesbare Tribüne und vollständige Aufgabenmarker

Telefonbox bleibt nach dem Containerausbau als Weltobjekt stehen. Ihr kleiner Boden-Fußabdruck bleibt ebenfalls bestehen, ohne dass die erledigte Ausbauaufgabe erneut einen Marker erhält.

Sammelringe auch auf dem Trainingsfeld: die frühere Ausnahme in outdoor() entfernt. Der allgemeine Marker-Durchlauf verwendet dieselbe Zielliste für die Pfeiltextur über dem Objekt wie für Ring und Effekte. Dadurch erhalten sowohl Stangenbündel als auch Ballsack einen objective_marker. Keine doppelte Zeichnung des bisherigen Trainingsziels; bereits erledigtes Training behält seinen dezenten Wiederholungsring. Im Modell tatsächliche Ring- und Marker-Zeichenaufrufe für alle drei Außenbereiche und beide Liefergegenstände gezählt.

Tribünenbild proportional auf die maximal mögliche Bildschirmhöhe vergrößert, begrenzt nur durch Bildverhältnis und sichere Gesamtbreite neben den Tonnen. Bei 844×390 mit Touch-Pointer mehr als 95 Prozent Bildschirmhöhe. Tonnen/Zähler weiter innerhalb der sicheren Fläche oberhalb der linken Buttons. Sichtbares Papier von 16 auf 22 Bildpixel, Netze auf 38×32 und Schmutz auf 52×26 vergrößert; Bälle 28×28, mindestens 44×44 große Treffflächen beibehalten. Vorhandenes cloth_wipe deutlicher beim Entfernen von Netzen/Schmutz und am Glanzübergang. Pfandkisten-Drop durch eigenen kurzen synthetischen Raschelton ersetzt, 90-ms-Mindestabstand gegen Klangstapel. Keine neue Sounddatei nötig. Eigene Aufnahmen später optional. Vignette erst nach finaler Szenenabnahme.

Kreiden mit eigener sichtbarer Prozentanzeige unter dem Guthaben, auch bei eingeklappter Aufgabenanzeige und abgestelltem Wagen. Fortschritt aus tatsächlichen Kreidemarken, inklusive Wiederholung. Fertiger Platz blendet die Anzeige aus. Nordwagen vorsichtig vier Weltpixel nach unten verschoben (Bildoffset -64 statt -68); Rad und Kreideauftrag bleiben an derselben gemeinsamen Layoutberechnung. Seiten-/Südansicht unverändert.

Im Menü Julio, Phillip und Timo direkt auswählbar. Je acht Originalposen aus den neuen Personenordnern characters/penalty/fc/<name>/ geladen, Auswahl im Spielstand gespeichert; Teststarts und Neustart erhalten die gewählte Figur. Legacy-Spielstände starten mit Julio. Alle 24 Bilder sind 64×128, sichtbare Höhe 113 Quellpixel, Fußpunkt 120; dieselbe Weltgröße für alle drei. Chrissi/Lewin noch leer, daher nicht als unfertige Optionen angeboten. Quelldateien gezielt per SHA-256 abgeglichen, 24 Dateien übernommen, Desktop unverändert.

Innenraumfaktor zusätzlich ×1,18: sichtbare Figurenhöhe innen etwa 62,69, außen weiter 47,30 Weltpixel. Brücken-/Durchgangs-Transparenzbereich an die größere Bildhöhe angepasst. Getragene Dekobox bei Rückenansicht vor dem Figurzeichnen, bei Front-/Seitenansicht danach; dadurch hinter dem nach oben laufenden Spieler.

Sperrbildschirm-Audio bewusst unverändert: bestehendes playback-Verhalten und Pause bei Hintergrundbetrieb erhalten. Keine Umstellung auf ambient, die das Verhalten zu Stummschalter/anderen Audioquellen ändern könnte. Die Plattformdarstellung der Mediensteuerung lässt sich nicht verlässlich als verschwunden abnehmen, ohne ein echtes iPhone einzubeziehen. Quellenprüfung: W3C Media Session und Audio Session, WebKit AudioSession-Berichte.

Validiert: Browser 1920×1080 und 844×390, große Tribüne, sichere Tonnen/Buttons, Ghost-Hinweise, Sammelflug und Glanzabschluss. Einmaliger Erfolg unverändert, vollständige Heizungsrunde weiterhin bestanden. Alle drei Figuren live umgeschaltet, gleiche Außenhöhe, vergrößerte Innenraumansicht mit rückwärtiger Dekobox und sichtbare Kreideprozentanzeige geprüft. 336 Bildreferenzen ohne Laufzeitfehler. Modellprüfungen für Auswahl/Wiederaufnahme, permanente Telefonbox, Ringe/Marker in allen Zonen, Dekobox-Tiefenreihenfolge in vier Richtungen, Fußpunkte, Nordrad und Kreidefortschritt. Bestehende Trainings-, Währungs-, Audio- und Wiederholungsprüfungen bestanden. Endgültige Suchbarkeit/Soundwirkung und Nordwagenposition bitte auf dem echten Handy abnehmen.

## Vorheriger Stand

## Test 0.90 – Mobile Bedienelemente, einmaliger Erfolg und Aufgabenmarker

Erfolgsrückmeldung von Kabelspiel und Tribüne ausschließlich beim Ergebnisfenster: sofortigen Erfolgssound aus changed() entfernt; allgemeine HUD-Fortschrittspulse während eines offenen Stadion-Minispiels unterdrückt. Das HUD aktualisiert seinen Fortschrittsvergleich trotzdem, sodass beim Schließen kein zweiter Puls nachkommt. Beide Ergebnisfenster mit explizitem exitLabel „Verlassen“ statt „Zum Container“.

Verlassen/Hinweis wie beim Pfand-/Materialspiel unten links, dieselben Schriftgrößen, Abstände und --edge-left/--edge-bottom einschließlich 60-Pixel-Mindestabstand im mobilen Querformat. Metallschienen als eigene Bildebene über die gesamte Bildschirmhöhe. Proportionale interaktive Kabelfläche vollständig innerhalb der sicheren Fläche oberhalb der Bedienleiste; keine Kabelwege oder Anschlüsse unter Buttons. Tonnen und Tribüne als zusammenhängende zentrierte Gruppe innerhalb derselben sicheren Fläche, links direkt neben der Tribüne statt am Bildschirmrand. Alle drei Zähler bleiben oberhalb der Buttons sichtbar.

Erste Sammelaufgabe ohne generierte goldene Ellipsen. Einheitlich objective_ring mit vorhandenen Licht-/Pixelpartikeln, genau einmal pro noch offenem Gegenstand. Nahinteraktion zeichnet keinen zweiten Ring darüber. Beim Trainingsaufbau erhalten Stangenbündel und Ballsack gleichermaßen die vollen Marker, solange beide zur Wahl stehen. Bereits gelieferte oder getragene Geräte nicht erneut am Abholplatz markieren; Lieferreihenfolge bleibt frei.

Neue telefon_box.png (64×168) ersetzt den generierten Platzhalter am bisherigen Anrufpunkt. Proportional 24×63 Weltpixel. Aufgabenbeschreibung nennt nun die Telefonbox. Genau eine angekündigte Quelldatei per SHA-256 abgeglichen und übernommen, Desktop-Original unverändert.

Julio innen und draußen mit Faktor 1,17 vergrößert, sichtbare Außenhöhe nun rund 47,30 statt 40,425 Weltpixel. Fußpunkt und bestehender Innenraumfaktor erhalten. Schatten und gehaltene Gegenstände passen sich an. Schaufel von 20 auf 32 lokale Bildpixel vergrößert, am Schaft statt an der Bildmitte zur Hand ausgerichtet, Drehung nach innen korrigiert, Gehbewegung berücksichtigt. Rückenansicht zeichnet die Schaufel hinter dem Körper. Keine zusätzlichen Figurenbilder nötig.

Validiert: Browser 1920×1080 und 844×390 mit Touch-/Coarse-Pointer und 60-Pixel-Seitenabständen. Genau ein Erfolgssound und ein grüner Ergebnispuls je Spiel nachgewiesen; kein Erfolg vor dem Pop-up. Voller Rahmen, freier Button-/Anschlussbereich, benachbarte sichere Tonnen mit Zählern, beide Ghost-Hinweise, Sammelflug und Glanzabschluss. 312 Bilder und beide OGG-Dateien ohne Laufzeitfehler. Zwölf Wegkacheln und 140 Pflaster-Ränder/-Ecken weiterhin pixelgenau. Modellprüfungen für Sammel-/Trainingsmarker, freie Lieferreihenfolge, Figurengröße/Fußpunkt, Schaufel und Telefontextur. Bestehende Trainings-, Währungs-, Wiederholungs- und Audioprüfungen bestanden. Sichtbare Wirkung von Schaufel und Größe sowie reale Dynamic-Island-Abnahme bleiben auf dem echten iPhone zu kontrollieren.

## Vorheriger Stand

## Test 0.89 – Julio, echte Sammeltonnen und Kabel-Feedback

Original-Kabelrahmen reicht nun über die gesamte Bildschirmhöhe. Rahmen und Anschlüsse teilen dieselben Koordinaten; native Bildproportionen im Querformat erhalten. Restlichen Dialogrand entfernt. Untere Bedienelemente in die freie Lücke zwischen den Anschlussspalten gesetzt, damit auf dem Handy auch das unterste Paar frei bleibt.

electric.ogg läuft als leise Schleife ab Auswahl bzw. Aufnahme des Kabels. Loslassen, Verbinden, Abbruch, Hinweis, Größenwechsel, Fensterwechsel oder Schließen stoppen die Gruppe. Ausstehende Audio-Ladevorgänge prüfen Gruppen-/Sitzungsversion, damit ein bereits losgelassenes Kabel nicht verspätet zischt. Fehler nutzen shock.ogg, dazu 90 größere blaue/weiße Pixel, drei kurze Lichtbögen und einen einmaligen blauen Lichtschein. Keine rasche Blitzfolge.

Fertige Rasenheizung bietet bis zum Pokalsieg keine Aktion und keinen Interaktionskreis. Auch erfolgreiche Kiosk-Schichten und Teststand-Container-Minispiele bieten vorher keine Wiederholung. Training bleibt wiederholbar. Nach Pokalsieg: Kabelspiel und Tribüne als kostenlose, vom Aufgabenfortschritt getrennte Wiederholungen, auch im Menü. Kreiden kann im Menü erneut begonnen/beendet werden; Wiederholungsmarken bleiben getrennt vom fertigen Platz. Reise beendet diese Wiederholung, Neuladen stellt den fertigen Platz wieder her. Bereits gewonnener Pokal bleibt auch bei neu gestarteter oder verlorener Finalwiederholung freigeschaltet.

Tribüne: drei neue bin_paper/bin_cobweb/bin_dirt (48×60) ersetzen Müllsäcke, proportional groß links neben der Szene. Suchsymbol deutlich größer daneben. 48 dauerhaft verteilte Requisiten, davon 24 hellere bzw. neutrale Becher, Teller, Flaschen und Torwarthandschuhe. Weniger rote Kleidung; weiterhin keine Materialwagen/Ballsäcke auf den Sitzen, vier Bälle auf Laufwegen, je fünf echte Papier-/Netz-/Schmutzfunde.

Julios acht Originalposen als Testfigur statt bisherigem Weltspieler. Dateien sind tatsächlich 64×128 statt 64×96; sichtbare Körperhöhe 113 statt 77 Quellpixel. Proportionale Skalierung auf die bisherigen 40,425 Weltpixel Körperhöhe, Fußpunkt auf Quellzeile 120. Keine Stauchung. Innen weiterhin der bisherige Größenfaktor. Training nutzt dieselbe Anpassung mit bisheriger sichtbarer Laufhöhe. Gegner bleibt die alte Figur, Pierre bleibt unverändert. Schaufel als separates gehaltenes Objekt, keine acht Zusatzbilder nötig. Für kommende Personen siehe CHARACTER-ASSETS.md.

Vertikale path_soft_top/mid/bottom wieder exakt in Originalrichtung ohne Spiegelung. Gras → weicher Weg → transparente Schneeauflagen unverändert.

Gezielter SHA-256-Abgleich von 26 Quelldateien: drei Sammeltonnen, acht Julio-Posen und shock.ogg neu übernommen (12 Dateien); 14 bereits aktuelle Dateien unverändert. Desktop-Originale nicht geändert. Modelltests für Wiederholungssperre, isolierte Wiederholungen ohne erneute Kosten, erhaltene Kreidelinien/Pokal und alle acht Figurposen. Getrennter Audiotest für gehaltene Schleife, sofortiges Stoppen und verzögertes Laden. Bestehende Trainings-, Welt-, Kreide- und Pflasterprüfungen. Browserabnahme in Desktop-/Handy-Querformat mit echtem Mausziehen/Touch, beiden Hinweisen, Sammelflug, Glanzübergang, Audio-Dekodierung und Originalweg-Pixelvergleich. Echte Handyabnahme von Körperwirkung, Suchschwierigkeit und Soundlautstärke bleibt offen.

## Vorheriger Stand

## Test 0.88 – Einheitliche Minispielansichten und plausible Requisiten

Kabelspiel mit Bildschirm füllendem Originalhintergrund, transparentem Rahmen darüber und ohne sichtbare Überschrift. Gemeinsame Bedienleiste mit Verlassen und Hinweis. Beide Spiele führen eine konkrete Aktion mit der Ghost-Hand vor, ohne Fortschritt zu verändern. Ersthilfe, Verlassen-Bestätigung, Gebühr und Wiederaufnahme bleiben erhalten. Gestaltungsregeln für weitere Arbeiten in MINIGAME-DESIGN.md.

Neue Kabelrunden wählen aus zwölf Anordnungen ohne direkt gegenüberliegendes Paar. Mindestens eine Verbindung über vier Reihen, zwei über mindestens drei Reihen; Gesamtversatz mindestens zehn. Gespeicherte angebrochene Runden behalten ihre Zuordnung. electric.ogg eingebaut, kurze Ausschnitte mit weichem Ausklang statt mehrfach überlagerter ganzer Datei.

Tribüne ohne sichtbare Kopfzeile oder überflüssige Texte. Drei Sammelanzeigen mit Symbol und Anzahl, 15 Funde und 40 plausible zusätzliche Requisiten. Papier kleiner als Bälle, Trikots größer. Keine Materialwagen oder Ballsäcke auf den Sitzen; vier Fußbälle auf Laufwegen. Gleichartige Requisiten mit größerem Abstand. Glanzabschluss nutzt die drei vorhandenen Pixelsternbilder. Für neue Mülleimer genügt eine neutrale 48×64-Textur; bis dahin bleiben die bisherigen Säcke. Einzelheiten in MINISPIEL-TEXTUREN.md.

Oben am Stromkastenweg drei vertikale weiche Kacheln top/mid/bottom, auf der tatsächlich freien Gras-Seite gespiegelt. Reihenfolge Gras → weicher Weg → transparente Schneeauflagen. Hofweg und horizontaler Spielfeldeingang bleiben erhalten. Gezielter SHA-256-Abgleich von sieben Quelldateien: drei aktualisierte Wegbilder und electric.ogg übernommen, drei vorhandene Sternbilder unverändert. Desktop-Originale nicht geändert.

Validiert: 120 Kabelzuordnungen und 25 dauerhaft verteilte Tribünenlayouts; bestehende Modell-, Welt-, Audio- und Pflasterprüfungen. Echter isolierter Browser in 1920×1080 und 844×390 mit Mausziehen, Touch-Tipp, beiden Ghost-Händen ohne Zustandsänderung, Überlastungsreset, exaktem Sieben-Pixel-Zuschnitt, gemeinsamem Aufleuchten, Wiederaufnahme ohne Zusatzgebühr, Sammelflug und Glanzabschluss mit 30 nativen Sternbildern. Sechs Eingangskacheln, drei vertikale Wegkacheln und drei Hofkacheln pixelgenau gegen Originalkomposition geprüft. 140 Pflaster-Ränder und -Ecken korrekt. 315 Bilder ohne Laufzeitfehler. Neuer OGG-Sound im Browser erfolgreich dekodiert. Reales Handy-Spielgefühl und vollständige Spielzeit bleiben zur Abnahme.

## Vorheriger Stand

## Test 0.87 - Original-Kabelteile und Tribüne als Szene

Gezielter Quellenabgleich: 27 PNGs unter minigames/electricity und minigames/grandstand per SHA-256 geprüft; 25 neue Originale übernommen, die beiden Tribünenbilder unverändert. Keine Quelldateien verändert. Gelieferte Skizze ließ sich in dieser Sitzung nicht öffnen; Anschlüsse anhand der sichtbaren Schienen des gelieferten 320×180-Rahmens ausgerichtet.

Kabelspiel nutzt background.png + frame.png (je 320×180), fünf native Symbol-/Farbpaare (Blau/Quadrat, Grün/Kreis, Magenta/Kreuz, Rot/Raute, Gelb/Dreieck), Start-/Endteile je 64×32 und die 2×8-Kabelstreifen. Native Zeichenfläche proportional eingepasst. Gerade Verbindungen aus wiederholter Original-Kabeltextur statt Bézierkurven. Start rechts sieben Quellpixel kürzen, sobald ausgewählt; korrekt verbundenes Ende links sieben Quellpixel kürzen. Geometrie bleibt beim Zuschnitt unverändert. Start, Leitung und Ende leuchten bei Erfolg etwa 420 ms heller; nach dem fünften Paar erscheint die Erfolgsmeldung mit kurzer Verzögerung. Falsche Zuordnung löst weiterhin alle Leitungen, setzt Fortschritt sofort zurück und zeigt kleine blaue Pixel-Funken. Keine zusätzliche Blitz- oder Partikeldatei nötig. Berühren/Antippen und Ziehen bleiben möglich. Alte 4er-Runden werden auf die fünf neuen Farben übertragen; bereits erledigte Heizung bleibt erledigt, gezahlte Gebühr erhalten.

Gras am Weg neben dem Container behoben: weiche Pfad-Unterlage war auch auf den dreikachelbreiten Hofweg angewendet worden. Diese Komposition jetzt ausschließlich am vorgesehenen Spielfeldeingang; Hof-/Trainingswege behalten ihre ursprüngliche Wegtextur mit Schnee darüber.

Tribünenreinigung mit den sechs gelieferten Suchobjekt-Varianten paper_1/2, cobweb_1/2, dirt_1/2. Schal und Handschuhe ergänzen die 56 Requisiten. Je fünf Papierstücke, Spinnweben und Schmutzstellen, eigene Beispielbilder an den drei Säcken. Native Proportionen statt verzerrter Suchbilder. Große Treffflächen bleiben. Dunkles Panel und Umrahmung entfernt: Tribüne steht größer auf durchgehender Schneefläche mit Bodenschatten, frei liegenden Säcken und wenigen schwebenden Bedienelementen. Bestehende frontale worn-/restored-Originale, Sammelflug und Glanzübergang bleiben erhalten. Transparente Stellen der sauberen Grafik zeigen Schnee statt alter Requisiten.

Validiert: 100 gespeicherte Kabel-/Suchlayouts, fünf richtige Paare, Überlastungsreset, Migration alter Vierer-Runden, genau 3×5 Funde und Welt-/Währungsablauf. Browser 1920×1080 und 844×390 mit Mausziehen, Touch-Tipp, Wiederaufnahme ohne Zusatzgebühr, Sammelflug, Glanzübergang und Wiederherstellung des Originalstands. 312 Bilder ohne Laufzeitfehler. Sieben Quellpixel am Start exakt gegen Hintergrund/Frame geprüft; Endzuschnitt und gemeinsames Aufleuchten aller drei Teile geprüft; blaue Funken im Bild nachgewiesen. Sechs Spielfeldeingangskacheln und drei Hofwegkacheln gegen Originalkomposition verglichen. Reale Handyabnahme von Anordnung und Lesbarkeit bleibt offen.

## Vorheriger Stand

## Test 0.86 - Spielfeld-Schnellstart und besser erkennbare Minispiele

Menübutton „Spielfeld-Test: nach dem Pfand“ setzt einen separaten Teststand vor den Container: Sammeln, Training, Fenster, Schnee, Ausbau, Material und Pfand erledigt; Heizung, Tribüne, Kreiden, Kiosk und Finale offen. 120 Starttaler, damit die Spielfeldaufgaben ohne zusätzliches Training abgenommen werden können. Eigener Spielstand wird vor dem Wechsel im bestehenden Backup gesichert; wiederholte Teststarts überschreiben ihn nicht. „Eigenen Spielstand wiederherstellen“ kehrt zum Original zurück. Dabei einen älteren Fehler behoben: pagehide/blur-Autosave konnte den gerade wiederhergestellten Stand beim Neuladen erneut mit dem Teststand überschreiben. save() setzt während der Wiederherstellung vollständig aus.

Kabelspiel: falsche gültige Zuordnung löst alle bisherigen Verbindungen, zeigt kurze Überlastung und speichert den leeren Zustand sofort. Kein weiterer Preis. Ungültige Eingaben und bereits belegte linke Anschlüsse lösen keinen unbeabsichtigten Reset aus; fertige Runden bleiben fertig.

Tribüne wieder mit genau 3×5 Funden. Deutlich größere Objektbilder (mobil 32×36 statt 19×21) und mindestens 44×44 Treffflächen. 56 zusätzliche, größere Requisiten statt 18, darunter vorhandene Trikots, Taschen, Tücher, Kisten, Bälle und Hütchen. Beispielobjekte neben den Säcken. Glanzübergang, Sammelflug und Fortschrittssicherung bleiben erhalten. Alte 45er-Fortschritte anteilig je Kategorie übernommen; erledigte Runden bleiben erledigt, gezahlte Gebühren erhalten. Konkrete nächste vier Grafiken und optionale Details in MINISPIEL-TEXTUREN.md.

Kreidewagen ohne die zusätzliche 180°-Drehung. Nord-/Südansicht wieder genau auf der Mittelachse der Figur, Nordansicht nach vorne versetzt, damit sie sichtbar bleibt. Auftrag weiter am tatsächlichen Bild-Radpunkt, Ring nur beim abgestellten Wagen. Stromkasten gegenüber 0.85 noch einmal 40 Prozent größer (87,36 Weltpixel breit), passende Bodenkollision.

Schneeinseln auf der Auftauphase von 18 auf 36 Stellen verdichtet. Beide großen Inseln weiterhin nur einmal. Die beiden Stadion-Umgebungsgruppen versetzt: rechts keine Bäume oder Schneehaufen über dem größeren Stromkasten; links keine Bäume/Haufen mehr über dem Hauptplatz oder den Kreidelinien. Flache Schneeinseln verschwinden weiterhin vor Beginn des Kreidens. Keine neuen Originalgrafiken für diesen Stand übernommen; vorhandene Texturen häufiger und anders verteilt.

Validiert: 100 Kabel-/Suchlayouts einschließlich Überlastungsreset, genau 3×5 Funde und Migration alter 45er-Runden. Echter Browser 1920×1080 und 844×390 mit Mausfehler nach korrekter Leitung, gespeichertem Reset ohne neue Gebühr, Touch-Tipp, mindestens 44×44 Treffflächen, 56 Requisiten, Sammelflug und Glanzübergang. Menü-Teststart und Wiederherstellung einschließlich echtem Neuladen geprüft; ursprünglicher Fortschritt erhalten. 287 Bilder ohne Laufzeitfehler, sechs weiche Wegkacheln weiter pixelgenau. Inselabdeckung mit Alpha > 50 Prozent auf rund 37 Prozent der Platzfläche gemessen. Keine Bäume oder hohen Schneehaufen über Kasten oder Platz, native mittige Wagenansichten und gespeicherter Abstellort geprüft. Welt-/Währungsablauf und bestehende Kreidetests bestanden. Reale Handyabnahme und kompletter 15–20-Minuten-Durchlauf bleiben offen.

## Vorheriger Stand

## Test 0.85 - Kreidewagen, Tribünenreinigung und Original-Schneeinseln

Kreidewagen: Aufgabenring und Richtungspfeil nur am geparkten Wagen. Während des Schiebens kein mitwandernder Ring, Licht oder Richtungspfeil. Abstellen speichert den aktuellen Standort, dort bleiben Wagen, Aufnahmeaktion und Marker auch nach Neuladen. Gemeinsames lineCartLayout für Zeichnung und vorderes Rad; Kreideprüfung verwendet die Radbewegung statt Spielerfüße. Richtungswechsel allein zeichnen keine Sprünge. Griff näher an der Figur, senkrechte Ansichten leicht seitlich versetzt, damit der Wagen bei Nordbewegung sichtbar bleibt. Vorhandener Kreidefortschritt bleibt erhalten.

Tribünen-Minispiel mit neuen Originalen stand_worn_front.png und stand_front.png (je 561×410), proportional ohne Verzerrung. 45 zufällig, aber dauerhaft angeordnete Stellen: je 15 Müll, Spinnweben und Schmutz, zusätzlich 18 Umgebungsobjekte. Drei Säcke aus vorhandener Müllsack-Textur links. Nur antippen/klicken; Fundstücke fliegen automatisch zum richtigen Sack. Weben und Schmutz als kleine SVG-Details im Code; noch keine eigenen Pixeltexturen. Nach letztem Fund schräger Glanzstreifen, dahinter die saubere Grafik, kurze Sternpartikel und Erfolgsanzeige. Deckender Hintergrund der sauberen Bildebene verhindert, dass alte Requisiten durch transparente Geländerlücken stehen bleiben. Abschluss bleibt auch beim sofortigen Schließen gespeichert. Bezahlt wird weiterhin nur einmal. Alte abgeschlossene 15er-Aufgaben bleiben fertig; angebrochene Versuche behalten Zahl der Funde und Gebühr, erhalten die neue Anordnung.

Neun gelieferte snow_isle-PNGs ersetzen die gleichmäßige transparente Schneeschicht auf dem teilweise aufgetauten Hauptplatz: 18 feste, am 32er-Raster ausgerichtete Positionen in Originalgröße. Die beiden größten 128×160-Inseln kommen jeweils nur einmal vor. Inseln sind rein optisch und verschwinden vollständig nach Tribünenabschluss. Für diesen Stand reichen die neun Varianten.

Eingangspfad von zwei auf genau drei Kacheln verbreitert: links, Mitte, rechts. Reihenfolge Gras → path_soft → transparente Schneeauflagen. Wichtig: normale borderedTile-Komposition enthält einen deckenden Weggrund; bei weichen Übergängen werden deshalb nur die Schneeauflagen darüber gezeichnet. Native Kacheln unverändert, keine Alpha-Verschiebung. Stromkasten 20 Prozent größer und rechts neben das nordöstliche Flutlicht versetzt, mit Zugang und Pflasterpodest. Pflasterstreifen vor der Tribüne zur Platzseite ergänzt und an bestehenden Vorplatz angeschlossen.

Gezielter Quellenabgleich: 16 relevante Bilder geprüft (zwei Minispieltribünen, neun Schneeinseln, drei weiche Wegkacheln und zwei Welttribünen); elf neue Originale übernommen, fünf unverändert. Desktop-Quellen unverändert. Welttribüne bleibt an ihrer Position und behält ihre bestehende Kollision. Begehbarer Mittelaufgang bewusst noch offen: vorhandene Grafik hat seitliche Treppen, keinen sichtbaren Mittelgang. Dafür zuerst eine entsprechende Weltgrafik bzw. sichtbares Treppenstück erstellen; keine unsichtbare Laufspur durch Sitzreihen.

Validiert: 100 Kabel-/Suchlayouts, 3×15 Treffer, Wiederaufnahme und Migration alter Versuche ohne Zusatzkosten; Radauftrag statt Fußposition, keine Dreh-Teleporte, abgelegter Standort bleibt gespeichert; neuer Kasten erreichbar. Browser 1920×1080 und 844×390 mit echtem Touch-Tipp, Sammelflug im Dialog, Glanzübergang, sauberem Abschlussbild und allen vier Wagenrichtungen; 287 geladene Bilder ohne Laufzeitfehler. Sechs weiche Eingangskacheln vor/nach Heizung pixelgenau als Gras + Originalpfad + Originalschnee geprüft. Pflasterkomposition an 141 Rändern/Ecken unverändert korrekt. Welt-/Währungsablauf und alte Speicherstände geprüft. Reales iPhone-Spielgefühl und Dauer der nun längeren Reinigung stehen zur Abnahme.

## Vorheriger Stand

## Test 0.84 - Freiwillige Dekoration und Spielfeld-Aufgaben

Nach dem Pfand führt der Hauptpfeil zum Ausgang und zur nächsten Pflichtaufgabe. Dekoration bleibt über einen dezenten Kreis auffindbar. Neue Originale eingebaut: courtyard_bench.png (192×48), power_box.png (168×104), path_soft_left/middle/right.png (je 32×32). Die Bank steht von Anfang an vor dem Container, der Bierpongtisch weiterhin erst nach der Dekoration. Pflasterkomposition unverändert. Weicher Übergang am unteren Wegende zum Rasen; Originalbilder ohne Alpha-Verschiebung. Doppelten Materialwagen am Ausbaupunkt durch vorläufig gezeichnetes Telefon auf einer Ablage ersetzt; eigene Telefongrafik folgt.

Neuer Hauptablauf: Rasenheizung bezahlen (35) und vier Kabel verbinden → Platz teilweise aufgetaut → Tribüne bezahlen (25) und je fünf Schalen, Flaschen und Müllbeutel finden → Platz vollständig aufgetaut und Tribüne restauriert → Kreiden → Kiosk herrichten und Schicht → Elfmeterfinale. Bestehende Positionen bleiben erhalten. Kabel unterscheiden sich in Farbe, Form und Namen; Ziehen, Antippen und Tastatur möglich. Gemeinsame überspringbare Anleitungen. Einmal bezahlte Minispiele behalten Zuordnung, Fundstellen und Fortschritt auch nach Schließen/Neuladen. Alte abgeschlossene Aufgaben bleiben erledigt, Guthaben bleibt erhalten.

Erste spielbare Suchszene mit vorhandenen Grafiken. Die als cup_empty bezeichnete Originaldatei zeigt tatsächlich eine Flasche; deshalb werden für die dritte Sorte die vorhandenen leeren Essensschalen genutzt. Szene und Schwierigkeit sind noch zur Abnahme, ein eigenes Suchbild wäre eine deutliche optische Verbesserung. Teilweises Auftauen vorerst als Mischung der vorhandenen Schnee-/Rasentexturen; keine zusätzliche Tau-Grafik behauptet. Keine Echtzeit-Tauanimation: Zwischenzustand nach Heizung, vollständiges Auftauen nach Tribüne. Kreidegeometrie unverändert und erst auf vollständig freiem Platz aktiv.

Validiert: 100 zufällige Kabel-/Suchlayouts; falsche und doppelte Verbindungen abgelehnt; exakt 3×5 Funde; gleiche Fundstellen nach Laden; bezahlte Versuche ohne erneute Abbuchung; alter und neuer Spielfortschritt; Hauptpfeil. Echter Browser mit Mausziehen, falschem Kabel, Abbruch/Fortsetzen und Abschluss beider Spiele, 1920×1080 und 844×390, 276 Bilder ohne Laufzeitfehler. Hofwege und Bank-Kollision, 121 Pflasterränder, Training und Pfand geprüft. Reale Handybedienung und kompletter 15–20-Minuten-Durchlauf bleiben zur Nutzerabnahme.

Nächste Texturen und Abnahme: SPIELFELD-PLAN.md. Erst Hauptablauf und Schwierigkeit abnehmen; Charakterwahl, NPCs, spielbares Bierpong und Schützenreihenfolge bleiben Schluss-Extras.

## Vorheriger Stand

## Test 0.83 – Hofobjekte, Innenraum und Originaldateien

Vollständiger angeforderter Abgleich: 337 Bilder und 44 OGG-Dateien geprüft; 19 neue/geänderte Dateien übernommen, darunter Bierpongtisch, korrigierter Pierre-Sprung, Erfolgshaken, drei überarbeitete Klänge und bottle_speedup.ogg. Sechs Markus-Posen und sechs PC-Grafiken sind synchronisiert, noch ohne neue Auswahl- oder NPC-Funktion. Die vorhandenen Musik-OGGs bleiben unverändert. Die zwei vom Nutzer gelöschten Holzzaungrafiken auch aus dem Projekt entfernt; keine Lade- oder Kollisionsreferenzen bleiben bestehen.

Schaufel rechts an die Garage nach x458/y314 versetzt, weiterhin von Anfang an sichtbar und erst zur Schneeaufgabe aufnehmbar. Bierzeltbank wurde laut Nutzer noch nicht gezeichnet und folgt im nächsten Update. Der echte Bierpongtisch steht nach dem Aufhängen der Dekoration auf der Steinfläche, mit Schatten, kleinen Kollisionen und sicherer Freisetzung der Figur bei Zustandswechseln. Noch kein spielbares Bierpong-Minispiel.

Wegschilder ausschließlich für Training, Spielfeld und Container. Bereichsname und entsprechende Hinweise von Spieltag zu Spielfeld geändert; Spieltitel und Spieltag als Ereignis bleiben erhalten. Ausbaupunkt als vorhandener Materialwagen rechts am Container, Materialablage mit vorhandenen Geräte-Silhouetten/Zielring und Rasenheizung mit kleinem Schaltkasten. Busch am ehemaligen Ausbauschild in den freien Randbereich versetzt. Containerkollision oben vom transparenten Bereich auf den gemeinsamen sichtbaren Dachbeginn der vier Fassadenzustände begrenzt; Dach und Gebäude weiterhin blockiert.

Innen: rechteckige Bodenhinweise vollständig durch vorhandene Ringe und aktuelle Aufgabenmarker mit Partikeln ersetzt. Innenführung zum Sortieren, Pfand oder Ausgang. Rückwand bei gleicher Höhe mit Wandkörper ohne Sockelleiste und genau einem unteren Sockel zusammengesetzt. Transparenter Durchgang bis y217 nach oben erweitert, sodass die Figur an der oberen begehbaren Kante vollständig darunter liegt. Physische Öffnung bleibt unverändert. Verdeckten FUNDSTÜCK-Bodentext entfernt.

Pfand-Boost nutzt bottle_speedup.ogg leise und kurz, einmal pro angenommenem Pointer-/Tastaturdruck. Kein zweiter Ton durch den nachfolgenden Maus-Click; kein Boost/Ton bei vollem Raster, Ende oder Tutorial. Automatische Flaschen erzeugen keinen Boost-Klick. Neuer Klang am bestehenden Geräuschregler.

Validiert: Browser 1920×1080 und 844×390 mit Durchgang, Tisch, Hofzuständen und Schaltkasten; 270 Bilder ohne Laufzeitfehler. Rückwand-Pixelprüfung findet die dunkle Sockelleiste nur in den letzten vier Zeilen. Alle vier betroffenen OGGs erfolgreich dekodiert; Boost mit Pointer, Keyboard und vollem Raster geprüft. Wege zu Türen, Schaufel, Material und Bereichswechseln vor/nach Dekoration erreichbar (6793/6789 Rasterpunkte); alte Fundorte sicher versetzt, Fortschritt/Geld erhalten. Regressionen für Pfand, Sortieren, Schneeschaufeln, Weltfortschritt, Audio-Regler, Trainingsserien und 121 unveränderte Pflaster-Randkacheln bestanden. Reale iPhone-Hörprobe bleibt offen.

Nächste Schritte: Nutzer prüft Hof und Innenraum und liefert später die Bank. Außenfläche nicht weiter wahllos füllen; Laufraum für spätere NPCs erhalten. Zuerst vollständigen Hauptspielablauf fertigstellen und abnehmen. Danach optional Bierpong-Minispiel, Charakterwahl vor Spielstart, nicht gewählte Vereinsfiguren nach Fortschritt als NPCs und Schützenreihenfolge vor dem Finale. Details in COURTYARD-TEXTURES.md.

## Vorheriger Stand

## Test 0.82 – Originale 32er-Kacheln und erster Containerhof-Pass

Die zusätzliche Schneeverschiebung aus 0.81 war falsch für die gelieferten Kacheln und ist vollständig entfernt. Kein Alpha-Scan, keine Verschiebung und kein Zuschneiden der Schneeauflagen. Pflaster ebenfalls vom alten 24er-Raster auf die ausdrücklich gewünschten 32×32 gebracht. Reihenfolge unverändert Pflaster, Pflasterrand, Schnee. 121 Randkacheln über alle drei Außenbereiche pixelgenau mit unverändert übereinandergelegten Originalbildern verglichen: 81 gerade Ränder, 40 Ecken.

Containerhof mit zehn zusätzlichen Pflanzen in fünf Randgruppen, sieben zusätzlichen Schneehaufen und einer abgegrenzten gepflasterten Sitzecke ergänzt. Vorhandene Zaungrafiken mit überlappenden Endpfosten verbunden, kleine Bodenkollisionen und Schatten. Hauptwege, Türvorplätze und Transportplätze frei. Frühere generierte beige Bank entfernt. Garnitur noch nicht vorhanden; konkrete PNG-Vorschläge in COURTYARD-TEXTURES.md. Keine nicht gelieferten Bilder geladen.

Schaufel dauerhaft von Anfang an sichtbar bei x128/y314 vorne links an der Garage. Aufnehmen erst nach Training und Fensterreinigung, solange Eingänge noch freizuräumen sind. Getragene Schaufel nicht zusätzlich am Abstellplatz zeichnen; Abstellen bleibt möglich, danach kein erneutes Aufheben für die erledigte Aufgabe. Aufgabentexte und Uwe-Hinweis auf Garage angepasst.

Freigeräumte Außentüren mit dezentem Zielring und Marker; aktuelle Hofaufgabe mit vorhandenem Ring, Partikeln und Marker hervorgehoben. Doppelte Marker am aktiven Eingang vermieden. Außen keine alten rechteckigen Interaktions- oder Wegmarkierungen mehr. Innenraum bleibt für die anschließende Runde: Rechteckmarkierungen, höherer transparenter Durchgang, Rückwand ohne wiederholte Sockelleiste und FUNDSTÜCK-Bodentext sind in der Texturliste notiert.

Validiert: Browser 1920×1080 und 844×390 sowie Hofübersicht, 271 Bilder ohne Laufzeitfehler. Alle Türen, Schaufel, Materialplätze, Bereichswechsel und Sitzecke über zusammenhängende Laufwege erreichbar (6598/6639 freie Rasterpunkte vor/nach Türfreigabe). Alter Fundort unter neuem Zaun wird sicher versetzt, bereits gesammelte Gegenstände und Geld bleiben erhalten. Regressionen für Weltfortschritt, Trainingsserien, Trainingseffekte, Bodenvarianten, Schatten und Zielmarker bestanden.

## Vorheriger Stand

## Test 0.81 – Projektstände und Originaldateien zusammengeführt

Desktop-Quelle ist lesbar. Vollständiger Bildvergleich: 332 Bilder geprüft; alle 26 gegenüber GitHub abweichenden Schneeränder/-ecken liegen lokal bereits in der aktuellen Desktop-Fassung vor und werden jetzt veröffentlicht. Zwei transparente grass-worn_01/02 ergänzen ausschließlich die Weltkarte. Trainingslauf bleibt auf Nutzerwunsch sauber. Die sechs noch nicht eingebauten PC-Bilder bleiben zurückgestellt; gui/status_success.png ist als einzige bestehende Desktop-Bilddatei gegenüber dem Arbeitsprojekt verändert und bleibt außerhalb dieser Korrektur unverändert.

Originale woosh.ogg und ball_net.ogg aus dem Desktop-Ordner übernommen. Spurwechsel und Netztreffer verwenden diese Dateien statt synthetischer Ersatzgeräusche. Neuere Uwe-Dialoge mit Silbenstimme sowie Pfosten-/Lattenklassifikation aus dem veröffentlichten 0.80-Stand erhalten. Trainingsschritte, Ballkontakte, Schneepartikel und ansteigendes Tempo mit begrenzter Hilfe nach wiederholten Kollisionen erhalten.

Pflasterrand mit Alpha-Profil-Korrektur aus dem lokalen 0.80-Stand zusammengeführt: Pflaster, Rand und weicher Schnee bleiben gemeinsam sichtbar. Holzknarzen einmal je Nagel bei 20 Prozent Zugfortschritt; 0,14 Sekunden Stille am Dateianfang übersprungen. Vorbereiteter Lampenschein aus dem neueren GitHub-Stand erhalten.

Validiert: Browser 1920×1080 und 844×390 mit Hof, Training und eingeschaltetem Flutlicht; 269 Bilder geladen, keine Laufzeitfehler. Beide Originaltöne im Browser dekodiert (Woosh 0,517 s, Netz 0,859 s). Pixeltest für Pflasterrand auf zwei geraden Kanten und einer Ecke bestanden. Gezielte Prüfungen für vollständigen Parcours, begrenzte Temposenkung, Trainingsserien/Belohnungen, Tor/Pfosten/Latte, frühes einmaliges Knarzen, Reparatur, Audio-Regler, Weltfortschritt und sichere Materialpositionen bestanden. Reale iPhone-/Safari-Hörprobe bleibt offen.

Nächster Schritt: Containerhof als Außenbereich mit begrenzter Abnahmeliste (Bodenanschlüsse, Kollisionen, Größen/Tiefen, Dekoration und Aufgabenführung) abschließen. Bereits abgenommene Container-Innenräume bleiben abgeschlossen. Danach Spieltagsbereich und Minispiele fertigstellen; PC-Easter-Eggs zum Schluss. Zieltermin: Freitag, 18. Dezember 2026, abends; Umfang und kompletter Spieldurchlauf müssen dafür noch geprüft werden. Optional path_soft_top.png, keine weiteren Soft-Grafiken als Pflicht.

## Vorheriger Stand

## Test 0.80 – Trainingsrasen und Torgeräusche (Nachbesserung)

Worn-Overlay aus der Trainingsperspektive entfernt, normale Weltkarten-Overlays unverändert. Treffer am Pfosten oder an der Latte werden in der Zielgeometrie vor Tor/Fehlschuss erkannt (8 Einheiten Training, 10 Finale). Sie zählen nicht als Tor und lösen beim Flugabschluss ball_post aus. Tore lösen ball_net aus, auch bei Gegentoren im Finale. ball_net.ogg ist derzeit nicht im Repository vorhanden; bis zur Lieferung der Originalaufnahme wird ein kurzer synthetischer Netzton als Fallback verwendet. Die vorhandene ball_post.ogg bleibt unverändert. Spielmenü wieder Version 0.80; neuer Cache-Suffix.

Die lokal überarbeiteten Schnee-Texturen und der Original-Woosh sind weiterhin nicht verfügbar, daher keine neuen Bild- oder Audiodateien in diesem Commit. JavaScript-Syntax und Trefferklassifikation geprüft; Browser-/Hörtest offen.

## Test 0.80 RC1 – Fortsetzung nach Chat-Unterbrechung (Entwicklungszweig)

Neu: Uwe-Dialoge persönlicher und in kurze Seiten unterteilt; synthetische, spielerische Silbenstimme am vorhandenen Geräuschregler. Läufer: Fortschritt erhöht Geschwindigkeit, wiederholte Kollisionen erleichtern den jeweiligen Abschnitt. Rasen-/Ballkontakte, Spurwechselton (vorläufig synthetisch), Schneepartikel und rund 10 Prozent abgenutzte Rasenkacheln. Holzknarzen bereits bei 55 Prozent Nagelzug. Pflasterrand im 32-Pixel-Cache mit lokalen statt Weltkoordinaten gezeichnet. Vorbereiteter subtiler Schein an eingeschalteten Stadionlampen.

Offen: Nutzerdatei woosh.ogg und überarbeitete Schnee-/gegebenenfalls Path-soft-Grafiken sind im Ausgangsstand auf GitHub nicht verfügbar; keine neuen Nutzerassets übernommen. Der Spurwechselton ist daher vorläufig. Browser-/iPhone-Abnahme, Ausrichtung der Lampenscheine und visuelle Randkorrekturen noch nicht bestätigt. Kein Release auf main/GitHub Pages. Keine Erweiterung des Spieltagsfelds oder PC-Inhalts.

## Test 0.79 – Zwei Audioregler, Ortsatmosphäre und ruhiger Fensterübergang

Schritte bei Standardregler 50 Prozent exakt 20 dB leiser als 0.78: alter Schrittpegel 0,35, neuer effektiver Pegel 0,07×0,5=0,035. Zentrale getrennte Busse für Geräusche und Musik. Menü direkt oben mit je An/Aus, Regler 0–100 und Prozentwert. Alte Schritt-/Ambient-Schalter werden in die neuen Einstellungen überführt; Speicherung bleibt unabhängig vom Spielstand. CD-Player in den Musik-Master eingebunden.

Mobile-Freigabe erweitert: pointerup, touchend und click neben pointerdown/keydown, stummer Ein-Frame-Start bei erster Freigabe und Wiederaufnahme auch aus interrupted. Gemeinsamer AudioContext für Effekte und über MediaElementSource geroutete Musik; unterstützte AudioSession auf playback. Einmaliges Vorladen kleiner Effekte, kein Quellenaufbau pro Spielbild. AudioContext und AudioSession auf realem iPhone weiterhin abnehmen; Chrome-Mobilformat allein beweist keine Safari-Gerätekompatibilität.

Musik nach Ort statt nach canPlay(): draußen auch bei Uwe, Training, Pokalschießen, Fenster und Schneeschaufeln; Container innen mit eigener Atmosphäre; Kiosk mit eigener 254-Sekunden-Spur. Jede Ortsdatei besitzt genau ein wiederverwendetes Mediaelement, keine lange vollständige Web-Audio-Dekodierung. Beim Wechsel pausieren, bei Rückkehr an derselben Stelle fortsetzen. Verborgener Tab pausiert alle Spuren. Musik im Menü bleibt zur direkten Reglervorschau hörbar.

24 neue Audiodateien gezielt übernommen, keine erneute Bild-Vollprüfung: zwei Ortsatmosphären und 22 Effektdateien. Schüsse (zwei Varianten), Pfosten, Kollision, Material aufnehmen/absetzen/Dreiergruppe, Pfand nehmen/kombinieren/einlagern, Türen, Albumblättern, Münzgewinn, Erfolg/Fehlversuch, Kauf buy.ogg, Schaben/Schneeschub, Tuch und Holz. sucess.ogg bewusst über Erfolgsschlüssel zugeordnet. Kauf nur nach erfolgreichem Kauf, nicht bei Casinoeinsatz oder Verlust. Kein fehlender Netzsound erfunden.

Nagelzug-Aufnahme 9,874 Sekunden: kurze überblendete Abschnitte folgen dem Arbeitsfortschritt, Abschluss aus dem letzten Teil der Aufnahme. Nicht bei jedem Maus-/Touchereignis komplett neu starten. Höchstens zwei Zugabschnitte, Schritte höchstens drei, alle Effekte zusammen höchstens zwölf Stimmen; Abspielpausen/Sperren berücksichtigt. Schneeschub und Tuch ebenfalls kurz und begrenzt statt mehrfacher langer Überlagerungen.

Fenster-Tutorial: beide Brett-PNGs im unverzerrten 59:39-Koordinatenraum des Fensters, keine auf 190×43 zusammengedrückten Bilder. Fenster und Putzdemo gleiche Position. Live-Reparatur mit durchgehend identischem Zweispaltenraster: rechte Kontrollspalte beim Putzen unsichtbar, behält ihren Platz. Fenstergröße und Lage bleiben identisch, kein erneuter Zoom beim Phasenwechsel. Oberer linker Zusatztext und sichtbarer Fenstertitel entfernt, untere Status-/Tippebene bleibt.

Pflasterrand repariert: die zuvor darübergelegte Kantenkachel zeichnete den Grund erneut und überdeckte den Bordstein. Der zwischengespeicherte Pflaster-Bodenrand wird nun vor der Schnee-Alphaauflage mit in dieselbe Kachel gezeichnet. Fugenmaß, Schneetransparenz und Cacheverhalten bleiben erhalten.

Validiert: Browser 844×390 mit echten emulierten Touch-Start/End-Ereignissen und 1920×1080; kein Laufzeitfehler. AudioContext nach Touch running, 25 kleine Klangpuffer geladen; alle 22 neuen Effektdateien erfolgreich dekodiert. Außen-/Container-/Kioskwechsel nur eine aktive Spur; Rückkehr setzt Außenzeit von ca. 2,00 auf 2,21 Sekunden fort, andere Spuren behalten Position. Live-Nagelabschluss: Fenster vor/nach Putzen exakt x145,17/y66/w393,33/h259,98. Menüregler und unverzerrte Vorschau visuell geprüft. Regressionen für 20-dB-Absenkung, Audiofreigabe nach Unterbrechung, Master/Mute/Speicherung, Musikort, kurze Nagelabschnitte, Reparatur, Sortieren, Pfand, Geldfeedback und Training bestanden.

Nächste Abnahme: Nutzer prüft Schritte und Regler auf dem iPhone sowie die Klangabstimmung. Container/Training inhaltlich abgeschlossen, PC weiterhin zurückgestellt.

## Vorheriger Stand

## Test 0.78 – Natürliche Bodenvarianten, Schritte und eindeutige Ziele

331 Quellbilder auf Nutzerwunsch verglichen. 43 neue/geänderte Weltbilder und 17 neue Audiodateien übernommen (60 Dateien): alle gelieferten Bodenvarianten, 20 weiche gerade Schneeränder, acht neue Schneeecken, zwei Lagerbodenvarianten sowie drei veränderte Containerfassaden. Sechs bereits bekannte PC-Bilder bleiben zurückgestellt.

Alle Außenbereiche verwenden die flachen Schnee-Alphaüberlagerungen direkt auf dem Grund, einschließlich Pflaster. Alte Kontur-Auslesung entfernt. Seitliche Dateinamen beschreiben die gegenüberliegende Bodenseite; left/right beim Laden passend vertauscht. Boden wird weiterhin einmal je Bereich/Heizungszustand vorbereitet, nicht pro Bild aufgebaut. Varianten per Koordinaten-Hash stabil gewählt, ohne Flackern bei Rückkehr oder Neuladen. Pflaster mit bestehendem 24-Weltpixel-Raster; paving_03 nur etwa 2 Prozent. Dunkles grass_03/04 in jeweils drei Kacheln breiten Streifen, helle/dunkle Paare leicht variiert. Transparente grass-worn.png liegt über der jeweils gewählten Rasenfarbe. Im aktuellen Quellordner liegt eine grass-worn.png, keine separaten grass-worn_01/02. Keine fiktiven Dateien geladen.

world-audio.js: 16 Schrittaufnahmen für Weg, Gras, Schnee, Stein, Lager und Holz. Nur tatsächlich zurückgelegte Strecke löst Schritte aus; keine Schritte beim Stillstehen, gegen Wände oder bei pausiertem Spiel. Zufällige Varianten ohne unmittelbare Wiederholung, geringe Tonhöhenvariation, maximal drei gleichzeitige Stimmen. Benötigte Gruppen einmalig laden/dekodieren. Außenatmosphäre als einzelne leise 6-Minuten-Schleife, nur beim Erkunden draußen; Pause in Innenräumen, Minispielen, Menüs und verborgenem Tab. Erst nach Eingabe freigeben. Schritte und Atmosphäre getrennt im Menü abschaltbar, unabhängig vom Spielstand gespeichert. Zusätzliche Soundwünsche und Dateivorschläge in SOUND-PLAN.md.

Holzschilder von 96 auf 44 Weltpixel Breite verkleinert (etwa ein Fünftel der bisherigen Fläche), dunklere Schrift mit sehr kleiner heller Unterlegung. Deckender Hintergrund am Kassenpanel schließt transparente Randspalten.

Doppelte Trainingsrechtecke und Stationsziffern entfernt. Nur das jeweils aktuelle Ziel erhält Ring, Licht und Raute; Raute nach der Figur zeichnen. Nach Trainingsabschluss nur ein blasser kleiner Ring ohne Licht/Raute als Wiederholmöglichkeit. Wegpfeil führt mit getragenem Material zuerst zum Bereichswechsel bzw. zur Ablage und nach dem Training zur nächsten Pflichtaufgabe. Schaufel und Eingangsinteraktionen vor abgeschlossenem Training/Fenster nicht anbieten; Schaufelgrafik erst nach Fensterreinigung zeigen.

Trainingsschatten aus einmal vorbereiteten Alpha-Silhouetten der echten Objekte statt Vierecken, einschließlich Tor-/Wagendurchbrüchen und Tafelbeinen. Sehr kleine ferne Schatten auslassen. Browservergleich Full HD im Softwaremodus etwa 12,8–14,3 ms pro vollständigem Laufbild nach Aufwärmen; keine Zusage einer bestimmten Nutzer-Bildrate. Masken-/Farbflächen bleiben begrenzt und werden wiederverwendet.

Validiert: echte Browseransichten 1920×1080 und 844×390, Aufbau/Transport, Raute vor Figur, dezenter Wiederholring, Torschuss und Menü; keine Laufzeitfehler. Alle 16 Schrittdateien im Browser erfolgreich dekodiert. Regressionen für Zuordnung/Abschalten/Speicherung von Audio, begrenzte Stimmen, Führung über Bereichswechsel, Reihenfolge der Zielmarkierung, frühe Sperren, seltenes Pflaster, stabile Rasenstreifen, Bodencaches, Spielstände, Tutorial und Trainingsbelohnungen bestanden.

Nächste Abnahme: Nutzer prüft neue Bodenränder, Schrittlautstärke/Atmosphäre, kleinere Schilder und Wegführung. Keine weiteren Bodengrafiken als Pflicht angefordert. Container und Trainingsspiel samt Anleitung abgeschlossen; PC weiter zurückgestellt.

## Vorheriger Stand

## Test 0.77 – Weltfokus ohne Live-Blur, neue Weltgrafiken und Bodenkontakt

Nutzervergleich bestätigt: ohne Weltvignette/Blur bleibt die Welt auch nach Training und drei Schüssen flüssig. Teuren Canvas-Randeffekt vollständig entfernt: keine laufenden Weltkopien, kein Blur, keine zusätzliche große Canvas-Bildzeichnung. Abdunklung jetzt als feste CSS-Verlaufsebene über der Welt, unter HUD und Dialogen. Sichtbarkeit nur bei Zustandswechseln geändert; Minispiele ausgenommen. Eigene Training-Vignette unverändert. Kein zusätzliches Vignettenbild erforderlich; ?worldFocus=off bleibt zum Vergleich verfügbar.

Isolierter Chrome-Nachtest mit echter Trainingssimulation und drei Schüssen, zwölf Messbilder nach Aufwärmen: Full HD Canvas-Zeichenzeit vorher mit/ohne CSS-Ebene etwa 8,65/9,84 ms, danach 9,47/9,82 ms; 844×390 danach 2,03/2,06 ms. Kein Anstieg nach Training, keine Laufzeitfehler. Der Test misst nicht die vollständige GPU-Komposition und ersetzt keine Abnahme am Nutzer-PC.

Materialwagen mit kleiner Bodenkollision nur dann, wenn er tatsächlich sichtbar ist. Alte Spielstände mit Figur im zuvor durchlaufbaren Wagen werden beim Laden auf einen freien Punkt daneben korrigiert. Flache vorberechnete Schatten für Wagen, Bank, Ballsack, Stangenbündel, Trainingsstangen, Hütchen, Aufsteller, Kleintor und Holzschilder. Keine laufenden Filter oder Bildauslesungen für diese Schatten.

Zwölf gelieferte Weltdateien übernommen: zwei aktualisierte Büsche, Zielring und Marker, Holzschild, gerade weiche Schneekante sowie sechs Halo-/Partikelbilder. Dezentes aufsteigendes Ringlicht aus den gelieferten Streifen; Partikel laufen in Vorder-/Hinterhälfte um die Zielzone, sodass die Figur darin stehen kann. Zwei kleine Lichtflächen einmal vorbereitet; keine unbegrenzt wachsenden Partikellisten. Reduzierte Bewegung berücksichtigt.

Gemeinsame beschriftete Holzschilder ersetzen provisorische Markierungen. snow_soft_top.png zunächst nur an geraden oberen Schneeübergängen im Trainingsareal eingesetzt; übrige Richtungen und Ecken bleiben bis zur Grafikabnahme erhalten. Größen und weiterer Bedarf in WORLD-TEXTURES.md. Sechs neue PC-Grafiken im Quellordner erkannt, für spätere PC-Arbeit zurückgestellt.

Ladefilter für gespeicherte Tutorial-Markierungen korrigiert: bereits gesehene Trainingsanleitung bleibt nach Neuladen gesehen. Akzeptierte Tutorialdarstellung unverändert.

Validiert: normale Kamera, Gesamtplan und Figur im Zielring, 844×390 und 1920×1080; Training bis Abschluss, Rückkehr zur Welt und Vergleich ohne Abdunklung. Regressionen für Wagenzustände, sichere Ladeposition, Schattenwiederverwendung, begrenzte Lichtcaches, Schneekanten, Anleitung nach Neuladen, Trainingsserien und Weltfortschritt bestanden. Wiederverwendbare isolierte Browser-Prüfumgebung in check-browser-harness.cjs.

Nächster Schritt: Nutzer prüft normale Welt nach Training am eigenen PC und gerade weiche Schneekante. Danach zwei Eckgrafiken ergänzen. Trainingsspiel samt Anleitung und Container abgeschlossen; PC zurückgestellt.

## Vorheriger Stand

## Test 0.76 – Trainingsabschluss, linke Pflasterfläche und Welt-Vergleich

Nutzer hat das Trainingsminispiel abgenommen. Anleitung im gemeinsamen Stil der Containerspiele ergänzt: drei kurze Hinweise, animierte Vorschau aus den echten Trainingsrenderern, Wiederholen/Spielen. Beim ersten Öffnen automatisch, danach über Anleitung. Live-Simulation und Eingaben pausieren; Escape schließt nur die Anleitung und lässt das Spiel bedienbar. Demo besitzt eigene Hintergrundcaches und verändert weder Torserie noch Geld noch laufenden Parcours.

Bestätigte Ausrichtung: Spielfeld nach rechts, großer gepflasterter Aufenthalts-/Materialbereich links. Feld x488/y165/300×450, Rasen x448/y128/384×544. Pflaster x192/y288/256×256 mit Bank, Wagen und beiden festen Ablagen. Drei Stationen, Tor, Aktionspunkt, dekorative Bälle, Aufgabe und sichere Fundorte gemeinsam versetzt. Am Ende des Aufbaus dauerhaft sichtbare Zielzone im oberen Feldzentrum; vorhandener Richtungspfeil führt auch aus der Entfernung dorthin. Ballsack und lose Bälle wechseln erst nach Aufbau aller drei Stationen, nicht schon nach beiden Lieferungen.

Mehr immergrüne Varianten einschließlich tree_snow_03/04 in der begehbaren Welt; kahle tree_snow_02 im Trainingsareal selten. Schneegruppen jetzt fünf bis sechs Haufen statt zwei bis drei, einmalig beim Start aufgebaut. Baum- und Schnee-Zeichenlisten werden vor dem Zeichnen auf den sichtbaren Kartenausschnitt begrenzt; Kollisionen bleiben vollständig. Umweltmittelpunkte bleiben innerhalb der Kartenfläche.

Generierte grüne Text-Schilder entfernt. Bis zur passenden Schildtextur verwenden die Stellen eine einheitliche Markierung mit der vorhandenen handgezeichneten Richtungsgrafik. Relevante Questtexte angepasst. Boden- und Schildgrafikbrief in WORLD-TEXTURES.md: drei flache Schneekanten-Grundformen, gemeinsames Schild, Zielring, optional separates schwebendes Zeichen und flache Schneeflecken. Die bisherigen erhöhten Schnee-Kanten bleiben bis zur Grafikabnahme vorhanden; Bodenoptik noch nicht final abgenommen.

Gezielter erweiterter Texturabgleich auf Nutzerwunsch: 296 Bilder geprüft, grass-worn.png verändert und übernommen; drei neue PC-Icons icon_headortails.png/icon_mines.png/icon_plinko.png gefunden und für die spätere PC-Arbeit vorgemerkt. PC bleibt unverändert.

Neue Vergleichsoption nur in der URL: ?worldFocus=off überspringt Außenabdunklung und Randunschärfe, ohne Spielstandänderung. Normaler Link aktiviert den bisherigen Effekt wieder. Training-Vignette bleibt separat bestehen. Chrome-Vergleich ohne GPU, DPR1, zwölf Bilder nach Aufwärmen: 844×390 mit Welt-Effekt etwa 7,15 ms, ohne 1,96 ms; Full HD mit Effekt etwa 33,8 ms, ohne 8,0 ms. Der zusätzliche Canvas-Randeffekt ist damit ein deutlicher Kostenpunkt im Test, tatsächlicher PC-Vergleich durch den Nutzer steht noch aus.

Validiert: normale Spielkamera und Gesamtplan, Touch-Ansicht 844×390 und Desktop 1920×1080. Tutorial mit Lauf- und Kraftdemo, Pause, erster Anzeige, manuellem Wiederaufruf und Escape. Automatische Prüfungen für linke Pflasterfläche, freien Zugang zu Ablagen/Stationen, späten Ballsackwechsel, Zielmarkierung, unveränderte Demo-Spielstände, temporär abschaltbaren Außeneffekt sowie Trainingsserien und Weltfortschritt.

Nächster Schritt: Nutzer vergleicht Welt-Flüssigkeit über den Testlink. Anschließend flache Boden-Grundformen zeichnen und die Übergänge abnehmen. Trainingsspiel samt Anleitung abgeschlossen; Container abgeschlossen; PC zurückgestellt.

## Vorheriger Stand

## Test 0.75 – Große zentrierte Pfeile, günstigere Rasenzeichnung und Trainingsareal

Pfeile auf Höhe der Bildschirmmitte und bei etwa 15 % / 85 % der Breite. Touchflächen 76–104 px, Pfeilbilder 48–64 px. Die 16-×-16-PNGs haben asymmetrische transparente Ränder: links x3–10, rechts x5–12, jeweils y2–14. Deshalb die sichtbare Grafik um +1 / −1 und −0,5 Quellpixel ausgleichen. Inaktive Pfeile bleiben beim Wiederholen ausgeblendet.

Renderingvergleich in Chrome ohne GPU-Beschleunigung, DPR 1, feste Laufposition 2600, je zwölf Messbilder nach Aufwärmen: 0.74 zeichnet 312 Bilder pro Frame; neue Fassung 137. Full HD etwa 39 auf 12,5 ms; 1280 × 720 etwa 19,6 auf 6,9 ms. Ohne Rasenzeichnung lag die alte Full-HD-Fassung bei etwa 10,7 ms, ohne Seitenkulisse noch bei 29 ms. Damit ist die perspektivische Rasenprojektion ein nachgewiesener großer Kostenpunkt im isolierten Test. Keine Zusage einer bestimmten Bildrate auf dem PC des Nutzers.

Ruhige Rasenfläche und Panorama werden jetzt einmal je Ansichtsgröße/Auflösung projiziert und wiederverwendet, statt pro bewegtem Bild etwa 175 schmale Streifen neu zu zeichnen. Die feine Rasentextur scrollt dadurch nicht mehr; Vorwärtsbewegung weiterhin durch Hindernisse, Umgebung, Ball und Laufanimation. Hintere Feldkante erscheint bei der Torannäherung weiter korrekt durch Beschnitt zwischen gespeicherter Rasen- und Schneefläche. Größe-/Auflösungswechsel bauen die Flächen neu auf. Keine Trainingszäune.

Außenareal: gepflasterter Materialplatz links am Eingang, zwei feste Ablagepositionen mit dezenten transparenten Ausrüstungsvorschauen. Lieferlogik und drei Aufbauaktionen beibehalten. Nach beiden Lieferungen leerer Ballsack, vorhandener Materialwagen und drei dekorative Bälle auf dem Feld. Bälle blockieren nicht. Überdachte Spielerbank rechts neben dem Platz mit kleiner Bodenkollision und korrekter Tiefenreihenfolge. Zwei weitere Baum-/Busch-/Schneegruppen an den bislang freien Ecken. Neue Kulisse nutzt ausschließlich vorhandene Texturen; bench_front.png als training_bench eingebunden.

Sichere Fundorte berücksichtigen Bank, Materialplatz und Wagen. Noch nicht eingesammelte gespeicherte Gegenstände werden wie bisher bei Bedarf auf auffindbare, erreichbare Stellen umgesetzt. Eingang, Materialabgabe und alle Trainingsstationen bleiben frei. Lieferungen, Stationen und Belohnungen bleiben gespeichert.

Validiert: Chrome auf 844 × 390 mit Touch-Regeln und 1920 × 1080; vergrößerte Pfeile, vollständige Trainingskarte und normale Spielkamera. Automatische Prüfungen für Lieferzustände, Bankkollision, freie Wege/Stationen, nicht blockierende Bälle, Speichern/Laden, wiederverwendete Rasenflächen, endliches Feld, variable Kraftkontrolle, Torserien und Weltfortschritt.

Nächste Abnahme: Nutzer prüft Flüssigkeit auf seinem PC sowie die neue Gestaltung des begehbaren Trainingsareals. Minispiel inhaltlich abgeschlossen; danach noch die Trainingsanleitung. Container abgeschlossen, PC zurückgestellt.

## Vorheriger Stand

## Test 0.74 – Trainingsvergleich ohne Zäune, weichere Tiefe und neue Tafel

Gezielt drei Grafikdateien übernommen: training_backdrop.png (1024 × 128, Himmel mit dezenter Baumreihe), training_scoreboard.png (112 × 138, schwarze Front und Standfüße), neue vignette.png (1920 × 1080 mit transparentem Spielfeld). Keine Vollprüfung anderer Texturen.

Trainingszäune vollständig aus Zeichenliste und Berechnung genommen, Projektionsfunktion entfernt. Die Zäune der Außenwelt bleiben bestehen. Diese Version dient dem Vergleich auf dem PC des Nutzers; Browsermessungen allein belegen die Ursache seines Ruckelns nicht. Zusätzliche äußere Reihen aus großen Bäumen und Schneehaufen schließen die oberen Seitenflächen; Sichtprüfung vor Aufnahme der Objekte. Neue Vignette als feste Ebene nur im Training, mit freier Spielmitte und darüberliegenden Bedienelementen.

Ferne Sprites werden kontinuierlich zwischen Original und einmal vorberechneter bläulicher Version überblendet. Quadratische Auslaufkurve statt gerundeter Farbstufen; nur ein Farbcache je Textur, keine Filter pro Bild. Zusätzlicher weicher Übergang zwischen Panoramafuß und verschneitem Boden. Statische Torschusskulisse inklusive Torlinie und Tor wird nach Größen-/Auflösungswechsel einmal vorberechnet; Markierungen und Ball separat bewegt.

3-Spuren-Text entfernt. Album-Pfeiltexturen in zentrierten Richtungsbuttons; sichtbar nur während des Laufens. Nach Kollision stehen die Wiederholen-Aktionen gemeinsam mittig. Fortschritt als eigener kleiner DOM-Balken darunter, Kollisionsmeldung in eigener Zeile oben. Keine Überschneidung zwischen Buttons, Fortschritt und Meldung.

Neue Tafel proportional und mit Standfüßen auf dem Schneeboden neben dem Spielfeld. TORE GESAMT, dreistellige Zahl und quadratische Serienfelder im Code. Keine gezeichneten Ziffernfächer mehr vorausgesetzt; echter gespeicherter Gesamtstand auch oberhalb von 999 erhalten. X- und Y-Auswahl verwenden einheitlich eine Strichmarkierung.

Grüner Verfolgebereich pro Trainingsschuss mit anderem Startpunkt, Richtung, Tempo und sanfter Nebenbewegung. Verlauf bleibt innerhalb x255–545, ohne Sprünge oder Neuwürfeln während des Schusses; maximale Geschwindigkeit bleibt unter dem vorherigen theoretischen Maximum. Pokalfinale behält sein bisheriges Timing. Tests prüfen 24 verschiedene Verläufe, Kontinuität, Erreichbarkeit, erfolgreiche Kraftkontrolle und unveränderte Finalbewegung.

Validiert: Edge bei 844 × 390 mit Touch-/Safe-Area-Regeln, 1280 × 720 und 1920 × 1080; keine Trainingszäune, voller Canvas, stehende Tafel, Album-Pfeile, getrennte Aktionen/Fortschritt und sichere Strecke in etwa 31,3 Sekunden. Automatische Trainings-, Serien-, Geld- und Weltprüfungen. Keine Behauptung über die tatsächliche Bildrate auf dem PC des Nutzers.

Nächste Abnahme: Nutzer vergleicht Bewegungsgefühl ohne Zäune, weichere Farbwechsel, Randdichte und Vignette. Container abgeschlossen, PC zurückgestellt; nach Trainingsabnahme dessen Anleitung.

## Vorheriger Stand

## Test 0.73 – Neue Trainingskulisse und Sportanzeigetafel

Gezielt vier Grafikdateien übernommen: aktualisierte training_backdrop.png (1024 × 128) mit der vom Nutzer gezeichneten Landschaft, neue training_scoreboard.png (96 × 73), tree_snow_03.png und tree_snow_04.png (je 96 × 128). Zusätzliche programmatisch zusammengesetzte Waldreihe entfernt. Keine Flutlichter mehr in der Trainingsszene; Außenwelt unverändert.

Größere, verschieden hohe Bäume in mehreren Reihen. Leerraum der PNGs bei der sichtbaren Baumhöhe berücksichtigt. Seitenkulisse bewegt sich mit Faktor 0,72 zur Strecke; Hindernisse, Laufzeit und Kollisionen behalten ihre bisherige Geschwindigkeit. Banner tiefer zwischen zwei kahlen tree_snow_02-Bäumen. Sichtprüfung und vorberechnete Farbstufen bleiben begrenzt; keine Objekte über die gesamte Strecke generieren.

Zauntextur teilt den Endpfosten mit dem nächsten Abschnitt. Vier schmale Projektionsabschnitte statt großer verformter Dreiecke pro Panel; überlappende innere Schnittkanten vermeiden transparente Rasterfugen. Beim letzten Anlaufen schließt sich der Rasen hinter dem Tor. Beim Torschuss endet das Feld bei y=212, die Pfosten und ihre Querlinie stehen auf y=240. Zäune enden ebenfalls an der hinteren Feldkante. Torflug, Zielkoordinaten und bestehende Serien-/Geldlogik unverändert.

Neue Tafel ohne zusätzliche GUI-Fläche: TORE GESAMT aus dem Code, drei Ziffern in den gezeichneten Fenstern, drei kleine eckige Serienlichter unten. Drei Stellen zeigen 000 bis 999; darüber 999+ und der volle Gesamtstand bleibt im Spielstand und für Screenreader erhalten. Keine neue Zeichnung erforderlich.

Validiert: Trainingsdarstellung in Edge bei 844 × 390, 1280 × 720 und 1920 × 1080; sichtbare Tafel, voller Canvas, keine mehrfachen Trainingstipps. Sicherer Parcours ca. 31,3 Sekunden. Automatische Prüfungen für Feldende, Torlinie, neue Bäume, fehlende Flutlichter, Ziffern/Überlauf, begrenzte Zeichenlisten, Kollisionen, Torserien, Speicherung, Belohnungen und gemeinsame Münzrückmeldung.

Container abgeschlossen; Vereins-PC bleibt zurückgestellt. Nächster Schritt: Nutzerabnahme des Trainingsbildes, danach die Trainingsanleitung.

## Vorheriger Stand

## Test 0.72 – Räumlicheres und kürzeres Training

Parcours von 9000 auf 6750 Streckeneinheiten verkürzt. 20 statt 27 Hindernisgruppen, gleiche Abstände und Geschwindigkeit; sicherer Durchlauf ca. 31,3 statt ca. 40 Sekunden. Rücksetzpunkte, Trefferprüfung, erste Belohnung und wiederholbare Dreierserien bleiben erhalten. Spätes Tor endet weiterhin in der gleichen Torschussposition.

Mehrere gestaffelte Reihen aus vorhandenen Winterbäumen, drei Büschen, Schneehaufen und einzelnen Flutlichtmasten. Billboards bleiben aufrecht zur Kamera, natürliche Seitenverhältnisse und echte Fußanker aus Vegetations-/Schnee-Metadaten. Sichtprüfung vor Aufnahme in die Zeichenliste. Maximal etwa 70 sichtbare Seitenakteure in den getesteten Ansichten; keine Iteration über die gesamte Strecke. Ferne wird mit wenigen wiederverwendeten bläulichen Sprites heller; Boden erhält passende atmosphärische Abstufung. Ferne Waldsilhouette einmal als Fläche vorberechnet. Keine Canvas-Blurfilter pro Objekt.

Zaunabschnitt von 260 auf 90 Streckeneinheiten verkürzt, natürliche Proportionen statt langgezogener Textur. Ferne Abschnitte vereinfacht, unsichtbare verworfen. Kleinere Banner zwischen zwei Baumstämmen, Baumkronen größer als Banner. Kontakt-/Wurfschatten für Seitenobjekte, Hindernisse, Zaun und Tor. Zwei schmale unregelmäßige Kreidelinien in die vorberechnete Bodenfläche eingefügt; keine zusätzliche Textur oder separate Bodenzeichnung pro Markierung.

Beim Training keine automatischen Geister-Tipps mehr. Doppelter unterer Hinweis und obere Richtungswiederholung beim Torschuss ausgeblendet; der aktive Knopf reicht. Sichtbares 0/3 in Folge entfernt, Fortschrittsinformation für Vorlesefunktion bleibt. Reparaturhilfen unverändert. Sportanzeigetafel als einzige neue Zeichnung konkret in SCOREBOARD-TEXTURE.md beschrieben, noch nicht als fehlende Datei geladen.

Geprüft: Welt-/Wirtschaftsprogression und bestehende Serien-/Geometrieprüfungen. Neue Prüfung für verkürzten Ablauf, sichtbare begrenzte Szenerie, wiederverwendete Farbcaches sowie keine Trainings-Idle-Hilfe bei weiterhin vorhandener Fensterhilfe. Nativer Browser bei 844 × 390, 1280 × 720 und 1920 × 1080: kompletter sicherer Parcours in 31,3 Sekunden, drei Streckenpositionen, Tor und zwei Minuten simulierte Idle-Zeit beim Schießen. Maximal 70 sichtbare Seitenakteure, Farbcache bei wiederholtem Zeichnen konstant 47. Mittlere Schuss-Zeichenzeit mit erzwungenem Rasterabschluss im Software-Test etwa 6 / 12 / 20 ms. Keine physische iPhone-/Safari-Prüfung oder Bildratengarantie für den Nutzer-PC. Keine Bilder aus dem Quellordner übernommen oder vollständig abgeglichen.

## Test 0.71 – Neue Trainingsgrafiken, kleineres Tor und gemeinsames Feedback

Nur die zwei gemeldeten Trainingsbilder übernommen: training_grass.png (32 × 32, ruhige Palette) und neuer training_backdrop.png (1024 × 128). Neuer Rasen in der vorbereiteten Bodenfläche; Panorama einmal proportional statt wiederholtem Ausschnitt. Keine Quelle verändert und kein vollständiger Texturabgleich.

Trainings-Torgrafik von 240 auf 176 Einheiten Breite verkleinert, mit Fußpunkt bei 240 statt 200. Dadurch klarer Abstand zum Rasenrand. Anflug endet an derselben neuen Schussposition. Zielmarkierungen und Ballziel werden mit derselben Abbildung gezeichnet; die bisherige Trefferprüfung und das Stopptiming bleiben erhalten. Finaltor unverändert.

Grüner oberer Balken war eine geerbte Rasterzeile: absoluter Canvas war auf Zeile zwei begrenzt und begann 42 Pixel zu tief. Training verwendet jetzt vollen Dialog als Zeichenfläche; native Messung top=0, volle 844 × 390 und 1280 × 720. Serienfelder quadratisch, Konto oben mittig mit Münze.

Großes Trainingsfenster nur beim allerersten Erfolg, danach bei Erfolg und Fehlschuss automatische Fortsetzung nach kurzem Feedback. Beschriftung Weiter Schießen. Gespeicherte Einführungsmarke; ältere erfolgreiche Spielstände erhalten keine erneute Einblendung. Geld, Gesamttore, aktive Serie, Storyfreigaben und Einmalauszahlung bleiben korrekt.

Gemeinsame kurze grüne/rote CSS-Randwirkung und Geld-Plopp mit tatsächlicher Münztextur. Welt-Meilensteine, vorhandene Ergebnisfenster und echte Kassenänderungen angeschlossen. Kauf-Ausgaben neutral statt roter Fehlermeldung. Spielstart/Spielstandwechsel still, kein doppelt eingeblendetes Einkommen. Kein zusätzlicher Canvas-Filter. Einzelheiten und API in FEEDBACK-GUIDE.md.

Geprüft: Welt-/Wirtschaftsprogression; Trainingserien mit Speichern, Fehler, Erst-/Wiederholungserfolg und Einmal-Auszahlung; Anflug-/Schussgeometrie und Zielabbildung; neue Feedback-Prüfung für Start/Restore ohne falsche Belohnung, Münztextur, aktiven Dialog und reduzierte Bewegung. Adaptive Sortierspiele und GUI. Nativer Browser 844 × 390 und 1280 × 720: volle Zeichenfläche, neue Grafiken und Tor, erstes Fenster/Weiter Schießen, Wiederholung ohne Fenster mit +15 und Kontoupdate, automatische Fortsetzung und roter Fehlversuch ohne Popup. Kein physischer iPhone-/Safari-Test.

## Test 0.70 – Ruhigeres Training, echte Kollisionen, Dreierserien und Weltleistung

Leistungsursache per Vergleich eingegrenzt: vollständiges Weltbild mit Canvas-Blurfilter war im Test bei 1600 × 900 im Mittel 38,1 ms, ohne Filter 13,9 ms. Neue Variante ohne Canvas-Filter: nur vier schmale Randstreifen, verkleinerte wiederverwendete Puffer, bilineare Weichzeichnung und weiche Randmaske. Die klare Mitte wird nicht kopiert. Abschließender gleicher Test mit erzwungener Rasterisierung: 20,8 ms mit Randwirkung, 14,9 ms ohne. Bei 1280 × 720: 12,1 / 10,0 ms. Headless Edge mit deaktivierter GPU; keine Bildratenmessung am Gerät des Nutzers. Vignette unverändert stärker, Minispiele weiterhin ausgeschlossen. Kein zusätzlicher Zaun in der Welt.

Trainingsrasen vorgefiltert und kontrastärmer, lineare Abtastung nur auf dem Boden; Figuren und Gegenstände bleiben scharf. Kleinere wiederverwendete Bodenfläche statt großer Schnee-/Grasfläche. Fluchtpunkt von Boden und Zäunen liegt jetzt auf dem Horizont; Objektgröße folgt der gleichen Projektion. Große wiederholte Vordergrundbäume des Panoramas durch einen fernen Ausschnitt ersetzt. Hürde von 38 auf 28 Einheiten Höhe verkleinert, wie Hütchen; Seitenverhältnis bleibt erhalten.

Unsichtbare Kollisionsursache gefunden: leere Zwischenräume zwischen Spuren waren pauschal gesperrt. Jetzt nur sichtbare Gegenstände mit zur Darstellung passender Breite prüfen, querende Bewegung auf den Kontaktzeitpunkt interpolieren. Bei Treffer auf exakter Kontaktdistanz stehen bleiben, betroffenes Hindernis rot umranden und benennen. Freie Zwischenräume bleiben frei.

Training zählt alle Tore getrennt von der aktiven Serie. Drei grüne Punkte = drei Tore am Stück; Fehlversuch markiert Punkt/Leiste rot und beendet die Serie. Neuer Versuch setzt nur die Serie zurück. Erstmalig 60, weitere Serien 15 Taler, Auszahlung einmalig. Fortschritt und Gesamtzähler gespeichert; bestehende Belohnungen/abgeschlossene Story bleiben erhalten. Gesamt-Tore alter Spielstände aus gespeicherten Werten rekonstruiert. Gemeinsames Ergebnisfenster aus den Container-Spielen mit Trainingsbeschriftungen. Tastatursteuerung greift nicht hinter das Ergebnisfenster. Finalspiel unverändert.

Geprüft: Syntax, Welt-/Wirtschaftsprogression, neue Serienprüfung mit Fehlschuss, Erfolg, Einmalauszahlung, Wiederherstellung und alten Spielständen; reale freie Lücken und interpolierte Kollision. Adaptive Sortierspiele, GUI und bisheriger Schlüssel-/Bewegungscheck. Native Browseransichten 844 × 390, 1280 × 720 und 1600 × 900: kompletter Parcours, Start/Mitte/Tor/Schuss, Serienfehler/-erfolg mit gespeicherten Punkten/Geld und Wiederholen per Leertaste. Kein physischer iPhone-/Safari-Test.

Keine Bilddateien geändert oder vollständig abgeglichen. Optionale gezielte neue Motive in NEXT-TEXTURES.md; vorhandene Dateien werden bis dahin ruhiger gerendert.

## Test 0.69 – Fußballtrainingsbahn mit vorhandenen und neuen Grafiken

Drei gemeldete Trainingsbilder gezielt übernommen: schwarze Hürde, FCL-Banner und Winterhintergrund. props/box.png ist bereits der Materialwagen und wird direkt wiederverwendet. Reifen, Baustellenabsperrung und Distanzschild gestrichen; kein weiterer Pflicht-Grafikbedarf.

Boden und Hindernisse nutzen dieselbe Tiefenprojektion. Vorbereitete Gras-/Schneefläche mit vorhandenen Kacheln, dezenten abgetretenen Spuren und unregelmäßiger Grasgrenze; keine gestrichelten Fahrspurlinien mehr. Vorhandene Zäune perspektivisch an beiden Seiten, daneben Banner, Winterbäume und Schneehaufen. Ruhiger winterlicher Hintergrund, beim Torschuss dieselbe Umgebung. Spätes Tor und identische Endgeometrie bleiben erhalten. Hürde und Materialwagen ersetzen Wiederholungen in der bisherigen Hindernisfolge; Abstände, freie Spuren, Ballführung und Abschnitts-Rücksetzpunkte unverändert.

Nur beim Training geerbten Zentrierungsversatz der Lenknöpfe korrigiert: beide innerhalb der sicheren Seitenränder. Deaktivierter Mittelknopf beim Dribbeln verborgen. Finale unverändert.

Geprüft: Syntax, bestehende Welt-/Fortschrittsprüfung, fokussierte Trainingsprüfung mit Tor-Endgeometrie, Hürde, wiederverwendetem Materialwagen, freiem Weg an jedem Hindernis und Weltfokus-Ausschluss. Nativer Browser 844 × 390 und 1280 × 720: Start, Hürde, Streckenmitte, Torannäherung und Schussansicht, sichtbare Lenknöpfe, kompletter sicherer Parcours bis dribbleDone/Torschuss. Mittlere Zeichenzeit in der eingefrorenen Schussansicht unter 1 ms im Testbrowser; keine Aussage über physische Handy-Bildrate. Kein physischer iPhone-/Safari-Test. Trainingsfeld noch nicht insgesamt abgenommen: Nutzeransicht und Torschuss-/Anleitungsabschluss folgen.

Kein vollständiger Texturabgleich; Quellen unverändert. Weitere Dateien aus dem Quellordner nicht übernommen.

## Test 0.68 – Stärkere Weltvignette, Randunschärfe und spätes Parcourstor

Weltvignette auf Wunsch verstärkt: äußerste Deckkraft 40 statt 22 Prozent, klare Mitte bleibt unverändert. Separate wiederverwendete Puffer zeichnen nur außen minimale Unschärfe (0,85 CSS-Pixel), mit weicher Maske. Puffer auf CSS-Auflösung begrenzt statt voller Handy-DPR-Auflösung. Falls Canvas-Filter fehlen, kleine versetzte Bildkopien als Alternative. HUD und Hilfen bleiben darüber klar; canPlay sperrt den gesamten Effekt in Dialogen und Minispielen.

Parcourstor erst in den letzten 1100 von 9000 Streckeneinheiten sichtbar (ab ungefähr 88 Prozent). Kurze Einblendung, danach vorhandene Größen-/Positionsentwicklung unverändert. Endet bei x=280, y=40, 240 × 160 und stimmt damit exakt mit dem Torschuss überein. Ballführung und Parcourslänge unverändert.

TRAINING-PLAN.md korrigiert: Rasen und abgetretenes Gras aus tiles wiederverwenden. Vorhandenen neuen training_backdrop im Quellordner angesehen, noch nicht übernommen. Sechs sinnvolle neue Zeichnungen für Hindernisse und seitliche Dekoration konkret beschrieben; zuerst Hürde, Ballwagen und Vereinsbanner. Kein vollständiger Texturabgleich und keine Bilddateien in diesem Upload übernommen.

Prüfungen: JavaScript-Syntax; bestehender Welt-/Fortschrittscheck; neuer fokussierter Check für frühe Torabwesenheit, zunehmende Torgröße, identische Endgeometrie und Ausschluss der Weltunschärfe bei allen relevanten Dialogen. Nativer Browser bei 844 × 390 und 1280 × 720: klare Mitte im Pixelvergleich, kräftigere Randabdunklung, Unschärfe am Testmuster samt Alternative ohne Canvas-Filter, kein Effekt bei geöffnetem Minispiel, Parcoursstart ohne Tor und spätes Tor geprüft. Kein physischer iPhone-/Safari-Test.

## Test 0.67 – Dezente Weltvignette und Fokus Trainingsfeld

Normal erkundbare Welt wird auf dem Welt-Canvas zum Rand leicht abgedunkelt. Fokus knapp unter der Bildschirmmitte; Mitte transparent, keine Unschärfe. HUD, Hinweise und separate Minispiel-Ansichten bleiben frei. Während Dialogen und Minispielen wird die Weltvignette nicht gezeichnet.

Nutzer nimmt Container vorerst ab; PC bleibt bis nach dem restlichen Spiel zurückgestellt. Trainingsfeld ist nächste abgeschlossene Baustelle. TRAINING-PLAN.md beschreibt den tatsächlichen Perspektivbruch zwischen Boden und Hindernissen, eine gezielte Texturliste und die Reihenfolge bis zur Abnahme. Trainingsmechanik in dieser Runde unverändert.

Keine automatische vollständige Bildprüfung mehr vor Uploads. Nur konkret benötigte Grafiken gezielt übernehmen; weitere Änderungen kündigt der Nutzer an. ASSET-WORKFLOW.md angepasst. Für 0.67 keine Assets übernommen.

Geprüft: JavaScript-Syntax und bestehender Welt-/Fortschrittscheck. Nativer Browser 844 × 390 und 1280 × 720: Vergleich bei gleichem Renderzeitpunkt zeigt unveränderte Mitte und dezente Randabdunklung; Minispiel-Canvas unverändert. Parcours und Torschuss zur Planung visuell geprüft. Kein physischer iPhone-/Safari-Test.

## Test 0.66 – Abschlusskorrekturen an PC und Tutorials

CD-Player im kompakten Windows-98-Aufbau: Künstler, Titel, zwei Tracks (Original und House Mix), Trackwechsel, Play/Pause/Stop, Vor-/Rücklauf, Auswerfen/Einlegen, Lautstärke und Wiederholen. Gelieferte komplette Buttontexturen in nativer Anordnung, feste erforderliche Fenstergröße statt prozentualer Desktopfüllung. Neue House-Version als webkomprimiertes Ogg/Opus, Quelle unverändert. Papierkorb leert seine fiktive Datei mit gespeicherter Bestätigung.

Kopf oder Zahl, Plinko und Mines haben eigene Desktop-/Startmenü-Symbole und eigene Fenster. Einsatz, Auswahl und Szene stehen gleichzeitig bereit, Ergebnis als Popup mit tatsächlichem Gewinn/Verlust. Abgerechnete Runden sperren keinen neuen Einsatz; letzte Ergebnisse pro App bleiben neben dem gemeinsamen Verlauf erhalten. Namenskonflikt zwischen Münzgrafik und Inhalt entfernt, auch maximierte Ansicht bleibt normal breit. Plinko zeigt ballistische Absprünge an jeder Pinreihe, Impulshervorhebung und gespeicherten Zielfachverlauf.

Winalachs zeigt kompakte Teamwerte und Tipps gemeinsam. Verständliche Marktfragen und Torgrenzen in ganzen Zahlen; Einsatz, Rückzahlung und Nettogewinn im selben Bildschirm. Simulation mit größerem Ball als Fußballtextur, lesbareren Zahlen und rot/blauen Vergleichsbalken; Nullwerte bleiben neutral. Spielplanlogik unverändert.

Tutorials neu als gemeinsame Zeichenfläche mit echten Raum-, Regal-, Slot-, Flaschen- und Kistentexturen. Finger und gezogener Gegenstand nutzen dieselbe Position. Material: echter Quellplatz, freies Zielfach, kurze Reihenaufhellung, verschwundene Dreiergruppe und ein verbrauchter Zug. Pfand: 1+1=2, 2+2=3, 3+3=4, anschließend Einlagern mit Ein-Flaschen-Kistentextur. Drei kurze Stichpunkte und roter Rahmen. Am PC keine automatische Einführung; freiwillige spielbezogene Hilfe über ?. Escape schließt nur die Erklärung, stellt Inert-Zustände/Fokus wieder her und unterdrückt den doppelten Dialogabbruch.

Prüfungen: gemeinsame Quoten, 180 konsistente Simulationen, gespeicherte Ergebnisse/Einmal-Auszahlung, sofortiger Spielwechsel nach Abrechnung, Fenster-/Audio-Migration und bisherige adaptive Sortier-, Reparatur-, Container- und Weltprüfungen. Nativer Browser 844×390, 1280×720, 1920×1080: beide echten Audios mit manueller Wiedergabe/Trackwechsel, kompakte Fenster, gemeinsame Tipps, Statistikbalken, unabhängige Apps, breite maximierte Münzansicht, Papierkorb nach Neuladen, animierte Regal-/Pfandvorschau und Escape. Letzter CD-/PC-Escape-Feinschliff nochmals bei 844×390. Kein physischer iPhone-/Safari-Test.

285 Quellbilder nach Inhalt abgeglichen; neun neue CD-Buttons übernommen, keine weiteren bestehenden Texturänderungen.

## Test 0.65 – Vereins-PC spielbar, Spielplanwechsel und Container-Tutorials

Winalachs mit Kombischeinen für Spielausgang/Doppelte Chance, Tore, beide treffen, Halbzeit. Ein Einsatz, alle Bedingungen nötig, gemeinsame Wahrscheinlichkeit statt multiplizierter abhängiger Einzelquoten. 53-Sekunden-Simulation (25/3/25) mit Feld, Ergebnis, Ticker, Statistiken und einzeln bewerteten Scheinbedingungen. Abrechnung nutzt dieselben fest gespeicherten Ereignisse. Verlauf für zwölf Runden.

Kopf oder Zahl, Plinko und Mines als optionale Extras. Eine bezahlte Runde gleichzeitig, feste Ergebnisse/Minen, gespeicherter Fortschritt, Einsatzabzug und einmalige Auszahlung zur tatsächlichen Vereinskasse. Gemeinsame pcCasino-Transaktion; fehlgeschlagene Speicherung bucht zurück. Kostenloses Training bleibt Rückweg bei leerer Kasse.

Andere Spiele entfernt. Erstes Öffnen des PCs startet 03:00 aktive Spielzeit. Teamvergleich, Schein, laufende Fußballwette und versteckte Seite pausieren. Nach Ablauf beziehungsweise Abrechnung neuer Spielplan und drei Minuten. Schließen/Neuladen verändert Ergebnis oder Paarungen nicht eigenständig.

Fünf Container-Tutorials: Fenster, Schnee, Material, Pfand, Computer. Echte Runde abgedunkelt/pausiert, links unabhängige animierte Vorschau, rechts Regeln, Wiederholen/Spielen. Einmalig mit gespeichertem Gesehen-Status, Anleitung jederzeit erneut. Reduzierte Bewegung erhält statische Ansicht. Beide neuen goldenen GUI-Zeigefinger und drei PC-Cursor eingebunden; Rechteckhände aus Geister-Hilfen ersetzt.

Geprüft: abhängige/unmögliche Tipps, 180 konsistente Simulationen, feste Wiederherstellung, Einsatzgrenzen, einzelne Auszahlung, Coinflip/Plinko und 50 Mines-Speicherfälle. Bestehende Welt-, adaptive Sortier-, Fenster-, Schnee-, Container-, GUI- und PC-Prüfungen. Nativer Browser 844×390, 956×440, 1280×720: Geldabzug, identisches Ergebnis nach Neuladen, Auszahlung nur einmal, Spielplanwechsel nach Ergebnis und Timerablauf, Mines, tatsächlicher zeitlicher Ablauf von Coinflip/Plinko, fünf Tutorials und pausierte Pfandzeit. Letzte Finger-/Ergebnisansicht nochmals bei 844×390 geprüft. Kein physischer iPhone-/Safari-Test.

276 Quellbilder abschließend nach Inhalt verglichen: fünf neue Cursorbilder übernommen, keine weiteren veränderten bestehenden Texturen.

## Test 0.64 – Winalachs nach der Wettbewerbsskizze

Übersicht in Top-Ligen, Europa League und Champions League gegliedert. Kräftige Ligafarben am Rahmen; dunkle halbtransparente Innenflächen. Separates Favoritenfeld und Vereinsfarbfelder. Premier League lila, La Liga korallrot, Bundesliga rot; weitere Ligen blau beziehungsweise gelbgrün. Europapokal-Banner mit Verlauf und eigenen kleinen Linienmotiven. Fünf Begegnungen bleiben erhalten, Sterne/ATT/MIT/DEF im Detailvergleich unverändert.

Auf schmalen Monitorflächen bis 600 CSS-Pixel: drei Wettbewerbsreiter, breite Ligaspielzeilen und große Europapokalkarte. Die gewählte Kategorie wird gespeichert. Größere Fenster zeigen drei Spalten wie in der Skizze. Kein Einsatz und keine Simulation in dieser visuellen Stufe.

Prüfungen: PC-Interaktion und Geldschutz, Fenstermodell, transparente Monitoröffnung, Teamdaten und Begegnungsverteilung. Nativer Browser bei 844×390, 956×440 und 1280×720: sichtbare Karten und Beschriftungen ohne Überlauf, Kategorieumschaltung, Europapokalansichten, Favoritenfeld öffnet Vergleich, sieben wechselnde Spielpläne ohne überlaufende Karten. 271 Quelltexturen nach Inhalt geprüft, keine weiteren Änderungen. Kein physischer Safari-/iPhone-Test.

## Test 0.63 – Mehrere Desktopfenster, fünf Spielkarten und Hymnen-CD

Klassische graue Fenster können gleichzeitig geöffnet, verschoben, minimiert und per reiner Icon-Taskleiste wiederhergestellt werden. Kleinere Standardfenster, verstreute verschiebbare Desktop-Icons, neue TXT-/CD-Grafiken. Positionen und Fenster bleiben gespeichert; bisheriger PC-Spielstand wird migriert.

Winalachs verwendet #DE0F08 und fünf sichtbare Begegnungskarten statt Dropdown: drei Ligaspiele plus Champions League und Europa League. Rotierende Spielpläne decken sechs nationale Ligen ab, ohne doppelt angesetzte Vereine. Karten öffnen Sterne und ATT/MIT/DEF. Favoritenlage bewertet relative Teamstärke; Scheinrisiko, Einsätze und Simulation sind noch nicht umgesetzt.

CD-Player nutzt die gelieferte Hymne, webkomprimiert und erst bei Playeröffnung geladen. Manuelle Wiedergabe, Pause, Stop, Zeitposition und Lautstärke. Minimieren lässt Musik laufen; Player/PC schließen pausiert; nach Neuladen kein Autostart.

Abschlussabgleich von 271 Quelltexturen nach SHA-256: Monitorrahmen und Pfandhintergrund aktualisiert, keine weiteren neuen Bilder. ASSET-WORKFLOW.md hält diesen Schritt für künftige Uploads fest.

Prüfungen: Zustandsmigration, mehrere Fenster, Begrenzung auf Bildschirmfläche, Iconpositionen, 14 Spielpläne und alle Ligen; PC-Interaktion und unveränderte Taler. Nativer Browser bei 844×390, 956×440 und 1280×720: Fenster verschieben/minimieren, Icon-Taskleiste, fünf sichtbare Karten, Detailwerte, echte manuelle Audiowiedergabe, gespeicherte Fenster/Lautstärke/Zeitposition und Neuladen. Kein physischer iPhone-/Safari-Test. Im bestehenden Weltcheck war das Ziel der Pfeilprüfung zufallsabhängig: andere zufällig nähere Fundstücke konnten gewählt werden. Test isoliert jetzt das eine geprüfte Fundstück; Produktionslogik unverändert.

## Test 0.62 – Rechteckiger Monitor, klassischer Windows-Stil und neue Vereinsnamen

Aktualisierte rechteckige Overlay-Textur aus dem Desktop-Quellordner übernommen. Künstliche Rundung der Desktopfläche entfernt. Hintergrund folgt weiterhin der erkannten transparenten Öffnung; eine zusätzliche Suche nach dem größten vollständig transparenten inneren Rechteck gibt den Bedienflächen ihren sicheren Bereich. Teilweise deckende Randpixel liegen dadurch außerhalb von Fensterknöpfen, Startleiste und ihren Beschriftungen.

Neue Nutzerreferenz umgesetzt: Windows-95/98-artige graue erhabene/versenkte Kanten, flache dunkelblaue Titelleisten, graue Taskleiste mit klassischem Startknopf, Pixelschrift und eckige Fenster. Winalachs-Vergleichsfelder sind hellgrau, Sterne und ATT/MIT/DEF bleiben in den kleinen Ansichten ohne Scrollen sichtbar. Desktop-Iconzellen verbreitert, damit längere Beschriftungen nicht überlappen. Die bereitgestellten Icongrafiken bleiben unverändert.

Die sechs Nutzerbeispiele sind enthalten und direkt auswählbar: FC Bayern Müsli gegen Bierussia Dosenmund, SC Freibad gegen Bayer 04 Leverkuchen, Hangover 96 gegen Energie Kopfnuss. Weitere Begegnungen Real Matratze gegen Paris Sauf-Germain und FC Leberpool gegen Inter Maulhalten. Paris Saint-Gurken entfernt, weitere Namen in derselben Verdrehungsrichtung angepasst. Kassenstand, Sterneberechnung und Teamwerte bleiben in dieser Oberflächenrunde unverändert.

Keine Wettschein-/Simulationsfunktionen in dieser Stufe ergänzt. Desktopfenster, Minimieren/Wiederherstellen und gespeicherte Auswahl bleiben nutzbar. Neue COMPUTER-PLAN-/Textur-/Container-Notizen halten den Stil und die nächsten Schritte fest.

Geprüft: größtes transparentes Rechteck schließt deckende Ecken aus; neue Vereinsnamen; PC-Zugang, gesperrte Weltsteuerung und unveränderte Taler. Nativer Browser bei 844×390, 956×440 und 1280×720: alle vier geprüften Ecken der Fenster-Schließen-/Start-/Taskleisten-Beschriftung vollständig transparent, sichtbare Teamwerte, passende Desktop-Iconbeschriftungen, flache Windows-Leisten, beide Monitoransichten, Archiv/Dateien, Taskleiste und gespeicherte Begegnung nach Neuladen. Kein physischer iPhone-/Safari-Test.

## Test 0.61 – Zweilagiger Vereinscomputer, neue Overlay-Fassung und Winalachs-Teamvergleich

Sechs neue Computer-Texturen übernommen. Die vom Nutzer während der Umsetzung vergrößerte Rahmenöffnung ist enthalten. Ein Alpha-Scan sucht die größte innen liegende transparente Fläche und richtet die Desktopfläche danach aus. Beide Grafiken bleiben getrennt und proportional. Gesamtansicht mit Tastatur und Nahansicht mit sichtbarem Monitorrand; niedrige Displays starten in Nahansicht. Rahmenöffnung aktuell ca. 172×117, noch nicht exakt 4:3.

Eigene XP-artige Oberfläche mit Arbeitsplatz, Vereinsarchiv, Papierkorb und Winalachs. Startmenü, lesbare fiktive Textdateien, Fenster schließen/minimieren/wiederherstellen/vergrößern. Gespeichert werden Fenster, Ansicht und ausgewählte Begegnung. Eigene gekapselte Oberfläche verhindert Überschreibungen durch die allgemeine GUI. Weltaktionen, Bewegung und Uwe-Anrufe bleiben während des PCs gesperrt.

Neue Winalachs-Daten und Teamvergleich aus eigener Implementierung: fünf Begegnungen, erkennbare Parodienamen, Wettbewerbseinfärbung, Gesamtsterne einschließlich halber Sterne und drei Werte ATT/MIT/DEF. Die Werte sind fiktive Spielwerte. Teamvergleich ist lesbar, ohne auf Mobilgeräten zu den Attributen scrollen zu müssen. Die tatsächliche Vereinskasse wird nur angezeigt; es gibt in dieser ersten Stufe noch keine Einsätze, Quotenabrechnung oder Simulation.

Computeraktion auf dem Gerät am Kühlschrank im restaurierten Container; eigene Trefferfläche und sichere Standposition. Im Container-Test zusätzlich Menüeintrag Vereins-PC öffnen. Neues COMPUTER-PLAN.md hält Desktop-Abnahme, anschließenden Kombischein, 53-Sekunden-Simulation, Geld-/Speicherregeln und zuletzt Tutorials fest. Früherer KICKBET-Versuch wird nicht verwendet.

Prüfungen: neue PC-Interaktion, Restaurierungssperre, blockierte Weltaktionen, unveränderte Taler, gespeicherte PC-Auswahl, Teamwerte, bisherige Welt-/Reparatur-/GUI-/Pfandprüfungen. Nativer Browser bei 844×390, 956×440 und 1280×720: beide Bildlagen, Archiv/Dateien, Taskleiste, Fenster, fünf Begegnungen, sichtbare Sterne/Attribute, sichere äußere Buttons, Fenster-Schließen innerhalb der tatsächlichen transparenten Öffnung und Wiederherstellung nach Neuladen. Kein physischer iPhone-/Safari-Test.

## Test 0.60 – Gestaffelte Hilfe, Geister-Hinweise, Verlassen-Abfrage und Album ohne Nachladen

Neue Pfandrunden starten mit 60 Sekunden. Nach echten Niederlagen 70, 80 und höchstens 90 Sekunden; je sechs Flaschen, 1.900-ms-Ladung und Level-2-Wahrscheinlichkeit bleiben Grundlage. Material startet ohne zusätzliche Pufferzüge auf Basis einer kürzeren berechneten Lösung, nach Niederlagen +2 bis maximal +8. Eine von 24 berechneten Lösungen bestimmt das engere Startlimit. Hinweise behalten ihre noch gültige Lösungsfolge, auch nach Speichern/Neuladen; sie führen innerhalb des Zuglimits ans Ziel. Keine Behauptung eines mathematisch optimalen Lösers.

Fehlversuche stehen im jeweiligen gespeicherten Spiel. Wiederholtes Öffnen eines verlorenen Spielstands zählt nicht mehrfach; ein aktives Verlassen zählt nicht als Niederlage. Alte aktive Zugzahlen und Restzeiten bleiben erhalten. Pfand-Snapshot v5 hält Rundendauer, Fehlversuche und Restzeit fest.

Gemeinsame Verlassen-Abfrage mit Weiterspielen/Verlassen für laufende Sortierrunden. Beide Wege erhalten den Fortschritt; während der Entscheidung pausiert die Pfanduhr. Tastaturfokus bleibt im Dialog, Escape kehrt zur laufenden Runde zurück.

Geister-Hinweise ersetzen die reinen Rahmenmarkierungen: halbtransparenter Gegenstand wird zum freien Platz beziehungsweise zur passenden Flasche/Kiste vorgeführt; beim Generator zeigt der Zeigefinger wiederholtes Tippen. Echte Runde bleibt unverändert, Pfandzeit/Generator pausieren. Tippen oder Enter beendet die Vorführung, andernfalls endet sie nach zwei Durchläufen. Bei reduzierter Bewegung statische Quell-/Zielbilder. Keine zusätzlichen Texturen nötig.

BH und Schlüssel nutzen zentrierte Titel, gemeinsame Grafikfläche und Minecraftia-Beschreibung. Rückwärtige Schlüsselbotschaft bleibt NESEL TOR RUN. Rückseitentext des Hefts bleibt zunächst bestehen. Schwarzes Album-Flackern hatte eine konkrete Ursache: CSS nutzte eine andere Versionsadresse als die vorab geladene Tischgrafik. Hintergrund/Cover/Seitenpapier werden jetzt beim Start dekodiert, CSS und Vorladung referenzieren dieselben Bildadressen.

Container-Kontrollliste auf bestätigte Ergebnisse und nächste Schritte reduziert. Tutorials bleiben nach dem Computer; TUTORIAL-PLAN.md hält dunkleres pausiertes Spiel, linke Vorführung, rechten Kurztext sowie Vorführung wiederholen/Spielen im eigenen Pixelstil fest. Konzept ist nicht als fertige Umsetzung markiert.

Geprüft: Staffelung und Speichern, 1.200 eng budgetierte Materialaufstellungen, 1.000 allgemeine Materialaufstellungen, 100 komplette Hinweisfolgen mit Neuladen nach jedem Zug, Pfand-Mengen/Legacy-Speicher/Pause/Belohnungen. Native Browserprüfung bei 844×390, 956×440 und 1280×720: Verlassen/Weiterspielen, pausierte und unverändernde Geister-Hinweise, bewegte/statische Modi, Fehlversuchsstufen, einheitliche Fundstücke sowie vier Albumöffnungen ohne neuen Tisch-Bildabruf. Kein physischer iPhone-/Safari-Test.

## Test 0.59 – Pfand-Balance, einheitliche Buttons und Schlüssel auf der Bank

Pfand auf 90 Sekunden, automatische Ladung 1.900 ms, 75 % Level-2-Chance, weiterhin vier Klicks pro zusätzlicher voller Ladung und sechs Flaschen je Kiste. Ohne manuelle Beschleunigung reicht selbst die maximal mögliche automatische Level-2-Menge nicht. 500 Modelle mit einer Sortieraktion je 650 ms und vier Klicks etwa alle vier Sekunden: 71–86 Sekunden, Median rund 78 Sekunden. Menschliche Nachprüfung bleibt offen. Snapshot v4 bewahrt neue Restzeit; v3 übernimmt den Fortschritt mit 30 zusätzlichen Sekunden, ohne verlorene Runden wiederzubeleben.

Material und Pfand verwenden identische Verlassen-/Hinweis-Buttons unten links mit denselben sicheren Abständen, Maßen und Schriftgrößen. Pfand-Hinweis markiert passende Paare, Level-4-Flasche plus Kiste oder den Beschleuniger. Der Timer läuft dabei weiter. Neuer gelieferter Pfand-Hintergrund eingebaut; grünes Häkchen auf fertigen Schneebahnen. Deko bleibt bei transparenten Karton-Vorschauen, keine Ablagematte nötig.

Roter Schlüssel liegt auf dem dunklen Kissen hinten rechts auf der bestehenden Bank. Eigene Trefferfläche folgt der Grafik; von einer freien Standposition erreichbar. Der Bereich um den späteren Computer wird nicht mehr von der Schlüsselaktion berührt. Botschaft bleibt NESEL TOR RUN.

Fehlender Schnee und ausbleibendes Wackeln bei prefers-reduced-motion sind im Code beabsichtigt. Das Menü zeigt den aktuell gemeldeten Bewegungsmodus an. Die Einstellung wird respektiert; Warnfarbe, Zifferngröße und !!! bleiben nutzbar.

CONTAINER-CHECKLIST.md ersetzt offene Sammelnotizen durch eine Reihenfolge: Pfand-Balance, gemeinsame Bedienung, Treffpunkt/Album, zusammenhängender Ablauf, später Computer, zuletzt Tutorials. Bereits bestätigte Größen, Kollisionen, Laufwege, Joystick, Uwe, Schnee und Kistenlager bleiben Grundlage.

Geprüft: Syntax, Pfand-Mengen/90-Sekunden-Ziel/Altdaten/Pause/Belohnungen, 500 Balance-Modelle, Schlüssel-Erreichbarkeit, beide Bewegungsmodi einschließlich Schnee, gemeinsame Buttons und drei Pfand-Hinweisfälle im nativen Browser bei 844×390, 956×440 und 1280×720. Kein physischer iPhone-/Safari-Test.

## Test 0.58 – Container-Test, Spielabschlüsse und sichere mobile Bedienung

Container-Test im Menü bereitet den restaurierten Bereich mit offenen Spielen vor. Der bisherige Spielstand wird einmal separat gesichert und über das Menü exakt wiederhergestellt. Wiederholungen von Fenster, Schnee, Material und Pfand gibt es im Test und nach dem Pokalfinale. Im normalen Verlauf sind erfolgreiche Material-/Pfandaufgaben gesperrt; Belohnungen bleiben einmalig.

Gemeinsame zentrale Ergebnisfenster: grün bei Erfolg, rot bei Niederlage; nach Niederlage wiederholen oder verlassen. Material-Zähler wird ab fünf Zügen auffälliger und ab drei Zügen größer mit !!!, leichtem Wackeln und dezenter roter Vignette. Reduzierte Animationen werden berücksichtigt.

Pfand behält sechs Level-4-Flaschen je Kiste. Generator 600 ms, 65 % Level-2-Chance, manuelle Viertelladung auch mit mehreren Fingern. 60 Sekunden aktive Zeit; bei geschlossenem Dialog oder verstecktem Tab pausieren Uhr und Generator. Restbedarf je Sorte begrenzt die Erzeugung. Aktive Restzeit wird gespeichert; alte aktive Runden erhalten beim Umstieg die volle Minute. 500 modellierte Runden ohne Beschleunigen lagen bei 37–47 Sekunden; menschliche Mobil-Balance bleibt zur Abnahme offen.

Mobile Bedienelemente respektieren Displayränder, im Querformat auf beiden Seiten mindestens 60 Pixel. Pfandkisten und größerer Generator direkt am Raster; keine abgeschnittene Abschlussaktion unten. Material, Album, Schnee, Fenster und weitere Dialoge nutzen sichere Abstände. Visuelle Minispieltitel entfallen; zugängliche Überschriften bleiben.

Album-Pfeile aus den neuen Dateien, Überschrift entfernt, scharfe Pixelschatten, einheitlich Die Mannschaft nach Unser FC. Rückseitenbund rechts, optionaler Text: Andere sammeln Titel. Wir sammeln Geschichten. Die besten stehen nicht im Spielbericht. Dieser Text ist kein notwendiger Rätselhinweis.

BH ohne gelben Weltmarker und ohne roten Panelcontainer, mit gewünschtem Osterfeuergott-Text. Direkte Haltefläche folgt der tatsächlichen Grafik. Roter Schlüssel an der Treffpunktwand neben dem Kühlschrank; Halten öffnet NESEL TOR RUN. Keine zusätzliche Entschlüsselungserklärung. Dekokarton-Ziele erscheinen nur während des Tragens, vorerst als transparente Vorschau des passenden Kartons.

Neue Zeichenaufträge in NEXT-TEXTURES.md: eigener Pfandraum, dezente Deko-Ablagematte, optionales universelles grünes Häkchen. Tutorials ausdrücklich erst nach der gemeinsamen Spielabnahme. Bereits bestätigte Größen, Laufwege, Kollisionen, Kistenlager, Joystick, Uwe und Schneeschaufeln bleiben Grundlage.

Prüfungen: Syntax, Spielstand-Sicherung/Wiederherstellung, Story-Sperren und Freispiel, Schlüssel/BH, Fenster-/Schnee-Wiederholungen, Material-Engine mit 1000 Aufstellungen, Pfand-Mengen/Generator/Altdaten/Zeitablauf und 500 Zeitmodelle, Welt-/GUI-/Reparaturintegration. Native Browserprüfung mit 956×440 und 844×390 inklusive simulierten sicheren Seitenrändern, Mehrfinger-Beschleunigung, Warnung, Gewinn, Verlust, Wiederholung, Album und Easter Eggs. Kein physischer iPhone-/Safari-Test.

## Test 0.57 – Gezielte Container-Korrekturen und Album-Tisch

Joystickbasis und Knopf gemeinsam im ursprünglichen Verhältnis vergrößert: 22 bzw. 16 sichtbare Quellpixel mit identischer sechsfacher Skalierung ergeben 132 bzw. 96 sichtbare Pixel. Knopfbewegung 18 Pixel innerhalb der Basis. Lauf-Eingaberadius bleibt unverändert bei 34 Pixeln; Fenster und GUI-Vorschau verwenden dieselben Größen und Grenzen. Die vorherige alleinige Vergrößerung der Basis ist damit korrigiert.

Sprechblasen-Zipfel unvergrößert, um neun Pixel nach rechts versetzt. Der zusätzliche weiße Anschlussbereich überlappt jetzt den Blaseninhalt; die vertikale und untere Kontur sind anhand der gelieferten Pixelreihen ausgerichtet.

Schneeszene bildschirmfüllend ohne äußeren Rahmen oder Panel-Füllung. Bestehende drei Bahnen und Steuerung bleiben erhalten. Je neun abwechslungsreiche kleine/mittlere/große Haufen, insgesamt 27 statt neun. Freie Bahnen, Schaufel und vorgeschobener Haufen bleiben unverändert bedienbar.

Neue album/background.png als Tischoberfläche hinter dem Sammelheft eingebaut und in die Album-Vorladung aufgenommen. Album aus der gemeinsamen GUI-Panel-Regel entfernt; dunkle Überschrift und Seitenanzeige auf der hellen Unterlage. Cover-/Seitenformat, Blättern und Speichern bleiben erhalten.

Container-Blocker behoben: Eine verlorene Materialrunde verwies auf nicht sichtbare Rückgängig-/Neustart-Buttons. Der Hinweis führt jetzt zum Verlassen und erneuten Start am Regal; dort wird nur nach einer Niederlage frisch gemischt. Aktive Runden bleiben erhalten; Belohnungen werden nicht erneut vergeben. Neuer Container-Prüftest sichert dieses Verhalten.

Ab jetzt hält CONTAINER-CHECKLIST.md die feste Reihenfolge und offenen Punkte fest: Materialraum, Materialspiel, Pfandspiel, Treffpunkt/Album/Deko, Abschlussrunde auf dem iPhone. Einführungen und gemeinsame Sichtabnahme stehen noch aus; der Container wird noch nicht als vollständig abgeschlossen bezeichnet.

Prüfungen: Syntax, Joystick-/GUI- und Fenster-/Schnee-Gesten, Container-Neustart nach Niederlage, unveränderte Belohnung und aktive Runden, neue Album-Vorladung, neun Haufen je Bahn, World-/Pfand-Integration sowie Sortier-Engine. Gerenderte Ansichten von Fenster, Uwe, Schnee, Album und beiden Innenräumen kontrolliert. Kein physischer iPhone-/Safari-Test.

## Test 0.56 – Aktualisierte Joysticks, keine Textauswahl und neues Schneeschaufeln

Vier aktualisierte Quellgrafiken übernommen: Joystickbasis, Joystickknopf, Sprechblasen-Zipfel und Richtungspfeil. Die Sprechblasenfläche ist unverändert. Basis hat 22 × 22 sichtbare Pixel in einer 64 × 64-Datei; transparenter Rand in Hauptspiel, Fenster und GUI-Vorschau ausgeglichen. Der Fenster-Joystick verlor bisher durch die höhere Spezifität einer alten .window-repair-Regel sein Hintergrundbild. Eigene späte repair-scene.css behebt dies; 128-Pixel-Basis mit zentriertem 48-Pixel-Knopf, Bewegung auf dem Kreis innerhalb der Basis. Veraltetes Drehsymbol entfernt.

Textauswahl auf allen Spielelementen einschließlich Dialogen gesperrt, zusätzlich selectstart und natives dragstart abgefangen. Eingabefelder und editierbare Inhalte sind ausgenommen. Eigene Pointer-Gesten bleiben nutzbar.

Schneeschaufeln: drei echte verschneite Pflasterbahnen mit vorhandenen Terrain- und Schaufelgrafiken, beweglicher Schaufel und vorgeschobenem Haufen. Rahmen, Buttons und Schrift entsprechen dem gemeinsamen GUI. Pro Bahn an der Schaufel beginnen und bis rechts ziehen. Absolute Vorwärtsposition verhindert Zusatzfortschritt durch Zurückziehen; nur ein Pointer aktiv. Abbruch, Fokusverlust und Fortsetzen werden korrekt behandelt. Tastatur-Alternative bleibt erhalten. Beide Eingänge werden weiterhin getrennt gespeichert. Flexibles Layout passt die drei Bahnen an die verfügbare Höhe an.

Prüfungen: neue check-repair.cjs für Startpunkt, Pointer-Zuordnung, Vorwärtsfortschritt, Rückwärtsbewegung, Verlassen der Bahn, Abbruch/Fokusverlust/Fortsetzen, beide Türen, Tastatur und Fenster-Joystick. GUI-Gesten und Auswahl-/Drag-Sperren, World-Integration, Pfand-Integration und 1000 Sortier-Aufstellungen bestanden. Gerenderte Ansichten für Schnee, Fenster und Uwe geprüft; Layoutprüfung bei 844 × 390, 956 × 440 und 1280 × 720. Kein physischer iPhone-/Safari-Test.

## Test 0.55 – Fahnen, Flutlicht, Sprechblase, sichtbare Fundorte und Umlaute

Eckfahnen um ein Drittel gegenüber 0.54 verkleinert (16 × 42,67 Weltpixel), ohne Spiegelung. Alle zeigen in dieselbe Richtung. Flutlichter stehen seitlich hinter den oberen bzw. unteren Spielfeldecken bei 155/150, 745/150, 155/818 und 745/818. Ein Baum rechts oben wurde versetzt, damit er den Mast nicht verdeckt. Torposition unverändert.

Uwes Zipfel wird mit 16 × 16 unvergrößert gezeichnet. Seine untere Pixelreihe schließt an die untere Sprechblasenlinie an; der Rahmen behält seine ursprüngliche Pixelgröße. Sichtprüfung in einer gerenderten Queransicht mit 956 × 440 Pixeln.

Fundorte prüfen zusätzlich zur Erreichbarkeit vollständige Grafikrechtecke mit Abstand, einschließlich Baumkronen, Gebäuden, Schneehaufen, Tribüne, Toren und Flutlichtern. Vorhandene verdeckte, noch nicht eingesammelte Gegenstände werden beim Laden innerhalb ihres Gebiets zum nächsten geeigneten erreichbaren Fundort versetzt. Reihenfolge/IDs, eingesammelte Gegenstände, Guthaben und sichere Standorte bleiben erhalten. Gespeicherte Namen werden auf korrekte Umlaute aktualisiert.

Regalsortieren verwendet keinen animierten Helligkeitsfilter für das gesamte Regal mehr. Die kurze Bestätigung liegt nur im abgeschlossenen Fach und wird nach Animationsende oder spätestens nach 750 ms entfernt. Bei neuer Darstellung oder Schließen wird ebenfalls aufgeräumt. Bei reduzierten Animationen erscheint ein kurzer statischer Haken. Native DOM-Browsertests mit Maus- und Touch-Pointer-Ereignissen sowie reduzierten Animationen bestätigen die automatische Entfernung ohne weiteren Zug.

Sichtbare Texte in Hauptspiel, Menüs, Hinweisen, Kiosk, Pfandspiel, Galerie und Fundstücknamen auf ä/ö/ü/ß korrigiert. Beide WOFF2-Dateien enthalten alle sieben deutschen Sonderzeichen; keine neue Schriftdatei nötig. Zwölf neuere Schneerand-PNGs aus dem Desktop-Quellordner übernommen und im vollständigen Stadion gerendert geprüft. Sechs bisher fehlende gelbe Kistenvarianten mit gefüllten Getränkeflaschen als vorhandene Quellgrafiken ergänzt; Pfandlogik bleibt bei leeren Pfandflaschen.

Prüfungen: Syntax, 60 zufällige sichtbare und erreichbare Sammellayouts, Migration verdeckter Alt-Fundorte mit Guthaben-/ID-Erhalt und stabiler Speicherung, Trainingssperre, Eckfahnen, Lampen, Torwände, Kreide-Erreichbarkeit, GUI-Interaktionen, Pfand-Engine/-Integration, 1000 Regalsortier-Aufstellungen und Font-Glyphen bestanden. Vollständiges Stadion im Browser als Gesamtansicht geprüft. Kein physischer iPhone-/Safari-Test.

## Test 0.54 - Neue GUI-Texturen, Eckfahnen und vollstaendige Sammelphase

Alle fuenf gelieferten PNGs unveraendert eingebunden: helle Uwe-Sprechblase mit dunkler Schrift und separatem linkem Zipfel; Goldmuenze im zentralen Geldstand; 16x16-Pfeil (Vorlage zeigt nach oben) zum naechsten Fundstueck des aktuellen Gebiets; vier 48x128-Eckfahnen mit Stangenfuss als Anker in halber Groesse an den Spielfeldecken. Pfeil nur beim freien Spielen, draussen und mit Abstand zum Fund. Neue Vorschau unter Menue > GUI ansehen. Asset-/Seitenversion 0.54.

Training erst nach allen Sammelgegenstaenden in allen drei Aussenbereichen: Materialaufnahme, Ablage, Aufbau und Trainingsstart verwenden dieselbe Vollstaendigkeitspruefung. Der bisherige Ausdruck items.length>0 war die Ursache der zu fruehen Freischaltung. Bestehende Lieferungen und Aufbauten werden beim Laden erhalten, bleiben bis zur vollstaendigen Sammlung gesperrt.

Pruefung: Syntax, World-Integration mit allen unvollstaendigen Sammelstaenden, direkten gesperrten Trainingsaktionen, erhaltenem fruehem Aufbau, Pfeilrichtung und Dialogsperre, vier gezeichneten Eckfahnen; Galerieinteraktionen, Pfand-Engine/-Integration und 1000 Regalsortier-Aufstellungen bestanden. Gerenderte Uwe-/HUD-Pruefansicht in Edge Headless bei 956x440: Welt ausserhalb der kompakten Sprechblase sichtbar, dunkler Text lesbar, Zipfel angeschlossen und echte Muenze sichtbar. Kein physischer iPhone-Test.

## Test 0.53 - Uwe-CSS-Ursache beseitigt und Stadion-Geometrie nach Skizze

Uwe aus den gemeinsamen Hauptpanel- und Backdrop-Selektoren entfernt. Die vorherige Ausnahme verlor durch die hoehere Spezifitaet des gemeinsamen :is()-Selektors mit header #stats. Der offene Dialog setzt Hintergrund, Hintergrundbild, Rahmenbild und Schatten jetzt explizit auf transparent/keine; nur der kleine Textkasten unten behaelt vorerst den vorhandenen Panelrahmen. Gezeichneter CSS-Zipfel entfernt. Kein neuer provisorischer Dreiecks-Suchpfeil; Minimap-Fundhinweise bleiben. Konkrete fehlende Grafiken in NEXT-TEXTURES.md statt weitere Ersatzformen.

Unteres Tor um 23 Weltpixel nach oben (rund 50 sichtbare Pixel bei Desktop-Skalierung). Hintere Netzkollision passend auf y777 verschoben; Torvorderseite bleibt an der Endlinie begehbar. Vier Flutlichter stehen seitlich ausserhalb des Spielfeldes bei 175/350, 730/350, 175/630 und 730/630. Spielfeldecken fuer gelieferte Eckfahnen freigehalten.

Stadionzugang vollstaendig auf x640 abgestimmt: Weg x608..671 von y0 bis159, Eintritt 640/144, Rueckwegmarker 640/105 und obere automatische Rueckkehr prueft x640. Der Weg endet vor der weissen Spielfeldlinie und laeuft nicht mehr durch das obere Tor. Alter mittiger Weg entfernt. Bestehende alte Eintrittspositionen werden einmalig uebernommen; Revision 53 gespeichert.

Pruefung: Syntax, World-Integration mit Geld-/Spielstandserhalt, zufaelligen erreichbaren Fundorten, durchgaengigem neuen Hin-/Rueckweg, Schnee am alten Weg, Lampen ausserhalb der Spielfeldseiten, Torwanden, Kreide-Erreichbarkeit und Wagen-Tiefe. Regression verhindert Uwe im gemeinsamen Panel-Selektor. Pfand-/Generator-/Galerietests und 1000 Regalsortier-Aufstellungen bestanden. Kein nativer Browser-Sichttest oder physischer Handytest.

## Test 0.52 - Kompaktes HUD, neue Fundorte, Geldbalance und Stadion-Korrekturen

HUD: Spielname/Version aus dem Spielfeld entfernt (Version im Menue). Taler oben zentriert mit vorlaeufigem Muenzsymbol. Aufgaben standardmaessig eingeklappt, per Aufgabe aufrufbar. Kleine Minimap mit kontrastreichen Fundmarkierungen ausschliesslich in erkundeten Zellen. Dezenter Pfeil von der tatsaechlichen Spielerposition zum naechsten Fund des aktuellen Gebiets. Aufsammeln als eigener Klick-/Touchbutton und E; Sammelaktionen auch bei direktem Antippen ohne Haltezeit. Aktionsbuttons ohne erreichbares Ziel verborgen. Uwe-Dialoghintergrund wieder transparent: Rahmen nur an der Sprechblase, kleinere Figur und untere Anordnung.

Materialsortieren: obere Titel-/Fortschrittsleiste entfernt, Regale nutzen fast die gesamte Hoehe, Restzuege bleiben unten. Nur Verlassen und Hinweis sichtbar; Undo/Neustart nicht mehr angeboten. Pfandspiel ebenfalls ohne sichtbares Undo/Neustart, Zielkisten und Abgabehinweise vergroessert. Ueberspringbare Minispiel-Tutorials als naechsten Schritt festgehalten.

Neue Partien: zwei bis vier zufaellig gewaehlte Gegenstaende pro Gebiet. Auswahl aus begehbaren, vom Eingang erreichbaren Positionen; getrennte Fundorte; Torbereiche aus der Fundauswahl ausgenommen. Layout im Spielstand gespeichert, Neuladen verteilt nichts neu. Alte laufende Partien behalten ihre Fundorte/IDs. Alle Sammel-/Restaurierungsgates auf variable Gesamtzahl umgestellt.

Geld / Reihenfolge: Training bereits draussen nach erstem Fund verfuegbar; erste drei Treffer +60 Taler, weitere Dreier-Runden +15. Container-Restaurierung erfordert Trainingsabschluss und 70 Taler. Sammelbelohnung insgesamt 20, Sortieren 15, Pfand 25; Heizung 35, Kiosk 20, Tribuene/Flutlicht 25, optionale Deko 10. Uwe und Aufgabenhinweise angepasst. Neue Pflicht-Story benoetigt normalerweise ein bis zwei weitere Trainingsrunden. Bestehende Kasse beim Migrieren exakt uebernommen; fertige Ausbauten bleiben erhalten. Details und spaetere Computerstation-Abgrenzung in ECONOMY.md.

Stadion: Einstieg rechts neben dem oberen Tor bei 640/144. Beide Tore mit seitlichen Pfosten-/Netz- und Rueckwandkollisionen, Vorderseite begehbar. Unteres Tor auf der aeusseren Seite der Endlinie angeordnet. Kreidewagen als eigener Tiefenakteur mit Richtungsversatz; bei Fahrt nach oben hinter der Figur, nach unten davor.

Pruefung: Syntax von game.js/world-items.js. Neue World-Integration: zufaellige und sichere 2–4 Fundorte je Gebiet, zusaetzlich 12 deterministische Layouts; Neuladen erhaelt Positionen. Vollstaendige Geldbilanz bis zu den letzten Pflichtausbauten mit zwei Trainingswiederholungen, alte Talerbestaende, Button-Aufnahme ohne Hold, Aufgabenumschaltung, sicherer Stadion-Einstieg, Torwande und Kreidewagen-Zeichenreihenfolge. Alle Kreide-Stuetzpunkte haben trotz Tor-Kollision einen begehbaren Punkt innerhalb Malreichweite. Pfand-, Generator-, Galerie- und die 1000 Regalsortier-Tests bestanden. Kein nativer Browser-Sichttest oder physischer iPhone-Test.

## Test 0.51 - Gemeinsames GUI und Pruefansicht

Elf gelieferte GUI-PNGs aus assets/gui/ unveraendert uebernommen. Alle Sollgroessen passen; progress_fill.png ist 16x10 statt 16x8 und wird proportional dargestellt. Gemeinsame nachgelagerte gui.css verwendet feste Randabschnitte fuer Haupt-/Innenfelder, rote und dunkle Buttons samt gedrueckten Varianten, Slotfelder und Fortschrittsbalken. Originalfarben erhalten; Fokus, Hover und deaktivierte Zustaende im Code. Vorhandener Auswahlrahmen wiederverwendet.

Haupt-HUD, Pausenmenue, Uwe/Album/Fundstueck, normale Aktionen und wiederkehrende Minispiel-Controls verwenden den gemeinsamen Stil. Spielbezogene Kiosk-Klickzonen, Naegel und grafische Szenen bleiben geometrisch eigenstaendig. Texturierte Slotfelder im Pfandraster und auf freien Regalplaetzen; gefuellte Regalflaechen bleiben ohne zusaetzliche Slotkaesten. Balken bei Reparatur und Generator. Touch-Joystick auf 128 Pixel mit mittigem 48-Pixel-Knopf angepasst; Steuerungsanker von 56 auf 64 korrigiert, Bewegungslogik erhalten. Reparaturjoystick ebenfalls mit beiden gelieferten Grafiken.

Neuer Menuepunkt GUI ansehen: gross/klein skalierte Rahmen, normale/gedrueckte/deaktivierte Buttons, Auswahlfelder, Balkenregler 0..100 und ziehbarer Joystick auch am PC. ESC/Zurueck fuehrt ins Pausenmenue. Kein Einfluss auf den Storyfortschritt. Fundstellen pro Datei in GUI-TEST.md.

Pruefung: Syntax von game.js und gui.js; Galerie-Interaktionen fuer Oeffnen, Schliessen/ESC, Balkenwerte, Auswahl und Joystick-Drag/Reset. Pfandengine, Generator und kompletter Pfand-UI-Ablauf inklusive einmaliger Belohnung, Save/Restore, Pausieren und Wegsuche bestanden. 1000 Regalsortier-Aufstellungen bestanden. PNGs visuell inspiziert. CSS-Skalierung und reale Ansichten muessen zusaetzlich im Browser geprueft werden.

## Test 0.50 - Echte Flaschentexturen und Kisten naeher an der Tuer

Alle acht beer_1..4.png und soft_1..4.png aus dem Desktop-Quellordner minigames/deposit/ uebernommen. Tatsachenpruefung: Biergrafiken 48x96, Softdrinks 32x96. Originalgrafiken unveraendert; Darstellung proportional per contain. UI waehlt pro Material und Level den passenden Sprite, einschliesslich Drag-Bild. Bisherige Platzhalterflasche und kuenstliche Sepia-Einfaerbung fuer Softdrinks entfernt. Vorhandene Staende referenzieren weiterhin Farbe/Level, daher keine Spielstandaenderung.

Alle elf Weltstapel 28 Weltpixel weiter nach unten: hintere Reihe y420, vordere y466 nahe an der vorderen Wand/Tuer. Hoehen und Anzahl bleiben erhalten. Kollision und Tiefensortierung folgen denselben Koordinaten.

Pruefung: Syntax von game.js und deposit-ui.js. Bestehende Engine-/Generatortests bestanden. Vollstaendiger UI-Abschluss prueft fuer beide Reihen bei jedem erzeugten Level den richtigen Bildpfad. Speicherstaende, Pause/Fortsetzen und einmalige Belohnung weiterhin geprueft. Wegsuche um die verschobenen Stapel zu beiden Ausgaengen und den Materialregalen bestanden. Acht PNGs visuell inspiziert. Kein nativer Browser-Sichttest oder physischer Handytest.

GUI-Wunsch vorgemerkt: Nach Abschluss des Pfandspiels gesamtes GUI vereinheitlichen und eine Referenz fuer neue Minispiele festlegen. Arbeitsumfang in GUI-PLAN.md beschrieben; in diesem Update keine unabgestimmte Neugestaltung aller Oberflaechen.

## Test 0.49 - Vier Pfandlevel, automatischer Ladegenerator und dichteres Kistenlager

Pfand-Maximallevel auf 4 reduziert, Ziel bleibt sechs Flaschen pro Kistenfarbe. Snapshotversion v2 mit gespeicherter Ladung und naechster Farbe. v1-Spielstaende werden ohne Zuruecksetzen der Kistenzaehler uebernommen; Level-5-Flaschen werden auf Level 4 gesetzt und die Materialbilanz neu berechnet. Gewonnene Altstaende bleiben erledigt.

Ein gemeinsamer Generator ersetzt die zwei direkten Spawnbuttons: vier Sekunden pro Ladung, jeder Klick plus 25 Prozent. Naechste Farbe zufaellig aus den noch benoetigten Reihen, Vorschau am Button. Volle Ladung bleibt bei vollem Raster erhalten und wird nach Freimachen eines Platzes genutzt. Erzeugung pausiert ausserhalb des offenen Dialogs, bei verborgenem Tab, Fensterfokusverlust und waehrend Drag. Engine vermeidet ueberfluessige Produktion oberhalb von 48 Grundflaschen je Farbe. Rueckgaengig einer Erzeugung setzt die Ladung nicht auf sofort erneut ausloesende 100 Prozent.

Kistenlager: sechs gruene und fuenf gelbe Stapel in den unteren linken/rechten Ecken; gemischte Stapelhoehen mit sechs Viererstapeln, insgesamt 37 Kisten. Vorhandene Texturen, Kollision und Tiefensortierung werden weiterverwendet. Der mittige Weg zwischen Eingang, Interaktionspunkt und Regalen sowie beide Ausgaenge bleiben erreichbar.

Pruefung: Syntax; komplette Engine- und UI-Runde mit vier Leveln und zwoelf Einlagerungen; 96 benoetigte Grundflaschen, Mengenbilanz, Undo, Save/Restore, falsche Kiste und volles Raster. Generator nach vier Klicks und vier Sekunden, automatische Erzeugung ueber den echten Spielframe, kein Fortschritt bei verstecktem Tab/geschlossenem Dialog, Ladehaltung bei vollem Feld, Wiederherstellung und Migration alter Level-5-/Gewinnstaende getestet. Wegsuche um elf Stapel zu beiden Ausgaengen und Regalen bestanden. Bestehende 1000 Sortierpuzzles bestanden. Kein nativer Browser-Sichttest oder physischer Handytest.

## Test 0.48 - Schnee im Containerhof und erstes Pfand-Merge-Spiel

Containerhof anhand der roten Markierungen reduziert: Garage 48 Weltpixel nach rechts, Trainingsmaterial und Ballsack ebenfalls mitversetzt. Pflaster konzentriert sich auf den Garagenvorplatz, einen verbindenden Weg vor dem Container und die beiden Tuerschwellen. Zwischenraum zwischen den Gebaeuden, Flaeche mittig vor dem Container, unterer linker Hof und rechter Rand wieder Schnee. Rechts Richtung Training und mittig Richtung Stadion bleiben die Wege angeschlossen; Gebaeudekollisionen folgen GARAGE.

Vier gruene/gelbe Kistenstapel mit insgesamt zehn Kisten stehen im Materialraum. Sie verwenden die vorhandenen 0- bis 6-Flaschen-Bilder fuer leere Rueckgabeflaschen. Untere Kisten sind vor Abschluss leer, obere zeigen den jeweiligen Fortschritt; nach Abschluss volle Stapel. Fussabdruckkollisionen und Tiefensortierung verhindern Durchlaufen und falsche Ueberdeckung. Beide Ausgaenge und der zentrale Weg zu den Materialregalen bleiben erreichbar.

Pfandspiel ersetzt das bisherige direkte Einlagern per Halteaktion. 5x5-Raster, zwei Generatoren fuer Bier (gruen) und Softdrinks (gelb), je Level 1 bis 5. Nur gleiche Farbe und gleiche Stufe verschmelzen. Leere Rasterplaetze erlauben Verschieben, Level 5 laesst sich in die passende Sechserkiste ziehen oder per Antippen einlagern. Ziel: sechs Flaschen pro Farbe; Fortschritt wird bei jeder Aktion gespeichert, Welt und Uwe pausieren. Rueckgaengig und Neustart verfuegbar. Abschluss setzt das bisherige garage-Flag und damit einmalig die bisherigen 40 Taler, Wiederholungen zahlen nicht erneut. Alte abgeschlossene Pfandaufgaben bleiben erledigt.

Noch grafischer Prototyp: vorhandene leere Flaschengrafik mit farbiger Level-Plakette. Zehn eigene Flaschenbilder sind in PFAND-TEXTURES.md mit Motiven und Groessen angefragt. Level 5 erfordert insgesamt 192 Erzeugungen, 180 Verschmelzungen und zwoelf Einlagerungen; Level 4 wird als kuerzere Alternative dokumentiert, aber nicht eigenmaechtig eingesetzt.

Pruefung: Syntax von game.js, deposit-engine.js und deposit-ui.js. Enginepruefung von Level 1 bis 5, getrennter Farben, Mengenbilanz, vollem Raster, falscher Kiste, Undo, Save/Restore und allen zwoelf Einlagerungen. Integration im DOM-/Canvas-Testgeruest: vollstaendiger UI-Ablauf, Pause/Fortsetzen, +40-Taler-Abschluss, Wiederholung ohne Aberkennung, Speicherung und wiederhergestellter Abschluss, Stapelkollisionen, Wegsuche zu beiden Ausgaengen und Materialregalen, erwartete Schnee-/Pflasterzellen und Garageposition. Bestehende 1000 Sortierpuzzle-Aufstellungen bestanden. Kein nativer Browser-Sichttest oder physischer Handytest.

## Test 0.47 - Handschuhe, Leibchen, Auswahlrahmen und untere Zuganzeige

Drei neue Dateien aus dem Desktop-Quellordner unveraendert uebernommen: minigames/material-sort/goalkeeper_gloves.png und camisole.png (je 64x64), slot_selected.png (16x16). Die bestehenden vier Materialien bleiben Referenzen auf props. Die Auswahlgrafik wird fuer gewaehlte Gegenstaende und den Hinweis-Zielplatz verwendet.

Sechs Sorten statt vier; Mengen 9 Baelle, 9 Trikots, je 6 rote/gelbe Huetchen, Handschuhpaare und rote Leibchen. Weiterhin 42 Gegenstaende, 14 Dreiergruppen, drei freie Einzelplaetze, berechnete Loesung plus drei Reservezuege. Snapshotversion v4. Offene aeltere Runden werden beim Oeffnen ersetzt, abgeschlossene v1/v2/v3-Storyaufgaben bleiben erhalten.

Im Minispiel: Regalgruppe am oberen Rand des Inhalts ausgerichtet. Eigenes unteres Feld fuer die groessere Restzuganzeige; Fortschritt bleibt oben. Regalhoehe passt sich an den zusaetzlichen Platzbedarf der unteren Anzeige an, Seitenverhaeltnis bleibt erhalten. Slotflaechen mitsamt ihren Items in den ersten vier Ebenen um drei, in der untersten Ebene um vier Quellpixel abgesenkt, um die Auflage an der Vorderseite der Regalboeden zu treffen. Ziehbilder behalten ihre bisherige gemessene Groesse. Auswahl und Droppositionen verwenden dieselben abgesenkten Slotflaechen.

Pruefung: 1000 dichte Startaufstellungen mit sechs Sorten, exakten Mengen, drei verteilten Luecken und 14 Gruppen innerhalb ihres Budgets geloest (24 bis 37 berechnete Loesungszuege plus drei Reserve). Undo, Verlust, Speicherung, alte v1/v2/v3-Abschluesse sowie konstante Zufallsquellen bestanden. Syntax von game.js, goods-sort-engine.js und goods-sort-ui.js geprueft. Neue PNGs visuell inspiziert; kein vollstaendiger Browser-Sichttest.

## Test 0.46 - Gelieferte Sortiergrafiken und gemeinsame Props

Hintergrund (320x180) und leeres Fuenf-Ebenen-Regal (64x128) aus dem Desktop-Quellordner unveraendert uebernommen. Hintergrund fuellt die Spielansicht ohne Kachelung. Drei proportionale Regalgrafiken ersetzen die provisorischen CSS-Regale; Slotflaechen auf die realen Boeden der Grafik ausgerichtet. Container nutzt dieselbe Regalgrafik mit fuenf Ebenen, unverzerrt als 58x116 bei y77 (Unterkante y193 statt y205 in 0.45); Ueberschrift und Beschriftung dazu versetzt. Ball, Trikot und Huetchen referenzieren dieselben props-Dateien wie die Welt, keine doppelten Minispiel-Itemdateien.

Die grosse Material-Gitterkiste wird aus dem Sortierpuzzle entfernt. Vorerst vier Sorten mit Mengen 12/12/9/9, weiterhin 42 Gegenstaende, 14 Dreiergruppen und drei freie Plaetze. Neue Snapshotversion v3; unfertige alte v1/v2-Puzzles werden beim Oeffnen durch eine neue Runde ersetzt. Gewonnene Altstaende und Story-Abschluss bleiben lesbar. Die neue 96x96-Gitterkiste in der Welt wird unverzerrt als 44x44 mit passendem Fussanker dargestellt. Optionale fuenfte Sorte: ein Paar Torwarthandschuhe; Zeichenauftrag und Ablage in SORTING-TEXTURES.md aktualisiert.

Pruefung: 1000 dichte Startaufstellungen mit exakten Mengen, drei verteilten Luecken und 14 Gruppen innerhalb ihres Budgets geloest (20 bis 35 berechnete Loesungszuege plus drei Reserve). Undo, Verlust, Speicherung, alte v1- und v2-Abschluesse sowie konstante Zufallsquellen bestanden. Neue Runden enthalten keinen Kistenindex. Syntax von game.js, goods-sort-engine.js und goods-sort-ui.js geprueft. Die gelieferten Texturen visuell inspiziert; kein vollstaendiger Browser-Sichttest.

## Test 0.45 - Dichteres Sortierpuzzle und Container-Massstab

Figur im Container gegenueber 0.44 um weitere 4 Prozent groesser (1,1232 gegenueber draussen). Beide Bodenmuster gegenueber 0.44 um 50 Prozent vergroessert; Weltmasse und Laufwege bleiben gleich. Regale, Sitzbank, Tisch mit Album, Wandsouvenir, Fenster und Dekostapel jeweils acht Weltpixel weiter nach oben. Kuehlschrank nochmals zehn Prozent kleiner; Computer gleich breit, drei Weltpixel tiefer relativ zur bisherigen Auflageformel. Schatten und Kollisionen nutzen weiterhin dieselben Layoutdaten.

Neue Sortierrunden: 42 Gegenstaende auf 45 Plaetzen. Nur drei freie Einzelplaetze, in drei unterschiedlichen Faechern; kein ganzes Fach startet leer und keine fertige Dreiergruppe wird vorgegeben. Bälle/Trikots/rote und gelbe Huetchen je neun, Materialkisten sechs: insgesamt 14 Dreiergruppen. Startaufstellungen werden ueber alle Regale gemischt. Zugbudget: berechnete gueltige Loesung plus drei Reservezuege. Keine automatischen Vier-Sekunden-Hinweise mehr; Hinweis bleibt manuell verfuegbar. Unfertige alte v1-Puzzles starten beim Oeffnen mit einer neuen dichten Runde. Bereits erledigte Story-Aufgaben und ihre einmalige Belohnung bleiben erhalten; alte abgeschlossene Runden sind weiterhin lesbar.

Pruefung: 1000 deterministische neue Aufstellungen mit genau drei verteilten Luecken, exakten Mengen, ohne fertige Dreiergruppe und ohne leere Faecher. Alle innerhalb ihres Budgets geloest (berechnete Loesungen 23 bis 36 Zuege; Budget 26 bis 39). Ungueltige Zuege, Undo, Save/Restore, Zugverbrauch/Verlust, Rueckgaengig nach Verlust, alte gewonnene Spielstaende sowie konstante Zufallsquellen bestanden. Syntax von game.js, goods-sort-engine.js und goods-sort-ui.js geprueft. Kein vollstaendiger Browser-Sichttest.

Zeichenauftrag fuer ein einheitliches Materialspiel: SORTING-TEXTURES.md mit Hintergrund, leerem Fuenf-Ebenen-Regal, fuenf Gegenstandssprites und optionalem Auswahlrahmen. Vorhandene Grafiken bleiben bis zur Lieferung verwendbar.

## Veroeffentlichung 0.44

Die bisher als Entwurf vorbereiteten Container- und Sortierspielaenderungen werden auf GitHub Pages veroeffentlicht. Computertextur (64x48), Kuehlschrank und Heizung unveraendert aus dem freigegebenen Desktop-Quellordner uebernommen. Der Computer sitzt mit gleicher Zeichenbreite auf dem Kuehlschrank und teilt dessen Verdeckungstiefe. Syntax- und Sortierlogiktests nach Integration bestanden. Ein vollstaendiger Browser-Sichttest steht weiter aus.

Arbeitsweise: Der Nutzer hat ausdruecklich autorisiert, neue Versionen kuenftig direkt fuer den Browsertest auf GitHub Pages zu veroeffentlichen. Texturen weiterhin aus C:\Users\strik\Desktop\1x\Advent 2026 FC Lachendorf\4. Advent - Minispiel Browser lesen.

## Test 0.44 - Container-Anordnung und begrenztes Sortierpuzzle

Entwurf auf Basis 0.43: Regale, Sitzbank und Wandsouvenir hoeher angeordnet; hintere Wand bis y45 erhoeht, Bodenanschluss unveraendert. Heizung in beiden Abmessungen halbiert, Kuehlschrank um 25 Prozent verkleinert, Fenster hoeher. Dekostapel links neben der Bank; Schatten und Kollisionskoordinaten verwenden dieselben Layoutdaten.

Ein gemeinsamer Sortierpunkt vor den Regalen. Drei Regale mit je fuenf Dreierfaechern, weiterhin 30 Gegenstaende / zehn aufloesbare Dreiergruppen. Fuenf leere Pufferfaecher. Eigene CSS-Regalboeden entsprechen allen fuenf Ebenen. Ziehbild uebernimmt die gemessenen Abmessungen des angezeigten Gegenstands; das Ursprungsbild ist beim Ziehen verborgen. Aufgeloeste Faecher zeigen einen kurzen Haken/Lichtimpuls. Das Zugbudget entspricht einer berechneten gueltigen Loesung plus zehn Reservezügen. Nach Verbrauch sind weitere Zuege gesperrt; Rueckgaengig und Neustart bleiben moeglich. Gespeicherte 0.43-Runden werden um leere Faecher erweitert. Budget und verbleibende Zuege bleiben gespeichert.

Explizit gewuenschtes Ruckeln beim Nagelziehen wird auch bei systemweit reduzierter Bewegung aktiviert; die bisherige Abfrage konnte es auf dem Desktop abschalten.

Pruefung: Syntaxpruefung game.js und goods-sort-ui.js; 150 deterministische Startaufstellungen mit Mengenbilanz, Loesbarkeit, ungueltigen Zuegen, Rueckgaengig und Speicherung bestanden. Weitere 150 Budget-Loesungen, Zuglimit/Erschoepfung, Speichern eines verlorenen Spiels, Rueckgaengig nach Verlust und Migration alter Runden bestanden. Kein Browser-Sichttest oder vollstaendiger Integrationstest in dieser Umgebung; daher als Entwurf bereitgestellt.

Offen: Die neue separate Computertextur liegt noch nicht im Repository. Vorhanden ist nur assets/props/computer_table.png; diese wird nicht als Ersatz eingebaut. Computer-Aufstellung und finale optische Abnahme folgen mit der richtigen Datei.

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

- Beide Winterbäume und alle drei Buschvarianten in allen drei Außenbereichen eingebaut. Größen und Seitenverhältnisse bleiben erhalten; getrennte Bodenanker berücksichtigen 64×64, 96×96 und 96×64 bei den Büschen.
- Vegetation wird nach Bodentiefe mit der Figur und den Schneehaufen sortiert. Stamm- und Buschbasen blockieren, die oberen Pflanzenteile verdecken die Figur dahinter.
- Platzhalterbäume ersetzt. Pflanzen erscheinen auf der Minimap nur innerhalb bereits erkundeter Bereiche.
- Schneefall als dauerhafte Einzelpartikel mit zufälligen Startpositionen, Fallgeschwindigkeiten, seitlichen Driften, Schwingungen, Größen und Transparenzen. Sanft wechselnder Wind; kein geometrisches Reihenmuster und kein Zufallsflackern pro Bild.
- Alle Fundstücke und Bereichsübergänge bleiben erreichbar. Fortschritt und erkundete Bereiche bleiben gespeichert.

## Test 0.12

- Sichtbares Reinigungsziel 100 %, intern weiterhin 93 % als Toleranz. Die Anzeige ist auf den toleranten Abschluss normiert; beim Abschluss werden verbleibende Schmutzpixel vollständig entfernt und 100 % bestätigt.
- Kontinuierliches, stärkeres Fensterwackeln bei Kreisbewegungen statt wiederholt neugestarteter CSS-Animation. Die Bewegung wächst mit der Zugspannung und klingt kurz aus. Reduzierte Bewegung bleibt berücksichtigt.
- Seitliche Gebäudekollisionen an den sichtbaren Wandkanten ausgerichtet: Garage ab Quellpixel 18 bis 174, Container ab 17 bis 272; kleiner Fußradius statt breiter zusätzlicher Randzone. Dachüberstände bestimmen die seitliche Wandkollision nicht.
- Aufgaben, Wege, Überdeckung der Schneehaufen und Speichern bleiben erhalten.

## Test 0.11

- Reinigungsschwelle 93 %. Wischmaske aus den tatsächlich sichtbaren Pixeln von cloth.png; transparente Ränder reinigen nicht. Lappen größer, weiterhin eckige Wischspuren.
- Nagelpositionen nach den Markierungen korrigiert. Hintere Nägel von Anfang an sichtbar, aber erst nach dem vorderen Brett greifbar. Richtige Zeichenebenen verdecken überlagerte Nägel natürlich.
- Hammer rechts gespiegelt und aus der Fensterbeschneidung genommen. Nagel und Hammer heben sich zusammen, mit größerer Hebelbewegung.
- Ungefähr 2,5 Umdrehungen pro Nagel. Zeitbegrenzte Fortschrittsrate erlaubt keinen sofortigen Abschluss durch schnelle Fingerkreise; bei maximalem Tempo sind mindestens etwa drei Sekunden aktive Bewegung erforderlich.
- Schneehaufen: feste Bodenfläche mit Tiefensortierung statt Kollision an der gesamten sichtbaren Höhe. Die Figur wird hinter den Haufen verdeckt und davor wieder vollständig gezeichnet. Alle Türen und Fundstücke bleiben erreichbar.
- Bestehende abgeschlossene Aufgaben bleiben gespeichert.

## Test 0.10

- Fensterreparatur als große Nahansicht ohne Dialogkasten; Spiel-HUD währenddessen ausgeblendet. Nägel an den dunklen Endstellen der Bretter, Hammer hinter den Nagelköpfen und an die Fenstergröße angepasst.
- Echte Lappentextur aus props/cloth.png. Kantiges Putzen in Originalpixel-Blöcken, 89 % einzigartige Fläche als Abschluss. Keine runden Wischkanten.
- Alle vier Schaufel-Laufbilder eingebaut. Gleichbleibender Körpermaßstab und Fußanker; nur das hintere Standbild hat eine 68-Pixel-Zeichenfläche.
- Alle fünf gelieferten Schneeflockenvarianten werden draußen mit unterschiedlicher Größe und Bewegung gezeichnet. Transparente Ränder werden beim Zeichnen ausgespart; reduzierte Bewegung bleibt berücksichtigt.
- Schneekollisionen erfassen die gesamte sichtbare Höhe der Haufen statt nur deren unteren Bereich. Nordseitige Annäherung und Karten-Erreichbarkeit geprüft.
- Keine weiteren Texturen erforderlich, bevor diese Änderungen auf dem Handy erprobt sind. Kreidewagen, Aufstellfigur und Stangen bleiben für spätere, noch nicht umgesetzte Aufgaben vorgesehen.

## Test 0.9

- Originale Fensterebenen: zwei Nägel pro Brett, vorderes Brett zuerst. Anschließend Fenster mit Finger oder Maus reinigen; 78 % einzigartige Fläche reichen. Wiederholtes Wischen derselben Stelle zählt nicht mehrfach.
- Gezogene Nägel, fertige Fenster und beide einzeln freigeschaufelten Eingänge werden gespeichert. Unfertige Wischflächen starten beim Wiederöffnen neu.
- Schaufel am Geräteraum aufnehmen und ablegen.
- Alle Schneehaufen blockieren an ihrer Bodenfläche. Fundstücke und Übergänge bleiben erreichbar; neue Hindernisse verschieben überlappende alte Spielerpositionen sicher an den Start.
- Alte restaurierte Container bleiben fertig. Alte gemeinsame Schneeräum-Abschlüsse bleiben als beide freie Türen erhalten.
- Freies Schippen anderer Schneehaufen bleibt offen.

## Test 0.8

- Weltansicht um 10 % vergrößert; Figur und Umgebung wachsen gemeinsam.
- Garage 384×192 Weltpixel, Container 360×240; sichtbare Gebäudehöhen ähnlich, ohne das Seitenverhältnis zu verzerren. Hofpositionen und Kollisionen angepasst.
- 90 deutlichere Schneepartikel statt 45; reduzierte Bewegung bleibt berücksichtigt.
- Einmalige Fensterreparatur: drei Nägel auswählen und je eine volle Kreisbewegung; Knopf als Alternative. Leichtes Wackeln nur bei erlaubter Bewegung.
- Einmaliges Räumen der Container-Eingänge: Schaufel zuerst aufnehmen; drei Haufen mit Wischgesten entfernen, Enter als Alternative.
- Beide Vorbereitungen plus sechs Fundstücke und 40 Materialtaler sind Voraussetzung für die Restaurierung über den fiktiven Jörg-Anruf im Spiel. Kein echter Anruf.
- Danach 20 Taler für Weihnachtsdekoration mit vorhandener neuer Textur.
- Erledigte Reparaturen werden gespeichert; bereits restaurierte alte Spielstände bleiben fertig. Abgebrochene Teilversuche starten neu und kosten keine Taler.
- Freies Schippen anderer Haufen und Wegblockaden zwischen Sektionen sind noch offen. Minispielgrafiken zunächst Platzhalter.

## 0.7: Original buildings and shovel poses

Buildings preserve aspect ratio: container 288x192, garage 192x96. Shovel poses use uniform pixel scale and a body pivot of x=32; the back pose has four additional pixels on the right. No shovel walk frames required yet. Free shovel pickup in the courtyard. Deposit action and crates moved into the container material room; garage is the equipment room. Snow clearing remains a following step.

# Testversion 0.6 Ã¢â‚¬â€œ 26. November 2026

## Neu in 0.6

- Drei getrennte AuÃƒÅ¸enbereiche von je 960Ãƒâ€”704 Weltpixeln: Containerhof als Ausgangspunkt, Trainingsfeld rechts, Spieltag unten. Automatische ÃƒÅ“bergÃƒÂ¤nge an den markierten Wegenden, alternativ ÃƒÂ¼ber die Aktionstaste. Ankunftspunkte verhindern sofortiges ZurÃƒÂ¼ckspringen.
- Minimap rechts oben mit Figur, Wegen, GebÃƒÂ¤uden, ÃƒÅ“bergÃƒÂ¤ngen und FundstÃƒÂ¼cken. Nicht erkundete Kacheln werden verdeckt; Erkundung wird getrennt pro AuÃƒÅ¸enbereich und Innenraum gespeichert.
- Sechs bisherige FundstÃƒÂ¼cke liegen auf die drei Bereiche verteilt. Bereichsbezogene Aufgabenhinweise unterstÃƒÂ¼tzen die Orientierung. Drei optionale MÃƒÂ¼llbeutel bringen je einmalig 5 Taler.
- Drei Schneehaufenvarianten integriert. Schneefall mischt kleine Pixel und einfache Kreuzflocken; echte Partikelgrafiken bleiben optional. Noch keine aktive SchneerÃƒÂ¤umfunktion.
- Sammelheft auf dem Tisch im Treffpunkt: 25 vorhandene Karten aus FCLachendorf/FCLachendorf-Sammelheft, zwei pro Ansicht auf 13 Seiten. Originalbilder werden erst beim Ãƒâ€“ffnen bzw. BlÃƒÂ¤ttern geladen. Das Spiel pausiert wÃƒÂ¤hrend der Ansicht. Kleine Wanddekoration mit dem vom Nutzer genannten FundstÃƒÂ¼ck.
- Alte SpielstÃƒÂ¤nde behalten Aufgaben, Tragegegenstand und Ausbauten. Alte Positionen passen nicht zur neuen Geometrie und starten deshalb im Containerhof. Neue Positionen und Erkundung bleiben erhalten.
- FlÃƒÂ¤chen fÃƒÂ¼r Verkaufsstand/Zuschauer sind vorgesehen; diese Ausbauten sind noch nicht spielbar. Echte Mannschaftsbilder stehen noch aus.

PrÃƒÂ¼fung: Gates in beide Richtungen, ungÃƒÂ¼ltige ÃƒÅ“bergÃƒÂ¤nge, Erkundungsmaske/Speicherstand, Migration, einmalige MÃƒÂ¼llbelohnung, Album-Paginierung und Bewegungspause. BrowserprÃƒÂ¼fung bei 844Ãƒâ€”390 fÃƒÂ¼r beide AuÃƒÅ¸enÃƒÂ¼bergÃƒÂ¤nge, Innenraum und Originalkarten.

## Aktuell: 0.23

Innenraum mit eigener U-Bank hinten rechts, Tisch, erreichbaren Dekoboxen links und verdoppeltem BH rechts. Trikots vergroessert, Ablagen an echte Regalboeden angepasst. Heftbilder werden beim Betreten des Containers vorgeladen und decodiert; keine leeren Zwischenansichten beim Blaettern, Fehler bleiben wiederholbar. Sticker-Zoom entfernt; Seitentitel im oberen Feld der neuen Seitentextur.

Visuelle Hilfe nach vier Sekunden Untatigkeit in den Minispielen; sie aendert niemals den Spielstand oder den Putzfortschritt. Eingabe blendet sie aus. Automatisierte Logikpruefungen bestanden; visuelle Handypruefung steht aus.

## Neu in 0.5

- Minecraftia fÃƒÂ¼r FlieÃƒÅ¸texte, RasterForge fÃƒÂ¼r ÃƒÅ“berschriften; beide WOFF2-Dateien lokal. Nunito bleibt als Fallback erhalten. Beide neuen Dateien enthalten ÃƒÂ¤ÃƒÂ¶ÃƒÂ¼Ãƒâ€žÃƒâ€“ÃƒÅ“ÃƒÅ¸, anhand ihrer cmap-Tabellen geprÃƒÂ¼ft.
- Das gelieferte Regal (48Ãƒâ€”64), zwei Pfandkisten und der Schneeschieber (je 64Ãƒâ€”64) sind integriert. GrÃƒÂ¶ÃƒÅ¸entabellen berÃƒÂ¼cksichtigen ihre tatsÃƒÂ¤chlichen DateimaÃƒÅ¸e und transparenten RÃƒÂ¤nder.
- Nach der Container-Renovierung kann im linken Materialraum sortiert werden: sechs Teile aufnehmen, zum passenden Regal tragen, durch Halten ablegen. Falsche Regale geben Feedback und behalten den Gegenstand in der Hand. Richtige Ablagen werden am Regal sichtbar. Einmaliger Abschlussbonus: 20 Taler.
- Teilfortschritt und getragener Gegenstand werden gespeichert. Alte SpielstÃƒÂ¤nde beginnen die neue optionale Aufgabe bei null; bestehende Upgrades bleiben erhalten.
- Schneeschieber zunÃƒÂ¤chst als sichtbares Werkzeug; noch keine aktive RÃƒÂ¤umfunktion. Die Pfandvarianten sind optische Varianten desselben Gegenstandstyps.

PrÃƒÂ¼fung: check-mobile.cjs prÃƒÂ¼ft zusÃƒÂ¤tzlich Tragen, falsche/richtige Ablage, Speicherstand und einmalige Belohnung. check-fonts.cjs prÃƒÂ¼ft die deutschen Glyphen direkt aus beiden WOFF2-Dateien.

## Korrekturen in 0.4

- Kameraziel: FuÃƒÅ¸punkt bei 60 % der BildschirmhÃƒÂ¶he, damit der sichtbare KÃƒÂ¶rper leicht unter der Mitte liegt. An KartenrÃƒÂ¤ndern wird die Kamera weiterhin begrenzt.
- Spieler um 5 % vergrÃƒÂ¶ÃƒÅ¸ert. Pro Gehbild ein gemessener FuÃƒÅ¸punkt (10Ã¢â‚¬â€œ14 Pixel transparenter Rand), gemeinsam mit passendem kleinerem Bodenschatten.
- GegenstÃƒÂ¤nde werden unabhÃƒÂ¤ngig von ihrer PNG-ZeichenflÃƒÂ¤che skaliert: FuÃƒÅ¸ball 10Ãƒâ€”10, Trikot 16Ãƒâ€”16, Kiste 56Ãƒâ€”28 Weltpixel. InteraktionsflÃƒÂ¤chen bleiben fÃƒÂ¼r Touch groÃƒÅ¸zÃƒÂ¼gig.
- Nunito lokal in assets/fonts, inklusive OFL-Lizenz. OberflÃƒÂ¤che und Canvas-Beschriftung verwenden dieselbe Schrift. Deutsche Glyphen in der tatsÃƒÂ¤chlichen Fontdatei geprÃƒÂ¼ft.
- JavaScript verwendet Unicode-Escapes, HTML Zeichenreferenzen. Frische Versionsparameter fÃƒÂ¼r JS und CSS verhindern das Wiederverwenden frÃƒÂ¼her beschÃƒÂ¤digter Beschriftungen.
- Noch kein zusÃƒÂ¤tzliches Minispiel. NÃƒÂ¤chste PrioritÃƒÂ¤t ist eine aktive Sortieraufgabe im Materialraum; ASSETS-NEXT.md enthÃƒÂ¤lt den kleinen Grafikbedarf.

## Funktioniert

- Acht vom Nutzer gelieferte PNGs: Stand/Gang fÃƒÂ¼r vorne, hinten, links, rechts.
- Frei platzierter Touchstick im linken Bildschirmdrittel. Ein zweiter Finger verschiebt ihn nicht.
- Direkte Halteinteraktionen auf nahen GegenstÃƒÂ¤nden, TÃƒÂ¼ren und Schildern. Fortschrittsring, Abbruch beim Loslassen, Wegziehen oder Weglaufen. Desktop zusÃƒÂ¤tzlich WASD/E.
- Winterkarte nach grober Referenz: Container/Garage oben, Hauptplatz sÃƒÂ¼dwestlich, TrainingsplÃƒÂ¤tze rechts. Zwei getrennte EingangstÃƒÂ¼ren. GrÃƒÂ¶ÃƒÅ¸erer begehbarer 2D-Innenraum.
- Dezenter Schneefall nur drauÃƒÅ¸en, bei reduzierter Bewegung deaktiviert.
- Einmaliger Pfandauftrag: +40 Taler. Rasenheizung: 40 Taler, Hauptplatz wird grÃƒÂ¼n. TrainingsflÃƒÂ¤chen bleiben verschneit.
- Alte 0.2-SpeicherstÃƒÂ¤nde werden ÃƒÂ¼bernommen. UngÃƒÂ¼ltige Positionen werden korrigiert. Kein Konto nÃƒÂ¶tig.
- Vollbild auf unterstÃƒÂ¼tzten Browsern; Home-Bildschirm-Metadaten und Manifest mit eigenen App-Icons. Keine Offline-Zusage und kein Service Worker, damit Testupdates nicht in alten Caches hÃƒÂ¤ngen.

## PrÃƒÂ¼fung

`node check-mobile.cjs`: Touchbereich, Pointer-Zuordnung, abgebrochene Halteaktionen, vollstÃƒÂ¤ndige Ausbaureihenfolge, doppelte Belohnungen, beide EingÃƒÂ¤nge, Speichern/Laden, Richtungswechsel, alte SpielstÃƒÂ¤nde, Manifest-Icons.

BrowserprÃƒÂ¼fung bei 844Ãƒâ€”390: Laden aller Grafiken, Bewegung, Gegenstand mit gehaltenem Mauszeiger einsammeln, MenÃƒÂ¼. Dies ersetzt keinen echten Mehrfinger-Test auf iPhone/Android.

## Offen

Eigentliche Platzpflege-Minispiele und ElfmeterschieÃƒÅ¸en, Finale, Abschlusskarte, Audio, individuell angepasste Figur. GebÃƒÂ¤ude sind weiterhin gezeichnete Platzhalter nach den Referenzfotos. Rasenheizung ist ein spielerisch vereinfachtes Upgrade. Noch kein vollstÃƒÂ¤ndiges 10Ã¢â‚¬â€œ20-Minuten-Spiel.
