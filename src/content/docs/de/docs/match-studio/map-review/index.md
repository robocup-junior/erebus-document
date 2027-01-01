---
title: Kartenauswertung
---

Drücke im Steuerfenster auf **Save map**, um zu sehen, wie deine Karte bewertet wurde. Erebus speichert das Ergebnis im Ordner `map` des Spiels in `match-results` und öffnet es in deinem Browser. Mit **Automatic map result** in **Advanced setup** öffnet es sich, sobald die Karte bewertet ist.

Speichere die Karte **vor Reset**. Zum erneuten Anzeigen öffnest du `map/map-review.html` im Spielordner. Bewahre den Ordner `map` separat auf, wenn du die Wiederholung teilst. Die ZIP-Datei enthält nur die Wiederholung.

Nach der Auswertung kannst du die angenommene Karte auch dann speichern, wenn der Roboter bereits entfernt wurde. Der Speicherordner bleibt gleich. Eine abgelehnte Karte überschreibt die angenommene Karte nicht.

![Die Kartenprüfung des Beispiels: Jede Zelle ist richtig](../../../../docs/programming/map-bonus/map-review.png)

Falsche Zellen sind rot markiert.

Wähle eine Zelle aus, um den eingereichten und den erwarteten Wert an den ursprünglichen Koordinaten zu vergleichen. Du kannst die Karte in 90°-Schritten drehen, zoomen, verschieben oder einpassen. Nur in beiden Karten leere Außenränder werden abgeschnitten. Zellen außerhalb des Vergleichs sind gesondert markiert.

**Save matrix** speichert die Karte, die dein Roboter gesendet hat, und **Save PNG** speichert das Bild.

<img src="/images/erebus/map-review.gif" alt="Fehlende cyanfarbene Kachel prüfen, Karte drehen und zoomen" width="900" height="830" loading="lazy" decoding="async" />

[Gespeicherte Dateien](/docs/match-studio/files/) · [3D-Wiedergabe](/docs/match-studio/replay/)
