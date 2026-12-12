# Grafiken und Audio – Stand 0.79

Keine neuen Grafikdateien angefordert oder kopiert. Verzerrte Fenster-Vorschau, springende Live-Fensterposition und überdeckter Pflasterrand im Code behoben.

24 neue Audiodateien gezielt übernommen: Container-/Kioskatmosphäre und 22 Effektaufnahmen. Schrittpegel gesenkt; neue Musik-/Geräuschregler im Menü. Der vorhandene lange Nagelzug wird über kurze Abschnitte und Abschluss verwendet. Keine zusätzliche Metallaufnahme erforderlich, zuerst im Spiel hören. Details in SOUND-PLAN.md.

## Vorheriger Stand

# Texturen – Stand 0.78

Geliefert und eingebaut: alle vier geraden Schneerandrichtungen mit jeweils fünf Varianten, acht Schneeecken, grass_01 bis 04, path_01 bis 03, paving_01 bis 03, transparente grass-worn.png und zwei Lagerbodenvarianten. Alte Anfrage nach snow_soft_outer_tl/inner_tl ist damit erledigt. Keine weiteren Bodenzeichnungen nötig, zuerst Gesamtbild abnehmen.

paving_03 nur ungefähr 2 Prozent; dunkle Rasenpaare in zusammenhängenden Streifen. Varianten stabil je Position, nicht pro Bild zufällig. Drei geänderte Containerfassaden übernommen. PC-Grafiken weiterhin zurückgestellt.

16 Schrittaufnahmen und eine Außenatmosphäre eingebaut. Weitere passende Sounds mit Dateinamen, Länge und Priorität in SOUND-PLAN.md. Im aktuellen Quellordner nur grass-worn.png vorhanden; gesonderte grass-worn_01/02 noch nicht vorhanden und daher nicht angefordert/geladen.

## Vorheriger Stand

# Texturen – Stand 0.77

Eingebaut: objective_ring.png (212×88), objective_marker.png (24×16), sign_board.png (111×101), snow_soft_top.png (32×32), drei Halo-Streifen und drei Funkelpartikel. Zwei vorhandene Büsche aktualisiert. Sechs neue PC-Grafiken für später vorgemerkt.

Zuerst gerade weiche Schneekante am oberen Trainingsfeldrand beurteilen. Danach fehlen für einen vollständigen rotierbaren Satz nur snow_soft_outer_tl.png und snow_soft_inner_tl.png, jeweils 32×32. Beschreibung in WORLD-TEXTURES.md. Optionale flache Schneeflecken können später folgen.

Keine zusätzliche Weltvignetten-Datei nötig: Abdunklung jetzt als feste CSS-Ebene ohne Live-Blur. Trainingsspiel und Anleitung benötigen keine weiteren Grafiken.

## Vorheriger Stand

# Texturen – Stand 0.76

Vollständiger aktueller Zeichenauftrag in WORLD-TEXTURES.md. Priorität sind drei flache Schnee-Übergänge (32×32): snow_soft_top.png, snow_soft_outer_tl.png, snow_soft_inner_tl.png. Zuerst eine gerade Kante liefern und am Rasen prüfen. Andere Richtungen können später aus den Grundformen gedreht werden.

Danach sign_board.png (96×64) als gemeinsames leeres Vereinsschild; Beschriftung ergänzt der Code. Für die Zielzone objective_ring.png (64×32), optional objective_marker.png (24×32). Bestehender Pfeil und provisorischer Bodenring funktionieren bereits. Optionale flache Schneeflecken 64×64 für natürliche Ausläufer.

grass-worn.png aktualisiert. Drei neue Computericons gefunden, für später vorgemerkt; PC bleibt zurückgestellt. Keine weiteren Trainingsspiel-Zeichnungen erforderlich: Minispiel und Anleitung sind fertig.

## Historische Stände

# Texturen – Stand 0.75

Keine neuen Zeichnungen nötig. Die vorhandene props/bench_front.png wird als Spielerbank im Trainingsareal genutzt, dazu box.png, gefüllter/leerer Ballsack, Stangenbündel, Bälle und vorhandene Winterpflanzen. Album-Pfeile weiterverwendet, sichtbare Grafik trotz asymmetrischer PNG-Ränder zentriert.

