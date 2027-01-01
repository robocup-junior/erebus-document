---
title: Configuración de la batería
---

Edita el siguiente archivo en el servidor y reinicia Main Supervisor. Estos son los valores predeterminados de v27.0.0. Sigue el reglamento del evento y aplica la misma configuración a todos los campos.

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` define cuánto tiempo debe permanecer inmóvil el robot, en segundos.

A 6,28 rad/s, dos ruedas motrices consumen 0,02 puntos porcentuales de batería cada 16 ms, es decir, 1,25 por segundo. Cada rueda motriz adicional aumenta el consumo. Por defecto, el consumo en reposo y el de los sensores son nulos.

En los pantanos, el consumo de los motores se multiplica por cinco. Para probar el cambio, descarga un poco la batería y detén el robot en la misma casilla cian durante cinco segundos seguidos de simulación. Si se mueve o se reubica, la cuenta vuelve a empezar.

<img src="/images/erebus/battery-2027.gif" alt="Cambio de batería en una casilla cian" width="900" height="964" loading="lazy" decoding="async" />

[Mundos](/docs/match-studio/worlds/) · [Configuración de la competición](/docs/competition/organizers/)
