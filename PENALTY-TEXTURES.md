# Finalgrafik - Stand 0.111

Original trophy.png aus der angekuendigten Desktopquelle SHA-256-identisch uebernommen. Nativ 96x96, transparent, ohne Umarbeitung eingebunden. Der Pokal ersetzt das Platzhalter-Wappen im Siegesmoment. Crowd wird jetzt pro Layer genau einmal gross gezeichnet, nicht mehr entlang der Banden wiederholt. Beide Layer haben denselben Ursprung und Massstab. Banden bleiben 1..4 und sitzen tiefer.

Schatten werden aus den echten PNG-Silhouetten erzeugt und gecacht. Keine neuen Schattenbilder erforderlich. Derzeit keine weiteren Pflichtgrafiken fuer das Finale.

## Vorheriger Stand

# Neue Originaldateien - Stand 0.110

23 neue PNGs integriert: vier board_1..4 (320x96), vier crowd_idle_1/2_front/back (320x96) und 15 confetti_black/gold/red_1..5 (16x16). Die fruehere Crowd-Vorgabe 320x64 ist damit ueberholt; die gelieferten 320x96 bleiben unveraendert. Vorder- und Hinterreihe teilen den Ursprung und bewegen sich versetzt. Banden von links nach rechts 1, 2, 3, 4. Alle 15 Partikel sind im Regen enthalten.

Noch offen: trophy.png unter assets/minigames/penalty/, 96x128, transparent, Goldpokal mit optional rot/schwarzen Baendern. Kein Text; 6-8 Pixel Luft am Rand. Das FC-Wappen uebernimmt vorlaeufig den Platz im Siegesmoment. Keine weiteren Pflichttexturen fuer diesen Abschnitt.

## Vorheriger Stand

# Texturen für Bank, Finale und Abschluss – Stand 0.108

Alle gelieferten Texturen sind eingebaut:

| Datei unter assets/ | Verwendung |
| --- | --- |
| `gui/profil_circle.png` | Originalrahmen um alle Köpfe |
| `gui/profil_circle_selected.png` | Originale transparente rote Auswahlfläche, auch beim Keeper und im Tutorial |
| `minigames/penalty/coaching board_front.png` und `coaching board_1/2/3/back.png` | Tafel und Drehphasen; unveränderte Scrollposition während und nach dem Drehen |
| `characters/penalty/vs.png` | Neues Pixel-VS im Intro und auf der Storykarte |
| `sounds/badge_hit.ogg` | Einschlag beider Wappen, synchron zu den Landungen |
| `gui/credits_win.png` | Rot/goldene Siegerkarte, ungeglättet von 270×480 auf 1080×1920 |
| `gui/credits_loss.png` | Blaue Niederlagenkarte mit gleicher Datenaufteilung |
| `gui/icon.png` | App-, Apple-Touch- und Browser-Icon aus der unveränderten 512×512-Vorlage |

Die Tafel braucht keine Hände. Seit 0.105 ist sie insgesamt 10 % kleiner; die kompakteren Einträge lassen mehr freien Rand oben und unten. Profile zeigen zusätzlich etwas Hals und Trikotkragen. Ihre obere Kante beginnt mit Abstand zum Bildschirmrand, kann beim Scrollen aber vollständig über den tatsächlichen Bildschirmrand hinauswandern. Der Auswahlzähler gehört zur Tafel und scrollt mit. Die etwas weiter herausgezoomten Köpfe werden an der äußeren Pixelform des Kreises beschnitten; die Transparenz der roten Auswahlfläche verändert nicht die Deckkraft des Kopfes.

Bewertungen tragen Titel: Elfmetersicherheit, Schusskraft beziehungsweise Torwartstärke und Größe. Werte 1–10 laufen von Rot über Gelb zu Grün. Nummern bleiben dynamisch und werden anhand ihrer sichtbaren Schriftfläche zentriert. Die beiden Tore samt Markierungen bleiben Teil der gelieferten Rückseite; darüber steht jeweils „Letzte 10 Elfmeter“.

Pixelstrahlen, kantige Anflugspuren und Einschlagpartikel entstehen im Code in niedriger Auflösung. Dafür sind keine weiteren Texturen erforderlich.

Die beiden zusätzlich vorliegenden MP3-Hymnen sind die Originale der bereits verwendeten OGG-Fassungen im Vereins-PC. Ein Vergleich der ersten zehn Sekunden nach Dekodierung bestätigt denselben Audioinhalt (Korrelation 0,980 beziehungsweise 0,990). Die bestehenden komprimierten Spiel-Dateien bleiben aktiv; keine doppelten Titel oder großen zusätzlichen MP3-Downloads.

Der Spieltitel lautet „Mission FC Stadion“. Browser-Titel, Einstellungen, Storykarte und PNG-Dateiname tragen den neuen Namen; das vorhandene Original-Icon bleibt in Webmanifest und Apple-Touch-Verknüpfung aktiv.

Im Handy-Querformat wird seit 0.106 die gesamte Tafel samt Inhalt zusätzlich auf 82 % skaliert. Die PC-Darstellung behält ihre Größe. Unskalierte Fußbuttons und Seitenpfeile berücksichtigen Safe-Area-Abstände; die Karten stehen seit 0.107 in einer einmal festgelegten globalen Reihenfolge mit wechselnden starken und schwächeren Werten. Malte: Elfmetersicherheit 3, Simon: Elfmetersicherheit 4, Jamie: Schusskraft 6.

Die mobilen Fußbuttons liegen seit 0.107 außen an den sicheren Bildschirmrändern und überlappen die Tafel nur noch teilweise. Der unterste native Pixelstreifen der Keeper-Porträtquelle wird unter dem Originalrahmen beschnitten. Weitere Finale-Grafiken und Sounds erst gezielt nach FINALE-NEXT.md.


## Publikum hinter dem Tor (naechste neue Textur)

| Datei unter assets/minigames/penalty/ | Native Groesse | Vorgabe |
| --- | --- | --- |
| crowd_idle_1.png | 320 x 64 px | Transparent; zwei versetzte Reihen Fans, Winterkleidung, rot/schwarze Schals, keine Schrift erforderlich. Keine Torpfosten, kein Netz und keinen Boden. |
| crowd_idle_2.png (optional) | 320 x 64 px | Nur kleine Aenderungen an Armen/Koepfen, gleiche Fusspositionen und Leinwand. |
| crowd_cheer.png (optional) | 320 x 64 px | Jubel mit erhobenen Armen, weiterhin innerhalb derselben Leinwand. |

Der Streifen soll im Spiel auf 640 x 128 px hinter dem Tor erscheinen. Rund 4 native Pixel Platz oben fuer Bewegung lassen; Fuesse der hinteren Reihe etwa bei y=36, vordere Reihe etwa bei y=60. Keine leeren Tor-Ausschnitte einbauen: Fans duerfen auch hinter dem Netz stehen. Die bestehenden kleinen Originalfiguren dienen vorerst als Publikum.

Fuer spaeter optional zwei Schussphasen von hinten fuer EINEN Testspieler, je 64 x 128 px, Fussanker y=120 wie bei den vorhandenen Figuren, ohne eingezeichneten Ball. Noch keine neuen Saetze fuer alle 20 Spieler zeichnen. Keeper-Zwischen-/Landeposen erst nach Feedback zur neuen Bewegung; vorhandene nativen Leinwandgroessen beibehalten.

Alle neuen Finalesounds und generator_start.ogg sind seit 0.108 eingebaut; auch die aktualisierte row_clear.ogg wurde uebernommen. Weitere Audiodateien sind momentan nicht erforderlich.