Training: Materialplatz, Spielerbank und zusätzliche Randgruppen stehen als erste vollständige Arealfassung. Nach Abnahme noch Trainingsanleitung ergänzen. PC bleibt zurückgestellt.

## Historische Stände

# Texturen – Stand 0.74

Übernommen: neuer Himmel mit dezenter Baumreihe (training_backdrop.png), stehende Tafel (training_scoreboard.png, 112 × 138), zugeschnittene vignette.png (1920 × 1080, Spielmitte transparent). Album-Pfeile wiederverwendet. Überschrift, zentrierte dreistellige Zahl und Serienfelder der Tafel kommen aus dem Code.

Keine weiteren Pflichtzeichnungen für diese Runde. Zuerst Bewegungsgefühl der Version ohne Trainingszäune und neue Gestaltung abnehmen; danach Anleitung fertigstellen.

## Historische Stände

# Texturen – Stand 0.73

Die neue training_scoreboard.png ist eingebaut. Ihre tatsächliche Größe 96 × 73 und die drei vorhandenen Ziffernfelder sind maßgeblich; der frühere Vorschlag 192 × 160 ist überholt. Überschrift, Ziffern und drei farbige Serienfelder ergänzt der Code. Kein Text und keine Zahlen nachzeichnen.

training_backdrop.png mit Landschaft sowie tree_snow_03.png und tree_snow_04.png übernommen. Zusätzliche erzeugte Waldreihe und Trainings-Flutlichter entfernt. Zwei kahle tree_snow_02 tragen die tiefer aufgehängten Banner.

Für diese Runde keine weiteren Pflichtzeichnungen. Erst Trainingsbild abnehmen, dann Anleitung fertigstellen.

## Historische Stände

# Texturen – Anzeigetafel ab 0.72

Für die dichtere Trainingsumgebung sind keine neuen Zeichnungen nötig: vorhandene Bäume, drei Büsche, Schneegrößen, Flutlicht, Zaun und Banner werden wiederverwendet. Neblige Farbstufen, Schatten und Kreidelinien entstehen im Code beziehungsweise in vorberechneten Flächen.

Eine neue Zeichnung: assets/minigames/training/training_scoreboard.png, 192 × 160, transparente PNG. Dunkle einfache Sportanzeigetafel auf zwei Pfosten, frontal. Keine Zahlen oder Zustandsfarben einzeichnen. Überschriftbereich x24/y12/144×16, Zahlenfenster x24/y34/144×44, freies Serienfach x40/y88/112×24; Pfosten unterhalb y116. Vollständiger Auftrag in SCOREBOARD-TEXTURE.md. Keine separaten roten/grünen Tafeln erforderlich.

Bis zur Lieferung bleibt die bisherige eckige Anzeige. Sichtbares 0/3 und redundante Tipps sind bereits entfernt.

## Historische Stände

# Texturen – Stand 0.71

Die beiden neuen Fassungen sind eingebaut: training_grass.png (32 × 32) und training_backdrop.png (1024 × 128). Die kleine Rasenkachel ist wegen ihrer ruhigen Palette geeignet; keine Vergrößerung oder neue Zeichnung nötig. Panorama wird einmal proportional gefüllt, nicht gekachelt.

Serienanzeige ist jetzt eckig; keine extra Toranzeigen-Textur erforderlich. Münz-Plopps und Trainingskonto verwenden die vorhandene gui/coin.png. Kurze Ergebnis-Randwirkung entsteht als CSS-Animation ohne teuren Canvas-Filter.

Ansehen: Training/Torschuss – kleineres Tor mit Abstand zum Rasenrand, voller Screen ohne oberen Balken, Gesamt-Tore links, quadratische Serie und Konto oben mittig. Ab zweiter erfolgreicher Serie +15 mit Münze und automatische Fortsetzung. Erster Erfolg allein öffnet das große Fenster. Weitere Rückmeldungen bei Kassenänderungen und den vorhandenen Minispiel-Ergebnissen.

Keine weiteren Pflichtzeichnungen für diese Runde. Nächste Abnahme des Trainings auf PC/iPhone, anschließend Anleitung fertigstellen.

