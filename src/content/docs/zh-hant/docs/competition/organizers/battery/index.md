---
title: 電池設定
---

在伺服器上編輯以下檔案，然後重新啟動 Main Supervisor。以下是 v27.0.0 的預設值。請遵守賽事規則，所有場地都要套用相同設定。

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` 用來設定機器人必須靜止的秒數。

兩個驅動輪以 6.28 rad/s 轉動時，電量每 16 ms 降低 0.02 個百分點，也就是每秒降低 1.25 個百分點。額外的驅動輪也會耗電。待機與感測器的預設耗電量都為零。

在沼澤中，馬達耗電量會增為平時的 5 倍。測試更換電池時，先消耗少許電量，再讓機器人在同一塊青色地磚上連續靜止 5 秒，以模擬時間為準。機器人移動或被重新放置後就會重新計時。

<img src="/images/erebus/battery-2027.gif" alt="在青色地磚上更換電池" width="900" height="964" loading="lazy" decoding="async" />

[選擇世界](/docs/match-studio/worlds/) · [比賽環境設定](/docs/competition/organizers/)
