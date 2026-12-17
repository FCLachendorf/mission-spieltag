# Kabel und Heizungsstart - Stand 0.111

Jede korrekte Kabelverbindung spielt ui_click genau einmal. Elektrische Ports sind vom allgemeinen Dokument-Klickton ausgenommen, damit keine Doppeltoene entstehen. Falsche Verbindungen behalten den Schockton.

generator_start.ogg wird beim Oeffnen gezielt vorbereitet. Beim letzten Kabel beginnt seine Wiedergabe noch vor den Speicher-/Erfolgs-Callbacks, ab Offset 0,72 s fuer 4,28 s. Die Aufnahme enthaelt einen leisen Anfang und eine Pause bis etwa 0,725 s; der eigentliche Motor soll sofort einsetzen. Originaldatei bleibt unveraendert. Das Erfolgspopup erscheint weiterhin sofort und wartet nicht auf das Soundende.

## Vorheriger Stand

# Finalabschluss - Stand 0.110

Vier neue OGG-Dateien integriert: confetti_shoot (0,69 s) fuer den gemeinsamen Kanonenstart beider Seiten, confetti_flying (7,03 s) als leiser Loop waehrend Siegesdialog und Storypopup, win_penalty (7,65 s) und lose_penalty (1,20 s) je einmal beim neuen Matchabschluss. Aktualisierte generator_start.ogg ebenfalls bitgenau aus der Desktopquelle uebernommen; Ausloeser weiterhin letztes Kabel mit sofortigem Erfolgspopup.

Crowd- und Konfettiloop verwenden gemeinsame Verwaltung mit eigenen Pegeln und Einblendungen, Hintergrundpause, Geraeuschregler und Ausblenden beim Verlassen. Stummschalten/Wiedereinschalten startet die noch gewollten Loops wieder, spielt aber Siegessound und Kanone nicht erneut. Historisches Oeffnen der letzten Storykarte bleibt ohne erneuten Jubel-Sound. Weitere Sounds sind momentan nicht erforderlich.

## Vorheriger Stand

# Pfiff im Finale - Stand 0.109

whistle.ogg erklingt jetzt vor jedem gegnerischen Versuch, nicht beim ersten eigenen Schuss. Ab dem Pfiff bleiben vier Sekunden fuer eine der sechs Torwartecken; danach startet der Anlauf automatisch. Auswahl bis Fristende aenderbar. Geraueschregler und Hintergrundpause gelten weiterhin. Crowd-Fade, Jubel/Raunen und sofortiger Heizungsstart aus 0.108 bleiben erhalten.

# Finalesounds und Heizungsstart - Stand 0.108

Neue Originaldateien eingebaut: crowd_loop (7,96 s), crowd_cheer (1,85 s), crowd_groan (2,62 s), keeper_save (0,55 s), whistle (0,91 s), generator_start (6,13 s). Aktualisierte row_clear (1,91 s) ebenfalls uebernommen. Bestehende Hymnen nicht dupliziert.

Crowd wird im Finale-Intro ueber 2,5 s von null auf den leisen Loop-Pegel eingeblendet und ohne Neustart in die Partie uebernommen. FC-Tor/Parade: Jubel. Fehlschuss/Gegentor: Raunen. Ballkick erst am Ende des 700-ms-Anlaufs. Sichtbarkeit und Geraeuschregler wirken auch auf den Loop; Verlassen blendet in 350 ms aus. Test mit echtem AudioContext bestaetigt Fade, Loop und Pause/Resume.

Letztes richtiges Heizungskabel: generator_start sofort, Erfolgspopup im selben Aufruf. Kein Timer und kein Warten auf ended. Der Sound spielt unter dem Popup weiter. Test verifiziert Popup und Tonanfrage innerhalb von 10 ms, nicht nach der sechssekundigen Aufnahme.

Weitere Sounds sind momentan nicht erforderlich; finale Lautstaerken und Safari-Verhalten bitte beim Spielen beurteilen.

## Vorheriger Stand

# Tribüne – Stand 0.91