## Historische Stände

# Texturen – gezielter Bedarf ab 0.70

Die Darstellungsfehler werden zuerst im Code korrigiert: weniger kontrastreiche Bodenabtastung, richtiger Fluchtpunkt, ferne statt große wiederholte Bäume. Höhere Auflösung allein beseitigt das Flimmern nicht. In diesem Upload keine Bilder übernommen.

Wenn neue Fassungen gezeichnet werden, dann ausschließlich unter assets/minigames/training/:

| Datei | Zeichenfläche | Vorgaben |
| --- | --- | --- |
| training_grass.png – optional neu | 128 × 128 px | Nahtloser Rasen von oben. Wenige ähnliche Grüntöne, weiche größere Farbflächen. Keine hellgelben Einzelpixel, scharfen Grasbüschel, Schatten, Linien, Spuren oder eingebaute Perspektive. Trainingseigene ruhigere Oberfläche; bestehende Weltkacheln bleiben erhalten. Noch keine fehlende Datei im Ladeplan. |
| training_backdrop.png – optional ersetzen | 1024 × 128 px | Breite ferne Baumlinie, nur etwa 20–30 px hoch am unteren Bildrand; darüber ruhiger Himmel. Keine nahen großen Bäume, keine Zäune, keine Schneefläche im Vordergrund. Seitliche Gegenstände kommen separat aus den vorhandenen Grafiken. Größere Motive nicht an die Außenkanten, weil unterschiedliche Bildschirmformate beschneiden können. |

Keine weiteren Hürden-/Wagen-/Zaun-/GUI-Zeichnungen nötig. Die Serienanzeige und roten/grünen Ergebnisse verwenden die vorhandene GUI. Erst diese Fassung auf PC und iPhone beurteilen, dann gezielt bereitgestellte Trainingsgrafiken übernehmen.

## Historische Stände

# Texturen – Fußballtraining ab 0.69

Eingebaut: minigames/training/hurdle_low.png, banner_fcl.png und training_backdrop.png. props/box.png bleibt der vorhandene Materialwagen, ohne Dateikopie. Vorhandene Rasen-/Schneekacheln, Zaun, Bäume, Schneehaufen, Hütchen, Stangen und Aufsteller werden genutzt.

Keine weiteren Pflichtzeichnungen für diese Runde. Reifen, Baustellenabsperrung und Distanzschild passen nicht zum gewünschten Fußballtraining und sind gestrichen. Frühere Anfragen nach tire_stack.png, training_barrier.png, distance_board.png, ball_trolley.png, ground_grass.png und ground_worn.png sind aufgehoben.

Ansehen: Training vollständig aufbauen und Dribbeltraining starten. Neue Hürde nach den ersten Gerätegruppen, Materialwagen wiederkehrend, FCL-Banner seitlich. Winterhintergrund und Gelände bleiben bis zum Torschuss erhalten. Danach Aussehen auf PC/iPhone beurteilen, bevor neue Motive angefragt werden. TRAINING-PLAN.md hält die weitere Abnahme fest.

## Historische Stände

# Texturen – Trainingsbahn ab 0.68

Keine neue Rasentextur nötig: tiles/grass.png und grass-worn.png werden wiederverwendet. Frühere Anfragen nach ground_grass.png/ground_worn.png sind aufgehoben. Neuer training_backdrop.png im Quellordner angesehen, Einbau folgt mit der Streckendarstellung.

Neue Motive für assets/minigames/training/: hurdle_low.png (96 × 64), ball_trolley.png (96 × 112), tire_stack.png (80 × 80), training_barrier.png (192 × 96), banner_fcl.png (192 × 64), distance_board.png (64 × 96). Transparente PNGs, frontal mit leicht sichtbarer Oberseite, Bodenkontakt unten mittig, keine eingebauten Schatten. Einzelheiten und Prioritäten in TRAINING-PLAN.md. Zuerst Hürde, Ballwagen und Banner, danach die weiteren drei Motive. Kein erneutes Zeichnen vorhandener Basistexturen.

