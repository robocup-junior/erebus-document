---
title: 월드 선택
---

**Worlds**를 누르면 다른 월드로 바꿀 수 있어요. 이름으로 월드를 검색하고 선택한 다음 **Load world**를 눌러요. [World Editor](/docs/tools/world-editor/)로 만든 자신의 월드를 추가할 수도 있어요.

![제어 창의 Worlds 패널](../../../../docs/getting-started/worlds.png)

Erebus v27에 포함된 월드는 다음과 같아요.

| 월드 | 용도 |
|---|---|
| `2027_d1r1.wbt`, `2027_d1r2.wbt`, `2027_d2r1.wbt`, `2027_d2r2.wbt` | 2027년 규칙의 예제 월드로, 접촉 타일과 가짜 피해자가 있어요 |
| `world1.wbt`, `world2.wbt` | 예제 월드. `world2.wbt`에는 구역 4가 있어요. |
| `world3.wbt`, `world4.wbt` | 더 큰 예제 월드로, **가짜 피해자**도 있어요 |
| `mapping_example_1.wbt` ~ `mapping_example_3.wbt` | 지도 작성을 테스트하는 월드. [지도 작성](/docs/rules/mapping/)을 참고하세요. |
| `mapping_example_1_cyan_tiles.wbt` | `mapping_example_1.wbt`에 접촉 타일 두 개를 더한 월드 |
| `NewPassages.wbt` | 구역 사이 통로의 예 |

배터리 교체를 시험하려면 `mapping_example_1_cyan_tiles.wbt`를 불러오세요. 로봇의 중심이 청록색 타일 안에 있는 상태로 시뮬레이션 시간 기준 5초 동안 정지하세요.

<img src="/images/erebus/battery-2027.gif" alt="청록색 타일에서 배터리 교체하기" width="900" height="964" loading="lazy" decoding="async" />

## 로봇을 원하는 위치로 직접 옮기기 {#manually-move-the-robot-where-you-want-it-to-go}

:::note[연습 전용]
시뮬레이션 창에서 로봇을 클릭하면 빨강, 초록, 파랑 화살표가 나타나요. 이 화살표를 마우스로 끌어서 로봇을 원하는 위치로 옮길 수 있어요. 프로그램이 시작될 때까지는 로봇이 표시되지 않는다는 점에 주의하세요.
:::

![Webots에서 선택한 로봇과 이동용 화살표](../../../../docs/getting-started/manual.png)

[로봇 설정](/docs/match-studio/robot-setup/) · [Match Studio](/docs/match-studio/)
