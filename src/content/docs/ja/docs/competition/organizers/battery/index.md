---
title: バッテリーの設定
---

サーバー上の次のファイルを編集し、Main Supervisor を再起動します。以下は v27.0.0 の初期値です。大会規則に従い、すべてのフィールドに同じ設定を適用してください。

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` で、交換に必要な停止時間を秒単位で指定します。

駆動輪 2 輪が 6.28 rad/s で回転すると、残量は 16 ms あたり 0.02 ポイント、1 秒あたり 1.25 ポイント減ります。駆動輪を追加するとその分も消費します。初期設定では待機中とセンサーの消費量はゼロです。

沼地ではモーターの消費量が 5 倍になります。交換のテストでは残量を少し減らし、同じシアンのタイル上でシミュレーション時間の 5 秒間、動かずに待ちます。移動や再配置があると計測は最初からやり直しです。

<img src="/images/erebus/battery-2027.gif" alt="シアンのタイル上でのバッテリー交換" width="900" height="964" loading="lazy" decoding="async" />

[ワールドの選択](/docs/match-studio/worlds/) · [競技環境の設定](/docs/competition/organizers/)