cloth_wipe.ogg ist vorhanden: hörbarer kurzer Ausschnitt beim Entfernen von Netzen/Schmutz, weiterer Ausschnitt beim Glanzübergang. Die Tonne verwendet jetzt FCLWorldAudio.trashDrop(), einen kurzen eigenen gefilterten Raschelton statt crate_drop. Einmal erzeugter Web-Audio-Puffer, 90-ms-Mindestabstand, dieselben Geräusch-/Lautstärkeeinstellungen. Keine zusätzlichen Pflichtdateien nötig.

Optional für später: eigene Aufnahme eines kurzen Papier-/Müllraschelns (ungefähr 0,2–0,4 s, ohne Flaschen- oder Kistenklappern) und ein kurzer sauberer Wischzug. Erst nach echter Hörabnahme ersetzen.

Sperrbildschirm-Player vorerst belassen; keine riskante Änderung der bislang funktionierenden iPhone-Audiositzung. Referenzen: https://www.w3.org/TR/mediasession/ und https://www.w3.org/TR/audio-session/ .

## Vorheriger Stand

# Geräusche und Musik – Stand 0.83

Original bottle_speedup.ogg für angenommene Pfand-Boost-Eingaben ergänzt, leise mit kurzem Ausklang. Kein doppelter Ton durch Pointerdown plus Click; kein Ton bei vollem Raster, Spielende oder Tutorial. Automatisches Nachladen erzeugt keinen Klick. Überarbeitete ball_post.ogg, row_clear.ogg und woosh.ogg übernommen und im Browser dekodiert.

## Vorheriger Stand

# Geräusche und Musik – Stand 0.81

Originaldateien woosh.ogg (Spurwechsel) und ball_net.ogg (Netztreffer einschließlich Gegentoren) eingebaut. Keine synthetischen Ersatzgeräusche mehr für diese Ereignisse. ball_post.ogg bei Pfosten/Latte; Uwes synthetische Silbenstimme bleibt erhalten. Alle Ereignisse folgen dem vorhandenen Geräuschregler.

Holzknarzen bereits bei 20 Prozent Nagelzug und ohne die 0,14 Sekunden Stille am Dateianfang; einmal je Nagel. Trainingsschritte auf Rasen und Ballkontakte bleiben streckengebunden, Spurwechselton nur beim tatsächlichen Spurwechsel.

Beide ergänzten Originaldateien im Browser dekodiert. Reale iPhone-/Safari-Hörprobe und subjektive Lautstärkeabstimmung bleiben offen.

## Vorheriger Stand

# Geräusche und Musik – Stand 0.79

Das Menü bietet zwei Gruppen: Geräusche und Musik, jeweils An/Aus plus Lautstärkeregler. Standard jeweils 50 Prozent. Schritte gegenüber 0.78 bei Standardstellung um 20 dB abgesenkt. Einstellungen bleiben nach Neuladen und Spielstand-Reset erhalten.

Musik: ambient_outside.ogg draußen einschließlich Außenspielen und Uwe; ambient_container.ogg im Container; ambient_kiosk.ogg im Kioskspiel. Ortswechsel pausieren die jeweilige Spur und setzen sie bei Rückkehr fort. CD-Player ebenfalls am Musik-Master. Verborgener Tab pausiert Musik und Effekte. Safari-Freigabe über vollständige Touchgeste und Wiederaufnahme unterbrochener Kontexte verbessert, echte Geräteabnahme bleibt offen.

Alle gelieferten Effekte eingebaut: ball_kick1/2, ball_post, obstacle_bump, item_pick/place, row_clear, bottle_pick/merge, crate_drop, snow_scrape/push, nail_pull, wood_creak, cloth_wipe, coin_gain, buy, sucess, retry, ui_click, page_turn und door_open. Dateinamen unverändert. Kein ball_net vorhanden; daher kein entsprechender Ladeversuch.

Der vollständige Nagelzug ist knapp zehn Sekunden lang. Kurze Abschnitte folgen dem Ziehen; sein Abschluss ertönt erst beim gelösten Nagel. Dafür zunächst keinen zusätzlichen Metallton nötig. Lange Schneeschub-/Wischaufnahmen werden passend gekürzt abgespielt. Lautstärken lassen sich nach der Hörprobe weiter abstimmen.

