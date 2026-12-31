---
title: Neu in v27
description: Die Änderungen in Erebus v27 und den Regeln 2027, die deinen Roboter betreffen.
---

Für Erebus v27 gelten die Regeln von 2027. Hier siehst du, was sich beim Umstieg von v26 für deinen Roboter ändert.

| Thema | Bis 2026 | Ab 2027 |
|---|---|---|
| Akku | - | Neu: Der Roboter hat einen [Akku](/docs/rules/#the-battery), der sich mit der Geschwindigkeit seiner Motoren entlädt. Ist er leer, endet das Spiel. |
| Kontaktkacheln | - | Neu: cyanfarbene [Kontaktkacheln](/docs/rules/#contact-tiles). Wer 5 Sekunden lang darauf stillsteht, bekommt einen neuen Akku. Sie werden als `k` kartiert. |
| Sümpfe | Die Spielzeit läuft schneller: x5 beim ersten Betreten, bis zu x10 | Der Akku entlädt sich schneller. Die Spielzeit ist nicht betroffen. |
| Opfer | Symbole Φ, Ψ, Ω | [Smiley-Gesichter](/docs/rules/#smiley-victims): traurig (verletzt), neutral (stabil) und fröhlich (unverletzt). Sie werden weiterhin als `H`, `S`, `U` gemeldet. |
| Gefälschte Opfer | Dreidimensionale Symbole | Dreidimensionale Smiley-Gesichter |
| Spielinformationen | Die Antwort auf `G` ist 16 Byte lang | Die Antwort auf `G` ist 20 Byte lang und endet mit dem Akkustand. Siehe [Spielinformationen](/docs/programming/communication/#game-information). |
| Meldeabstand | Erebus v26 akzeptierte Meldungen bis 9 cm von der Markierung | Eine halbe Kachel (6 cm), wie in den Regeln |
| Bereiche | Vier Bereiche, Bereich 4 optional | Bis zu vier Bereiche: Bereich 1 gibt es immer, die Veranstalter können die Bereiche 2 bis 4 weglassen |
| Webots | R2023b | **R2025a** |
| Python | 3.9 oder neuer | 3.10 oder neuer |

[Dein erster Lauf](/docs/getting-started/) zeigt dir, wie du in Match Studio den Akkustand prüfst, Ereignisse als CSV exportierst und das Spiel in der 3D-Wiederholung ansiehst.

## Dein Programm aktualisieren {#updating-your-program}

1. Lies die Antwort auf `G` als 20 Byte. Ein Programm, das nur 16 Byte akzeptiert, erhält keine Spielinformationen mehr.
1. Behalte den Akkustand im Blick und plane deine Route so, dass der Roboter eine Kontaktkachel erreicht, bevor der Akku leer ist. Siehe [Akku](/docs/programming/battery/).
1. Nimm Kontaktkacheln als `k` in deine Karte auf.
1. Passe dein Programm so an, dass es die Opfer an ihren Gesichtsausdrücken erkennt. Die Buchstabencodes für die Meldung bleiben gleich.
1. Sowohl der Mittelpunkt des Roboters als auch die gemeldete Position dürfen höchstens eine halbe Kachelbreite (6 cm) von der Markierung entfernt sein.
1. Plane für Fahrten durch Sümpfe einen höheren Akkuverbrauch ein. Die Spielzeit läuft dort jetzt normal weiter.
1. Installiere Webots R2025a und Python 3.10 oder neuer, und prüfe, ob dein Programm noch funktioniert. Siehe [Installation](/docs/installation/).