0.68 übernimmt keine Bilddateien. Weltvignette und spätes Erscheinen des Tors entstehen im Code. Weiterhin nur gezielter Texturabgleich nach Bedarf.

## Historische Stände

# Texturen – Fokus Trainingsfeld ab 0.67

Container vorerst abgenommen, PC zurückgestellt. Keine neuen Zeichnungen für die Weltvignette nötig; diese wird nur während normaler Erkundung gezeichnet.

Als Nächstes assets/minigames/training/ground_grass.png (128 × 128 px, nahtloser Rasen von oben) und training_backdrop.png (512 × 128 px, entfernter winterlicher Platzrand ohne Tor/Spieler/Schrift). Optional später ground_worn.png (128 × 128 px, transparente abgetretene Stellen). Verbindliche Inhaltsvorgaben und Reihenfolge siehe TRAINING-PLAN.md. Ball, Figur, Tor und Trainingsgeräte sowie vorhandene Schneeränder zuerst wiederverwenden.

Ab jetzt gezielter Texturabgleich nach aktuellem Bedarf. Historische Hinweise auf Prüfungen vor jedem Upload unten sind durch ASSET-WORKFLOW.md ersetzt.

## Historische Stände

# Texturen – Stand 0.66

Die neun Grafiken aus assets/minigames/computer/audio player sind übernommen. Komplette Tasten werden als Tasten gerendert, nicht als verkleinerte Symbole. Beide gelieferten MP3-Versionen sind berücksichtigt: Original weiterhin über vereinshymne.ogg, House Mix neu über hymne-house.ogg; Quelldateien unverändert.

Regal-, Raum-, Flaschen-, Slot- und Kistengrafiken werden direkt in den erneuerten Vorschauen verwendet. Keine neuen Zeichnungen für die gemeldeten Korrekturen nötig. Die drei Desktop-Spielsymbole sind vorläufige klare Pixel-/Vektormotive; eigene Icons können später gesammelt ersetzt werden.

Ansehen: CD öffnen und Track 01/02 wechseln. Material/Pfand → Anleitung. Winalachs → Begegnung zeigt Bewertungen und Tipps gemeinsam. Mines/Plinko/Kopf oder Zahl stehen als eigene Symbole auf dem Desktop. Verlauf bleibt gemeinsam.

Abschlussabgleich: 285 Quellbilder geprüft, nach Übernahme der neuen CD-Grafiken keine offenen Unterschiede.

## Vorherige Stände

# Texturen – Stand 0.65

Eingebaut: assets/minigames/computer/cursor.png, pointer.png und loading.png als normaler PC-Zeiger, anklickbarer Zeiger und Wartezustand. Außerdem assets/gui/cursor.png und cursor_click.png als goldener Zeigefinger mit Klickzustand in Tutorials, Sortierhinweisen und Geister-Hilfen. Originaldateien unverändert übernommen.

Für die funktionale Container-Abnahme fehlen keine weiteren Texturen. Tutorials verwenden vorhandene Fenster-, Schnee-, Material-, Pfand- und PC-Grafiken. Weitere Designkorrekturen am Easter Egg können später gesammelt folgen.

Ansehen: Menü → Container-Test starten → PC öffnen → Winalachs. Anleitung erstmals automatisch, später über ?. Fenster/Schnee/Material/Pfand haben Anleitung neben den bisherigen Buttons. COMPUTER-PLAN.md beschreibt den PC; CONTAINER-CHECKLIST.md den letzten Durchgang.

276 Quellbilder vor Veröffentlichung geprüft; nach Übernahme der fünf Cursorbilder keine offenen Änderungen oder neuen Bilder.

## Vorherige Stände

# Texturen – Stand 0.64

Für die Winalachs-Übersicht sind keine neuen Texturen nötig. Farbige Rahmen, transparente dunkle Füllungen, Liga-Banner und kleine Europapokalmotive entstehen direkt in der Oberfläche; die vorhandenen Winalachs-/Monitorgrafiken bleiben eingebaut. Vereinsfarbfelder dienen als vorläufige Erkennung, ohne neue Wappen zu erfinden.

