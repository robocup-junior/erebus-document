---
title: Battery configuration
---

Edit the following file on the server, then restart Main Supervisor. These are the v27.0.0 defaults. Follow the event rules and apply the same configuration to every field.

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` sets the required stop time in seconds.

At 6.28 rad/s a pair of driven wheels consumes 0.02 percentage points per 16 ms, or 1.25 points per second. Extra driven wheels also consume power. Passive and sensor drain default to zero.

Swamps multiply motor drain by five. To test replacement, discharge the battery slightly, then stop on one cyan tile for five uninterrupted simulated seconds. Movement or relocation restarts the wait.

<img src="/images/erebus/battery-2027.gif" alt="Battery replacement on a cyan tile" width="900" height="964" loading="lazy" decoding="async" />

[Worlds](/docs/match-studio/worlds/) · [Competition settings](/docs/competition/organizers/)
