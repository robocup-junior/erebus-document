---
title: 배터리 설정
---

서버에서 다음 파일을 수정하고 Main Supervisor를 다시 시작하세요. 아래는 v27.0.0의 기본값이에요. 대회 규정을 따르고 모든 경기장에 같은 설정을 적용하세요.

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime`은 로봇이 정지해 있어야 하는 시간을 초 단위로 지정해요.

구동 바퀴 두 개가 6.28 rad/s로 회전하면 배터리 잔량이 16 ms마다 0.02%포인트, 초당 1.25%포인트씩 줄어요. 구동 바퀴를 추가하면 전력도 더 소모돼요. 대기 전력과 센서 소비 전력의 기본값은 0이에요.

늪에서는 모터의 전력 소모량이 5배가 돼요. 교체를 시험하려면 배터리를 조금 사용한 뒤 같은 청록색 타일에서 시뮬레이션 시간으로 5초 동안 계속 정지하세요. 로봇이 움직이거나 재배치되면 대기 시간을 처음부터 다시 재요.

<img src="/images/erebus/battery-2027.gif" alt="청록색 타일에서 배터리 교체하기" width="900" height="964" loading="lazy" decoding="async" />

[월드 선택](/docs/match-studio/worlds/) · [대회 환경 설정](/docs/competition/organizers/)