Ansehen: Menü → Container-Test starten → Menü → Vereins-PC öffnen → Winalachs. Große Ansicht: drei Wettbewerbsspalten. Kleine Monitorfläche: drei Reiter. Andere Spiele zeigt weitere nationale Ligafarben. Karten und Favoritenfeld öffnen den Vergleich.

Vor Veröffentlichung erneut 271 Quellbilder verglichen: keine Änderungen oder neuen Bilder gegenüber 0.63.

## Vorherige Stände

# Texturen – Stand 0.63

icon_text.png und icon_song.png sind eingebaut: TXT-Dateien auf dem Desktop, in Ordnern, Fenstertiteln und Taskleiste; CD im Desktop und Hymnen-Player. Die gelieferte Vereinshymne wird erst im Player geladen. Für diese Desktop-Stufe fehlen keine weiteren Grafiken. Ein Bilddatei-Icon und ausgewählte Vereinsbilder können als spätere Easter Eggs hinzukommen.

Abschlussprüfung: 271 Quelltexturen mit dem Desktop-Ordner nach Dateiinhalt verglichen. desktop_overlay.png und minigames/deposit/background.png hatten neue Inhalte und sind übernommen; keine weiteren neuen Bilddateien. Monitoröffnung und Pfandansicht danach im Browser prüfen. Vor jedem weiteren Upload nach ASSET-WORKFLOW.md vorgehen.

Ansehen: Menü → Container-Test starten → Menü → Vereins-PC öffnen. Mehrere Ordner und TXT-Dateien öffnen, Fenster verschieben und minimieren. CD öffnen und die Hymne manuell starten. Winalachs zeigt fünf Karten; Antippen öffnet Sterne und ATT/MIT/DEF. Pfandhintergrund im Pfandspiel ansehen.

## Vorherige Stände

# Texturen – Stand 0.62

Die neu hochgeladene rechteckige desktop_overlay.png ist übernommen. Hintergrund und Monitorrahmen bleiben getrennte unverzerrte Bilder. Die Bedienfläche wird zusätzlich aus der größten vollständig transparenten rechteckigen Fläche ermittelt; Randpixel können dadurch keine Fensterknöpfe oder Taskleistenbeschriftung überdecken.

Die Oberfläche verwendet den neuen klassischen Windows-Stil mit grauen Kanten, flachen Titelleisten und Pixelschrift. Alle vorhandenen Icons bleiben eingebaut. Für diesen Stand fehlen keine neuen Grafiken.

Prüfen: Menü → Container-Test starten → Menü → Vereins-PC öffnen. Gesamtansicht/Nahansicht wechseln; Archiv und Winalachs öffnen. Desktopbeschriftungen, rechte obere Fensterknöpfe und die Startleiste kontrollieren. Die sechs vorgeschlagenen Vereinsnamen stehen in der Begegnungsauswahl.

## Bisheriger Texturstand

# Texturen – Stand 0.61

Die sechs neuen Computer-PNGs sind eingebaut, einschließlich des während der Arbeit aktualisierten desktop_overlay.png. Bildschirmöffnung wird automatisch aus der Transparenz erkannt. Monitor und Hintergrund bleiben zwei getrennte Ebenen.

Prüfen: Menü → Container-Test starten → Menü → Vereins-PC öffnen. Gesamtansicht/Nahansicht wechseln; Arbeitsplatz, Archiv, Papierkorb und Winalachs öffnen. In Winalachs fünf Begegnungen sowie Sterne und ATT/MIT/DEF ansehen.

Der Hintergrund ist 240×180 (4:3), die aktuelle Rahmenöffnung ungefähr 172×117 (1,47:1). Der Hintergrund wird proportional gefüllt, nicht verzerrt. Für echtes 4:3 ist eine weitere Formkorrektur der Rahmenöffnung nötig; der aktuelle Stand kann zunächst ingame beurteilt werden. Für den Desktop fehlen keine Dateien.

Alle Details und nächste Stufen in COMPUTER-PLAN.md. Winalachs ist aktuell der Teamvergleich; Schein und Simulation folgen.

## Bisheriger Texturstand

# Texturen – Stand 0.60

