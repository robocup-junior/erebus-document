---
title: Spielereignisse und CSV-Export
---

Während das Spiel läuft, erscheinen die Spielereignisse unten im Fenster. Sie zeigen dir genau, warum du Punkte gewonnen oder verloren hast, und sind daher das beste Werkzeug, um dein Programm zu prüfen.

![Das Steuerfenster während eines Spiels, mit den Spielereignissen](../../../../docs/getting-started/control_window_running.png)

**Vor dem Zurücksetzen**

Speichere die Ereignisse vor **Reset** mit **Export CSV** in zeitlicher Reihenfolge. Die Zeitstempel geben die verstrichene Spielzeit an. **Reset** löscht die Liste. Am Spielende schreibt Erebus außerdem ein Protokoll nach `game/logs`.

Im Fenster steht das neueste Ereignis oben, in der UTF-8-CSV-Datei das älteste. Mit `Timestamp` findest du die Stelle in der Wiedergabe. Unter `Event` siehst du, wie sich der Punktestand geändert hat.

![Punktestand und verstrichene Zeit in Webots](../../../../docs/getting-started/webots-hud.png)

Das HUD zeigt die letzten drei Ereignisse. Du kannst es ausblenden, ohne die Aufzeichnung zu unterbrechen. Lass **Disable automatic LoP** im Wettbewerb ausgeschaltet.

[3D-Wiedergabe](/docs/match-studio/replay/) · [Gespeicherte Dateien](/docs/match-studio/files/)
