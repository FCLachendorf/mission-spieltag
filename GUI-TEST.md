# GUI pruefen – Version 0.51

Im Spiel oben rechts **Menue**, dann **GUI ansehen**. Das funktioniert unabhaengig vom Storyfortschritt und veraendert den Spielstand nicht. Die Pruefansicht zeigt alle elf gelieferten Texturen; zurueck fuehrt ins Pausenmenue.

| Datei | Direkte Pruefstelle | Zusaetzlich im Spiel |
| --- | --- | --- |
| panel_main.png | Fenster und Innenfeld: aeusserer Rahmen; Prueffenster selbst | Pausenmenue, Uwe, Aufgabenfeld, Minimap, obere HUD-Felder |
| panel_inset.png | Fenster und Innenfeld: dunkler innerer Kasten | Speicherhinweis im Menue, Kopf-/Fussfelder beim Sortieren und Pfandspiel |
| button_primary.png | Buttons: Primaer | Weiterspielen, Uwe-Weiter, Pfandgenerator, wichtige Start-/Abschlussaktionen |
| button_primary_pressed.png | Buttons: rotes eingerastetes Gedrueckt-Beispiel; Primaer gedrueckt halten | Dieselben Aktionen beim Druecken |
| button_secondary.png | Buttons: Sekundaer | Zurueck, Menue, Hinweise, Rueckgaengig und andere normale Aktionen |
| button_secondary_pressed.png | Buttons: dunkles eingerastetes Gedrueckt-Beispiel; Sekundaer gedrueckt halten | Normale Buttons beim Druecken |
| slot_empty.png | Ablage und Auswahl | Pfand-Raster, freie Regalplaetze |
| progress_track.png | Fortschrittsbalken: Regler von 0 bis 100 bewegen | Generator im Pfandspiel, Fensterreparatur |
| progress_fill.png | Derselbe Balken; auch Originalgroessen-Vergleich | Generator, Fensterreparatur, Haltefortschritt der Hauptaktion |
| joystick_base.png | Joystick: mit Maus/Finger ziehen | Linkes Bildschirmdrittel am Touchgeraet; Kreissteuerung bei Naegeln |
| joystick_knob.png | Derselbe Joystick | Beweglicher Touchknopf und Nagel-Joystick |

Vorhandenes slot_selected.png liegt als Auswahlrahmen darueber; in der Pruefansicht beide Felder antippen.

## Worauf achten
- Ecken und Kanten bei kleinen UND grossen Fenstern: bleiben sie klar oder werden Details sichtbar verzogen?
- Buttons: gut lesbare Beschriftung, klar unterscheidbarer Normal-/Gedrueckt-Zustand, auch deaktiviert noch erkennbar.
- Balken: keine Luecke bei 0/100 Prozent; passt die helle Fuellung zum dunklen Rahmen?
- Slots: Rahmen verdeckt keine Gegenstaende. Gefuellte echte Regalflaechen behalten die Szenengrafik.
- Joystick: Knopf bleibt gut erkennbar, auch ganz am Rand; beim Loslassen zur Mitte zurueck.
- Am Handy im Querformat: keine ueberlappenden Leisten und Texte, wichtige Aktionen gut mit dem Daumen erreichbar.

Die Grafiken wurden unveraendert uebernommen. progress_fill.png ist tatsaechlich 16x10 und wird proportional an die Balkenhoehe angepasst. Fenster und Buttons verwenden feste Randbreiten (8/6 Pixel), Slots/Balken 4 Pixel. Kleine in die Kiosk-/Fussballszenen integrierte Anzeigen und Klickzonen behalten ihre eigene Groesse und Bedeutung.

Naechste Korrekturen am besten mit Screenshot plus Dateiname und betroffener Ansicht beschreiben.