Für die aktuellen Änderungen fehlen keine Zeichnungen. Geister-Hinweise verwenden vorhandene Material-/Flaschengrafiken und die bereits vorhandene Zeigefingerform. Fundstücke nutzen ihre bestehenden Grafiken. Der Album-Tisch wird aus derselben geladenen Datei angezeigt, die bereits vorab dekodiert wurde.

Tutorials folgen nach dem Computer. Ihr Aufbau steht in TUTORIAL-PLAN.md; konkreten neuen Grafikbedarf erst mit diesem Schritt festlegen. Die transparente Dekokarton-Vorschau bleibt.

## Vorheriger Stand

# Texturen – Stand 0.59

Aktuell fehlen für den Container-Durchgang keine der zuletzt angefragten Grafiken:

- minigames/deposit/background.png ist im Pfandspiel eingebaut.
- gui/status_success.png markiert fertige Schneebahnen.
- Die transparenten Dekokarton-Vorschauen bleiben. decor_drop_zone.png wird nicht benötigt.
- Vorhandene Album-Pfeile, Schlüssel, Kisten, Flaschen und GUI-Rahmen bleiben im Einsatz.

Nächster Schritt ist die Kontrollliste in CONTAINER-CHECKLIST.md. Computer-Grafiken und Tutorial-Bedarf erst nach Abnahme der Spiele konkret festlegen.

## Bisheriger Texturstand (historisch)

# Nächste Texturen – Version 0.58

Neue Album-Pfeile und props/red_key.png sind eingebaut. Bestehende Flaschen, Kisten, GUI-Rahmen und Räume werden direkt referenziert.

| Datei unter assets/ | Größe | Zeichenvorgabe und Einsatz |
| --- | --- | --- |
| minigames/deposit/background.png | 320×180 | Eigener ruhiger Lagerraum, ohne UI, Texte, Flaschen oder Kisten. Mitte frei für das darüberliegende Raster. Bis dahin wird der Materialraum-Hintergrund wiederverwendet. |
| props/decor_drop_zone.png | 64×32, transparent | Dezente weihnachtliche Bodenmatte oder kleine Palette, leere Mitte, ohne Schrift. Soll als Ablageziel für Dekokartons erkennbar sein. |
| gui/status_success.png | 32×32, transparent | Grünes Häkchen mit klarer Pixelkontur und zwei Pixeln Rand. Kann auf eine fertige Schneebahn gelegt und für weitere Bestätigungen wiederverwendet werden. Optional; Schnee funktioniert bereits ohne zusätzliche Grafik. |

Keine neuen Gewinn-/Verlustpanels nötig: vorhandener GUI-Rahmen mit grüner beziehungsweise roter Fläche. Keine zusätzlichen Tutorial-Texturen jetzt; Tutorials folgen erst nach der Spielabnahme.

## Bereits eingebaute Grafiken

# Eingebaute Texturen – Version 0.57

## Neues in 0.57

Der aktuelle Container-Durchgang wird in [CONTAINER-CHECKLIST.md](CONTAINER-CHECKLIST.md) gesammelt. Für die aktuellen Korrekturen fehlen keine Texturen.

- Joystickbasis und Knopf verwenden jetzt denselben sechsfachen Pixelmaßstab. Sichtbare Größen: Basis 132 × 132, Knopf 96 × 96. Eingabeempfindlichkeit des Lauf-Joysticks bleibt erhalten; der große Knopf bewegt sich innerhalb der Basis.
- Sprechblasen-Zipfel bleibt 16 × 16. Sein weißer rechter Anschluss überlappt den weißen Blaseninhalt; die beiden unteren Konturen liegen auf derselben Linie.
- Schneeschaufeln ist bildschirmfüllend ohne äußere Panelbox. Neun unterschiedlich große Haufen pro Bahn verwenden vorhandene Grafiken.
- album/background.png ist als bildschirmfüllende Tischoberfläche hinter dem Heft eingebaut. Cover und Seiten behalten ihre Proportionen. Die bisherige gemeinsame Panel-Füllung ist für das Album entfernt.
- Nach einer verlorenen Materialrunde kann man das Spiel verlassen und am Regal frisch starten. Es gibt keinen zusätzlichen Neustart-Button während einer laufenden Runde.

## Neues in 0.56

