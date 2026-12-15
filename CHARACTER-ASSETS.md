# Figuren – Stand 0.91

Menüauswahl für Julio, Phillip und Timo, gespeichert mit character im Spielstand. Personenordner unter assets/characters/penalty/fc/<name>/; je front_s.png, front_w.png, back_s.png, back_w.png, left_s.png, left_w.png, right_s.png, right_w.png. Chrissi und Lewin haben noch keine Bilder und erscheinen deshalb nicht im Menü.

Alle 24 aktuellen Bilder sind 64×128 mit sichtbaren Zeilen 7 bis 119, Fußpunkt 120 und sichtbarer Höhe 113. WORLD_CHARACTERS definiert die angebotenen Personen; WORLD_CHARACTER enthält die gemeinsame Geometrie und den gewählten Ordner. applyWorldCharacter setzt die acht Welt-/Training-Referenzen um. Keine erneuten Netzabrufe beim Menüwechsel. Dateiproportionen bleiben erhalten.

Sichtbare Außenhöhe 40,425 × 1,17 = rund 47,30 Weltpixel. Innen zusätzlich Faktor 1,08 × 1,04 × 1,18, also rund 62,69 Weltpixel. Fußpunkt unverändert. Training verwendet weiter seine eigene normalisierte Darstellung. Die transparenten Durchgangsflächen richten sich nach der größeren Innenraum-Bildhöhe.

Gehaltene Gegenstände separat zeichnen; keine zusätzlichen Schaufelbilder nötig. Dekobox bei Rückenansicht vor dem Spieler zeichnen, bei anderen Richtungen danach. Steh-/Gehposen einer Person sollten dieselbe Leinwand, Körperhöhe und Fußhöhe behalten. Abweichende Maße einer neuen Person erst ausmessen und normalisieren, statt Bilder zu stauchen.

Login-Figurenauswahl, NPCs und weitere Personen bleiben spätere Erweiterungen. Zunächst Größenwirkung und Bewegungen dieser drei Figuren abnehmen.
