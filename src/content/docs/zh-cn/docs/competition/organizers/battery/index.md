---
title: 电池设置
---

在服务器上编辑以下文件，然后重启 Main Supervisor。以下为 v27.0.0 的默认值。请遵守赛事规则，确保所有场地采用相同的配置。

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` 用于设置机器人需要保持静止的秒数。

两个驱动轮以 6.28 rad/s 转动时，电量每 16 ms 下降 0.02 个百分点，即每秒下降 1.25 个百分点。额外的驱动轮也会耗电。默认情况下，待机和传感器的耗电量均为零。

在沼泽中，电机耗电量增至平时的 5 倍。测试更换电池时，先消耗少量电量，再让机器人在同一块青色地砖上按仿真时间连续静止 5 秒。机器人移动或被重新放置后，等待时间会重新计算。

<img src="/images/erebus/battery-2027.gif" alt="在青色地砖上更换电池" width="900" height="964" loading="lazy" decoding="async" />

[选择世界](/docs/match-studio/worlds/) · [比赛环境设置](/docs/competition/organizers/)