Aktualisiert sind joystick_base.png, joystick_knob.png, uwe_bubble_tail.png und direction_arrow.png. Die Sprechblasenfläche selbst ist pixelgleich zur zuletzt eingebauten Datei. Der Zipfel bleibt in Originalgröße an der unteren Rahmenlinie.

Die Joystickbasis hat 64 × 64 Pixel, der sichtbare Kreis liegt darin auf 22 × 22 Pixeln. Die Darstellung gleicht den transparenten Rand aus; Hauptspiel, Fenster und GUI-Vorschau verwenden dieselbe Grafik. Im Fensterspiel überschreibt keine alte Hintergrundfarbe mehr die Basis.

Das Schneeschaufeln verwendet vorhandene tiles/snow.png, tiles/paving_01.png, environment/snow_pile_big.png, environment/snow_pile_mid.png und props/snow_shovel.png. Drei Bahnen bleiben erhalten. Die Schaufel schiebt beim Ziehen Schnee nach rechts und legt Pflaster frei. Ein unterbrochener Zug kann an der aktuellen Schaufelposition fortgesetzt werden. Rückwärtsbewegung schafft keinen zusätzlichen Fortschritt. Alternativ lässt sich jede Bahn mit drei Enter-/Leertasten-Aktivierungen freiräumen.

Prüfen: Fensterbretter → Nagel auswählen → Joystick; beide Containereingänge → Schneeschaufeln; Uwe → Zipfel; Menü → GUI ansehen → Joystick. Für diese Änderungen sind keine neuen Zeichnungen nötig.

Für die aktuellen Korrekturen sind keine neuen Zeichnungen nötig. Beide Fonts enthalten Ä, Ö, Ü, ä, ö, ü und ß. Sichtbare Spieltexte und die Namen gespeicherter Fundstücke verwenden die richtigen Umlaute.

| Datei unter assets/ | Originalgröße | Darstellung |
| --- | --- | --- |
| gui/uwe_bubble.png | 96 × 64 | Flexibles Textfeld mit unvergrößertem 8-Pixel-Rahmen und dunkler Schrift |
| gui/uwe_bubble_tail.png | 16 × 16 | Originalgröße, an der unteren Rahmenlinie links angeschlossen |
| gui/direction_arrow.png | 16 × 16 | Dreht sich zum nächsten Fundstück im aktuellen Gebiet |
| gui/coin.png | 32 × 32 | Geldanzeige oben mittig |
| props/corner_flag.png | 48 × 128 | Ein Drittel der Originalgröße; alle vier Fahnen zeigen nach rechts |

## Prüfen

- Uwe-Button: kleine Sprechblase mit Zipfel auf der unteren Linie. Die Spielwelt bleibt dahinter sichtbar.
- Oben mittig: Taler-Icon neben dem Geldbetrag.
- Beim Sammeln: Pfeil beim Spieler. Er verschwindet nahe am Fundstück, in Innenräumen und bei geöffneten Dialogen.
- Spieltagsfeld: kleinere Eckfahnen und Flutlichter außerhalb der vier Spielfeldecken.
- Menü → GUI ansehen: Texturen im direkten Vergleich.
- Materialsortieren: drei gleiche Gegenstände in einem Fach ergeben eine kurze Fach-Bestätigung. Sie verschwindet ohne nächsten Zug. Bei reduzierten Animationen erscheint der Haken kurz statisch.

Die zwölf Schneerand-Dateien aus dem Desktop-Quellordner sind aktualisiert. Die sechs zusätzlich gefundenen gelben Kistenvarianten mit gefüllten Getränkeflaschen sind ebenfalls im Repository verfügbar; das Pfandspiel verwendet weiterhin Kisten mit leeren Pfandflaschen.

Fundorte berücksichtigen jetzt die vollständige Ausdehnung von Baumkronen, Gebäuden, Schneehaufen und anderen großen Requisiten. Verdeckte, noch nicht eingesammelte Fundstücke alter Spielstände werden innerhalb desselben Gebiets versetzt. Bereits eingesammelte Gegenstände und Guthaben bleiben erhalten.

Training und Materialtransport werden weiterhin erst nach allen Fundstücken aus den drei Außenbereichen freigeschaltet.
