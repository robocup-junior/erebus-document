---
title: Aufzeichnen und Veröffentlichen
---

Aktiviere vor dem Spiel **HTML replay recording**. Prüfe anschließend in der Wiedergabe den Endstand und die Ereignisse. Kläre vor der Veröffentlichung, welche Freigaben der Veranstalter erteilt hat.

[Spielereignisse und CSV-Export](/docs/match-studio/events/) · [Kartenauswertung](/docs/match-studio/map-review/) · [Gespeicherte Dateien](/docs/match-studio/files/)

Lade den gesamten Ordner `recording/` auf einen Webserver hoch. Passe die Beispiel-URL an das Spiel an. Eine Ergebnisseite kann den Punktestand aus `match-result.json` auslesen.

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

Öffne die veröffentlichte Seite in einem Browser mit WebGL und Internetzugang. Teste die Wiedergabe und das Springen zu anderen Zeitpunkten mit denselben Zugriffsrechten wie dein Publikum.

[3D-Wiedergabe](/docs/match-studio/replay/) · [Wettbewerbseinstellungen](/docs/competition/organizers/)
