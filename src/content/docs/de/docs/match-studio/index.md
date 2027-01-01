---
title: Match Studio
---

Wenn du eine Welt lädst, öffnet sich Match Studio im Browser. Falls das Fenster ausbleibt, klicke in Webots mit der rechten Maustaste auf Main Supervisor und wähle **Show Robot Window**.

[Roboter einrichten](/docs/match-studio/robot-setup/) · [Erweiterte Einstellungen](/docs/match-studio/advanced-setup/) · [Welten](/docs/match-studio/worlds/)

![Das Steuerfenster während eines Spiels, mit den Spielereignissen](../../../docs/getting-started/control_window_running.png)

| Teil | Verwendung |
|---|---|
| Welt und Status | Der Name der Welt und der Zustand des Spiels: Ready, Running, Paused oder Finished |
| Punktzahl | Die aktuelle Punktzahl |
| **Robot battery** | Der Akkustand des Roboters. Unter 20 % zeigt er „Low battery“ an. Siehe [Akku](/docs/programming/battery/). |
| **Simulation remaining** | Die verbleibende Spielzeit. **Real-world allowance** zeigt, wie viel mehr Echtzeit als Spielzeit übrig ist. Das Spiel endet, wenn eine der beiden abläuft. |
| **Match events** | Der Verlauf des Spiels, das Neueste zuerst. **Export CSV** speichert ihn als Datei. |

Öffne jeweils nur einen Einstellungsbereich. Über die Schaltfläche oben rechts öffnest du ein kompaktes Fenster. Erlaube bei Bedarf Pop-ups.

## Spielsteuerung {#match-controls}

![Die Spielsteuerung](../../../docs/getting-started/match-controls.png)

| Schaltfläche | Verwendung |
|---|---|
| **Run match** | Startet das Spiel. Der Roboter erscheint in der Welt, und dein Programm startet. |
| **Pause** | Hält den Roboter vorübergehend an. Drücke **Run match**, um fortzufahren. |
| **Relocate** | Ruft einen fehlenden Fortschritt aus: Der Roboter kehrt zum letzten erreichten Checkpoint zurück, und du verlierst 5 Punkte |
| **Reset** | Setzt das Spiel und die Welt zurück |
| **Give up** | Beendet das Spiel |
| **Save map** | Speichert das Ergebnis der Karte, die dein Roboter abgegeben hat, und öffnet es. Siehe [Die Karte abgeben](/docs/programming/map-bonus/). |

**Vor dem Zurücksetzen**

[Spielereignisse und CSV-Export](/docs/match-studio/events/) · [3D-Wiedergabe](/docs/match-studio/replay/) · [Kartenauswertung](/docs/match-studio/map-review/) · [Gespeicherte Dateien](/docs/match-studio/files/)

Die **References** unten im Fenster führen zum Changelog, zu dieser Dokumentation und zu den Werkzeugen zum Erstellen von Welten und Robotern. Um Welten mit den Regeln 2027 zu erstellen, nutze den [World Editor](https://world.erebus.rcj.cloud/).

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
