---
title: 고급 설정
---

기본적으로 **Show head-up display**와 **HTML replay recording**이 켜져 있어요. Webots의 HUD에는 경과 시간이, Match Studio에는 남은 시간이 표시돼요.

| 설정 | 기본값 | 용도 |
| --- | --- | --- |
| Show head-up display | 켜짐 | Webots 창에 점수, 시간, 최근 이벤트를 표시해요 |
| Automatic camera | 꺼짐 | 시점이 로봇을 따라가게 해요 |
| HTML replay recording | 켜짐 | 경기마다 대화형 3D 리플레이를 `match-results` 폴더에 저장해요 |
| Automatic map result | 꺼짐 | 로봇이 지도를 제출하면 바로 지도의 결과를 저장하고 열어요 |
| Disable automatic LoP | 꺼짐 | 20초 후의 자동 진행 불능을 꺼요. 디버깅 전용이에요. |
| Enable debugging | 꺼짐 | Webots 콘솔에 추가 정보를 출력해요. 예를 들어 벽 토큰 보고가 거부된 이유 같은 것이에요 |

![제어 창의 Advanced setup 패널](../../../../docs/getting-started/settings.png)

HUD에는 최근 이벤트 세 개가 표시돼요. HUD를 숨겨도 녹화는 계속돼요. 대회에서는 **Disable automatic LoP**를 꺼 두세요.

![Webots의 점수와 경과 시간](../../../../docs/getting-started/webots-hud.png)

[경기 이벤트와 CSV 내보내기](/docs/match-studio/events/) · [3D 리플레이](/docs/match-studio/replay/) · [지도 검토](/docs/match-studio/map-review/)
