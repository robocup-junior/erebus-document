---
title: 경기 이벤트와 CSV 내보내기
---

게임이 진행되는 동안 창 아래쪽에 경기 이벤트가 표시돼요. 점수를 얻거나 잃은 이유를 정확히 알려 주기 때문에, 프로그램을 확인하는 데 가장 좋은 도구예요.

![게임 중의 제어 창과 경기 이벤트](../../../../docs/getting-started/control_window_running.png)

**Reset을 누르기 전에**

**Reset**을 누르면 목록이 지워지므로 먼저 **Export CSV**로 이벤트를 시간순으로 저장하세요. 시간은 경기 시작부터 경과한 시간을 나타내요. 경기가 끝나면 Erebus가 `game/logs`에도 로그를 저장해요.

패널에는 최신 이벤트부터, UTF-8 CSV 파일에는 가장 오래된 이벤트부터 표시돼요. `Timestamp`로 리플레이에서 같은 시점을 찾고 `Event`로 점수 변화를 확인하세요.

![Webots의 점수와 경과 시간](../../../../docs/getting-started/webots-hud.png)

HUD에는 최근 이벤트 세 개가 표시돼요. HUD를 숨겨도 녹화는 계속돼요. 대회에서는 **Disable automatic LoP**를 꺼 두세요.

[3D 리플레이](/docs/match-studio/replay/) · [저장된 파일](/docs/match-studio/files/)
