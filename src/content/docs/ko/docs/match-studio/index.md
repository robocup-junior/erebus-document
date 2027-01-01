---
title: Match Studio
---

월드를 불러오면 브라우저에서 Match Studio가 열려요. 열리지 않으면 Webots에서 Main Supervisor를 마우스 오른쪽 버튼으로 클릭하고 **Show Robot Window**를 선택하세요.

[로봇 설정](/docs/match-studio/robot-setup/) · [고급 설정](/docs/match-studio/advanced-setup/) · [월드 선택](/docs/match-studio/worlds/)

![게임 중의 제어 창과 경기 이벤트](../../../docs/getting-started/control_window_running.png)

| 부분 | 용도 |
|---|---|
| 월드와 상태 | 월드의 이름과 경기 상태: Ready, Running, Paused 또는 Finished |
| 점수 | 현재 점수 |
| **Robot battery** | 로봇의 배터리 잔량. 20% 아래로 내려가면 "Low battery"라고 표시돼요. [배터리](/docs/programming/battery/)를 참고하세요. |
| **Simulation remaining** | 남은 게임 시간. **Real-world allowance**는 남은 실제 시간이 게임 시간보다 얼마나 더 많은지 보여 줘요. 둘 중 하나라도 다 되면 게임이 끝나요. |
| **Match events** | 경기 기록으로, 최신 항목이 맨 위에 있어요. **Export CSV**로 파일에 저장할 수 있어요. |

설정 패널은 한 번에 하나씩 여세요. 오른쪽 위 버튼을 누르면 작은 창이 열려요. 창이 뜨지 않으면 팝업을 허용하세요.

## 경기 조작 {#match-controls}

![경기 조작 버튼](../../../docs/getting-started/match-controls.png)

| 버튼 | 용도 |
|---|---|
| **Run match** | 게임을 시작해요. 로봇이 월드에 나타나고 프로그램이 시작돼요. |
| **Pause** | 로봇을 잠시 멈춰요. 계속하려면 **Run match**를 눌러요. |
| **Relocate** | 진행 불능을 선언해요. 로봇이 마지막으로 도착한 체크포인트로 돌아가고, 5점을 잃어요 |
| **Reset** | 게임과 월드를 리셋해요 |
| **Give up** | 게임을 끝내요 |
| **Save map** | 로봇이 제출한 지도의 결과를 저장하고 열어요. [지도 제출](/docs/programming/map-bonus/)을 참고하세요. |

**Reset을 누르기 전에**

[경기 이벤트와 CSV 내보내기](/docs/match-studio/events/) · [3D 리플레이](/docs/match-studio/replay/) · [지도 검토](/docs/match-studio/map-review/) · [저장된 파일](/docs/match-studio/files/)

창 아래쪽의 **References**에서 변경 기록, 이 문서, 월드와 로봇을 만드는 도구로 이동할 수 있어요. 2027년 규칙으로 월드를 만들려면 [World Editor](https://world.erebus.rcj.cloud/)를 사용하세요.

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
