# Home-Bildschirm-Vorfuehrungen

Zwei zwoelf Sekunden lange stumme Beispielclips fuer Safari/iPhone und Chrome/Android. Das sind selbst gezeichnete Menuebeispiele mit vorhandenen Spielgrafiken, keine Betriebssystem-Aufnahmen. Genaue Menues unterscheiden sich nach Version. Paralleltext bleibt zur Orientierung erhalten.

Erzeugung: `node create-install-videos.cjs` im Projektordner. Benoetigt vorhandenes Chrome und FFmpeg; bei anderem Installationspfad `FFMPEG_PATH` setzen. `install-demo-source.js` zeichnet die Beispielansichten. Die Quelldateien sind reproduzierbar; MP4s und Poster sind die im Spiel geladenen Dateien. Vorfuehrung nutzt vorhandene Intro-/Icon-/Hintergrundbilder. Keine externe Bibliothek oder zusaetzlicher Analysedienst.

Referenzen zur Bedienung:
- https://support.apple.com/de-de/guide/iphone/iphea86e5236/ios
- https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=de

Format: H.264, yuv420p, 768x432, 15 FPS, faststart, ohne Audiospur. Beide Clips zusammen rund 303 KB. Je ein Poster fuer Ladezeit/reduzierte Bewegung. Browserseitig muted/playsinline/loop; Abspielen laesst sich pausieren und laeuft nach dem Schliessen nicht weiter.

Ab 0.131: Video vergroessern unter dem Clip. iPhone nutzt nach Moeglichkeit den nativen Video-Vollbildplayer, Android/andere passende Browser die Fullscreen-API mit navigationUI hide. Falls nicht moeglich, grosse Ansicht innerhalb der App mit Zurueck zur Erklaerung. Derselbe Videoknoten bleibt bestehen, Position/Pause werden erhalten. Verlassen des Hinweises raeumt einen aktiven Vollbildmodus auf. Keine erzwungene Geraetedrehung.

API-Referenzen:
- https://developer.mozilla.org/en-US/docs/Web/API/Element/requestFullscreen
- https://developer.apple.com/documentation/webkitjs/htmlvideoelement/1633500-webkitenterfullscreen