Keine weiteren Pflichtsounds für diese Fassung. Die frühere Wunschliste darunter dient nur als Referenz.

## Vorheriger Stand

# Geräusche – Stand 0.78

Eingebaut: sechs Untergrundgruppen mit insgesamt 16 Schrittaufnahmen und eine Außenatmosphäre. Schritte und Wind/Schnee sind im Menü getrennt abschaltbar; die Wahl bleibt auch nach Spielstand-Reset gespeichert. Audio startet erst nach einer Eingabe. Schritte nur bei tatsächlicher Bewegung, nicht gegen Hindernisse; Pause bei Dialogen, Minispielen und verborgenem Tab. Außenatmosphäre nur beim Erkunden draußen. Kein Ambient-Doppelstart nach Rückkehr aus einem Minispiel.

| Untergrund | Gelieferte Sounds |
| --- | --- |
| path_01/02/03 | path1/2.ogg |
| grass_01 bis grass_04, Gras mit Schmutzauflage | pitch1/2/3.ogg |
| snow | snow1/2/3.ogg |
| paving_01/02/03 | stone1/2/3.ogg |
| Lagerboden | storage1/2.ogg |
| Treffpunkt-Holzboden | wood1/2/3.ogg |
| Draußen | ambient_outside.ogg, leise Schleife |

Schritte laden pro benötigtem Untergrund einmal und wechseln möglichst ohne unmittelbare Wiederholung. Höchstens drei gleichzeitige Schrittstimmen; kurze zufällige Tonhöhenvariation. Die sechs Minuten lange Atmosphäre wird als einzelne Audiospur abgespielt, nicht als großer dekodierter Web-Audio-Puffer. CD-Player bleibt separat bedienbar.

## Weitere passende Aufnahmen

Noch nicht eingebaut. Kurze einzelne WAV- oder OGG-Dateien ohne Stille am Anfang/Ende reichen; keine fertigen langen Tonfolgen. Mehrere Varianten sind schön, aber zunächst genügt eine pro Ereignis. Lautstärke und gelegentliche Tonhöhenvariation lassen sich im Code abstimmen.

| Bereich | Vorschlag unter assets/sounds | Klang / ungefährer Umfang |
| --- | --- | --- |
| Training | ball_kick.ogg, ball_post.ogg, ball_net.ogg | Kurzer Schusskontakt (0,1–0,3 s), Pfostentreffer, weiches Netzrascheln (je 0,2–0,6 s). |
| Parcours | obstacle_bump.ogg | Kurzer dumpfer Kontakt, nicht laut oder erschreckend (0,1–0,3 s). |
| Material | item_pick.ogg, item_place.ogg, row_clear.ogg | Dezentes Aufnehmen/Absetzen; kurze freundliche Dreier-Aufräumfolge (0,1–0,4 s). |
| Pfand | bottle_pick.ogg, bottle_merge.ogg, crate_drop.ogg | Leises Glas-/Plastikklacken, heller Kombinier-Plopp, Flasche in Kiste (0,1–0,4 s). |
| Schneeschaufeln | shovel_scrape.ogg, snow_push.ogg | Kurzes Schaben und weicher Schneeschub (0,3–0,8 s); optional nahtloser Schabeton für die Wischbewegung. |
| Fenster | nail_pull.ogg, wood_creak.ogg, cloth_wipe.ogg | Metall-Plopp, kurzes Holzknarzen, Tuchreiben (0,1–0,5 s). |
| Geld / Ergebnis | coin_gain.ogg, success.ogg, retry.ogg | Kurzes Münzklirren; kleine Erfolgsfolge; dezenter Fehlversuch (0,15–0,7 s). |
| Bedienung | ui_click.ogg, page_turn.ogg, door_open.ogg | Sehr leiser Tastendruck (0,05–0,1 s), Papierblättern und Türgeräusch (0,2–0,7 s). |

Priorität: Ballkontakt und Netz, Material/Pfand, Münzfeedback. Danach Schnee und Fenster; zuletzt allgemeine Bedienklänge. Nicht jedes Hover, jeder Partikel oder jeder kleine Bewegungsschritt benötigt zusätzlich einen Ton. Keine gesprochenen Hinweise nötig.

