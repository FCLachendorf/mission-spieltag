# Gemeinsames Spiel-Feedback ab 0.71

game-feedback.js und game-feedback.css liefern kurze Rückmeldungen ohne Canvas-Blurfilter oder zusätzliche Bildkopien. Verwendet wird assets/gui/coin.png; keine neuen GUI-Zeichnungen erforderlich.

- FCLFeedback.outcome(won, {host, small}): kurze grüne/rote CSS-Randwirkung, Mitte bleibt klar. host optional, sonst letzter offener Dialog oder Welt. Gleiche unmittelbar folgende Rückmeldungen werden zusammengefasst. Kein Dialog und keine Spielpause.
- FCLFeedback.money(delta, {host}): Betrag mit Vorzeichen und Münztextur als kurzer Plopp. Positive Einnahmen grüner Rand, Ausgaben neutraler Betrag; Einkäufe sollen nicht wie ein verlorenes Spiel wirken.
- FCLFeedback.balance(value, {silent}): aktuellen Kontostand in Elementen mit data-game-balance spiegeln und nur tatsächliche Änderungen einblenden. Der erste Wert und stille Wiederherstellungen erzeugen keine Belohnung.

Der Welt-HUD meldet den echten Kassenstand zentral. Neue Spielstandobjekte, Spielstart und Wiederherstellungen sind still. Erfolgreiche Welt-Meilensteine geben kurzes grünes Feedback. FCLResults.show ruft die gemeinsame Ergebnis-Rückmeldung auf; vorhandene Container-Buttons und Texte behalten ihre Standardwerte. Für zukünftige Spiele nicht zusätzlich money() aufrufen, wenn die Auszahlung schon über den zentralen Kassenstand gemeldet wird.

Feedback liegt innerhalb des aktiven Dialogs, damit native modale Dialoge es nicht verdecken. Es fängt keine Eingaben ab. Animationen räumen ihre Elemente auf; bei reduzierter Bewegung entfällt die Randwirkung, der Betrag bleibt als kurze statische Rückmeldung.

Training: Konto oben mittig mit derselben Münze. Nur die allererste erfolgreiche Dreierserie öffnet das große Ergebnisfenster mit Weiter Schießen / Zum Trainingsfeld. Bestehende Spielstände mit abgeschlossenen Serien gelten bereits als eingeführt. Danach und bei Fehlversuchen kurze Rückmeldung, nach 800 ms automatisch nächster Schuss. Drei Serienfelder sind eckig. Gesamt-Tore, Serie und Einmal-Auszahlungen bleiben gespeichert.
