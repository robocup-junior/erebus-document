---
title: Roboter einrichten
---

Drücke auf **Robot setup**, um dein Programm und deinen Roboter zu laden.

![Das Panel Robot setup, mit geladenem Programm und Roboter](../../../../docs/getting-started/robot-setup.png)

| Teil | Verwendung |
|---|---|
| **Controller** | **Load file** lädt das Programm deines Roboters. Python-Dateien werden so geladen, wie sie sind. C- und C++-Programme müssen vorher kompiliert werden. |
| **Robot JSON** | **Load file** lädt deinen Roboter, die mit dem [Robot Customizer](/docs/robot/customizer/) erstellte `.json`-Datei |
| **Keep files after Reset** | Lässt dein Programm und deinen Roboter geladen, wenn das Spiel zurückgesetzt wird. Standardmäßig eingeschaltet. |
| **Reload before Run** | Lädt dein Programm bei jedem Spielstart erneut aus **Original controller file**, damit deine neuesten Änderungen verwendet werden. Gib den Pfad der Datei auf dem Computer an, auf dem Webots läuft. |
| **Remote mode** | Lässt ein Programm, das außerhalb von Webots läuft, den Roboter steuern. Siehe [Remote Controller](/docs/competition/remote-controller/). **Keep on Reset** lässt es eingeschaltet, wenn das Spiel zurückgesetzt wird. |
| **Docker project path** | Ordner mit einem `Dockerfile`, um deinen Controller mit **Run Docker** in einem Container auszuführen. Siehe das Repository [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles). Das ist optional. |

**Standard** · Keep files after Reset (Ein) · Reload before Run (Aus) · Remote mode → Keep on Reset (Aus)

| Keep files after Reset | Reload before Run | Nächstes Spiel |
| --- | --- | --- |
| Aus | Aus | Lade beide Dateien erneut. |
| Ein | Aus | Beide Kopien bleiben erhalten. Änderungen an den Originalen werden ignoriert. |
| Aus | Ein | Der Controller wird von der Festplatte geladen. Wähle die JSON-Datei des Roboters erneut aus. |
| Ein | Ein | Beide Kopien bleiben erhalten. Die Controller-Kopie wird von der Festplatte aktualisiert. |

Gib unter **Original controller file** den Pfad auf dem Rechner an, auf dem Webots läuft. Relative Pfade beziehen sich auf den Erebus-Projektordner. Die Dateiauswahl im Browser lädt nur eine Kopie hoch.

Der Controller wird nur bei einem neuen lokalen Start neu geladen. Beim Fortsetzen nach einer Pause und im **Remote mode** entfällt dieser Schritt. Fehlt eine Datei, prüfe den Pfad unter **Robot setup**. Programmfehler findest du in der Webots-Konsole.

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · kompilierte ausführbare Datei ohne Dateiendung

<img src="/images/erebus/setup-walkthrough.gif" alt="Roboter einrichten, Controller neu laden und eine Welt suchen" width="900" height="964" loading="lazy" decoding="async" />

[Erweiterte Einstellungen](/docs/match-studio/advanced-setup/) · [Welten](/docs/match-studio/worlds/)
