---
title: Akkueinstellungen
---

Bearbeite die folgende Datei auf dem Server und starte Main Supervisor neu. Hier siehst du die Standardwerte für v27.0.0. Beachte die Wettbewerbsregeln und richte alle Spielfelder gleich ein.

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` legt die erforderliche Standzeit in Sekunden fest.

Bei 6,28 rad/s verbrauchen zwei angetriebene Räder alle 16 ms 0,02 Prozentpunkte der Akkuladung, also 1,25 Prozentpunkte pro Sekunde. Weitere angetriebene Räder erhöhen den Verbrauch. Im Leerlauf und für Sensoren liegt er standardmäßig bei null.

Im Sumpf verfünffacht sich der Motorverbrauch. Entlade den Akku zum Testen etwas und bleibe fünf Sekunden Simulationszeit lang auf derselben cyanfarbenen Kachel stehen. Bei Bewegung oder Umsetzen beginnt die Wartezeit von vorn.

<img src="/images/erebus/battery-2027.gif" alt="Akkuwechsel auf einer cyanfarbenen Kachel" width="900" height="964" loading="lazy" decoding="async" />

[Welten](/docs/match-studio/worlds/) · [Wettbewerbseinstellungen](/docs/competition/organizers/)
