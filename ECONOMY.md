# Geld und Reihenfolge – Stand 0.52

Ziel bleibt eine Advents-Story von etwa 15–20 Minuten. Die Taler sind eine Spielwaehrung; die Zahlen sind auf die Spieldauer abgestimmte Materialbeitraege, keine realen Bauangebote.

## Einnahmen
| Quelle | Taler |
| --- | ---: |
| Alle Fundstuecke zusammen | 20 |
| Erste Trainingsrunde mit drei Treffern | 60 |
| Jede weitere Dreier-Runde im Training | 15 |
| Materialsortieren, einmalig | 15 |
| Pfandspiel, einmalig | 25 |
| Je Muellbeutel | 5 |
| Platz fertig gekreidet, einmalig | 5 |

Die Sammelbelohnung bleibt zusammen 20 Taler, auch wenn eine Partie statt sechs bis zu zwoelf Gegenstaende hat. Minispiele vergeben ihre Story-Belohnung einmalig. Wiederholbare Einnahmequelle ist vorerst das Training.

## Ausgaben
| Ausbau | Taler |
| --- | ---: |
| Container mit Material herrichten | 70 |
| Optionale Weihnachtsdekoration | 10 |
| Rasenheizung anschliessen | 35 |
| Kiosk herrichten | 20 |
| Tribuene und Flutlicht herrichten | 25 |

## Ablauf
Fundstuecke suchen und schon draussen Trainingsmaterial liefern / Parcours aufbauen. Training ist nach dem ersten Fund moeglich. Drei Treffer geben die erste Trainingsbelohnung. Fenster und Eingaenge herrichten, dann den Container fuer 70 Taler restaurieren. Der eigentliche Ausbau erfordert jetzt die abgeschlossene erste Trainingsrunde.

Danach Regalsortieren, Pfand, Heizung, Kiosk, Tribuene / Flutlicht und Kreiden / Finale. Ueber alle Pflichtausgaben sind 150 Taler noetig. Die einmaligen Pflichtbelohnungen ergeben 125 Taler; mit drei Muellbeuteln kommen 15 dazu. Damit braucht eine neue Partie normalerweise eine bis zwei weitere Dreier-Runden im Training. Optionales Schmuecken konkurriert mit dem Budget und kann eine weitere Runde erfordern.

## Spielstaende
Bestehende Talerbestaende werden beim ersten Laden dieser Version exakt uebernommen. Bereits erledigte Ausbauten bleiben erledigt. Neue Einnahmen und Ausgaben verwenden anschliessend die neue Tabelle. Alte Fundorte und bereits eingesammelte IDs bleiben erhalten; neue Partien erhalten jeweils zwei bis vier zufaellige, erreichbare Fundorte pro Gebiet, die bei Neuladen gleich bleiben.

## Spaetere Computerstation
Noch nicht umgesetzt. Sie wird separat nach dem konkreten Konzept geplant. Wiederholbares Training bleibt als Weg zum erneuten Verdienen verfuegbar. Kassenstand und Storyfortschritt werden getrennt gespeichert, damit optionale Geldverluste bereits erledigte Aufgaben nicht rueckgaengig machen.

## Naechste GUI-Texturen
Optional assets/gui/coin.png: 32x32, transparent, einzelne Taler-Muenze ohne Zahl oder Text; gemeinsame HUD-Auflage mittig.
Optional assets/gui/uwe_bubble.png: 96x64, gefuellter Sprechblasenkoerper ohne Schrift und ohne Figur. Fester Rand 8 Pixel; ruhige Mitte fuer variablen Text. Den linken Sprechblasen-Zipfel vorerst im Code lassen, damit er beim Vergroessern nicht gestreckt wird.

## Noch offen
Kurze, ueberspringbare Einfuehrung vor jedem Minispiel, spaeter erneut aufrufbar. Die Anleitungstexte werden erst nach dem Layout-Feinschliff finalisiert.


## Optionaler PC ab 0.65

Vereinstaler werden durch pcCasino.net um Einsätze und Auszahlungen ergänzt; Aufgaben/Training unverändert. Eine bezahlte Runde gleichzeitig, 1–1.000 ganze Taler und höchstens Guthaben. Auszahlung inklusive Einsatz, ganzzahlig abgerundet, genau einmal. Ergebnis beim Einsatz festgelegt, nach Neuladen erhalten. Speicherfehler verhindern neue Buchung. Drei zusätzliche Trainingstreffer geben weiterhin 15 Taler.

## Finale ab 0.101

Erster Antritt kostenlos. Nach Niederlage 25 Taler für einen neuen Antritt, Zahlung erst beim Start am oberen Elfmeterpunkt. Auswahl an der Bank kostenlos. Ein laufendes Match und ein nach Neuladen wiederholtes Intro kosten nichts zusätzlich. Training bleibt zum Verdienen weiterer 15 Taler pro Dreierserie verfügbar. Nach dem ersten Pokalsieg alle weiteren Finalantritte kostenlos; Freispiel bleibt auch nach einer späteren Niederlage freigeschaltet.

`cupRetrySpent` ist die kumulierte Ausgabe zusätzlich zur bestehenden Wirtschaft. Keine Änderung bisheriger Baupreise oder Belohnungen. Die Storykarte zeigt Brutto-Belohnungen aus Aufgaben und Training, ausdrücklich ohne optionalen PC-Zahlungsverkehr oder Testguthaben.

## Kreiden und fehlendes Geld ab 0.122

Der Abschluss aller Kreidelinien bringt einmalig fuenf Taler. Der gespeicherte Linienabschluss ist die Buchungsgrundlage: Neuladen und freie Wiederholungen zahlen nicht erneut aus. Bereits fertig gekreidete 0.121-Spielstaende erhalten die fuenf Taler beim Laden im Guthaben, ohne eine falsche neue Erfolgsmeldung. Die Abschlussstatistik neuer Finalspiele zaehlt diese Belohnung mit.

Ein verfuegbarer Ausbau bleibt bis zum ersten erfolglosen Kaufversuch das Wegziel. Bei fehlendem Geld erscheinen eine rote Vignette und der genaue fehlende Betrag; erst danach weist der Pfeil zum Training. Der Wunsch wird gespeichert. Sobald der Kauf bezahlbar ist, zeigt der Pfeil wieder zum Ausbau, auch wenn das Geld aus einer anderen Quelle kommt. Gilt fuer Container, Deko, Heizung, Tribuene, Kiosk und kostenpflichtigen Final-Neuantritt. Fehlende Voraussetzungen und falsche Telefonnummern loesen keinen Geldhinweis aus.
