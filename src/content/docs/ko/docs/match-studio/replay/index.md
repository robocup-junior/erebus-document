---
title: 3D 리플레이
---

로봇과 HUD가 준비되면 녹화가 시작돼요. 시간이 다 되거나 **Give up** 또는 **Reset**을 눌러 경기가 끝나도 Erebus가 녹화 파일을 저장해요.

기본 설정인 **HTML replay recording**이 켜져 있으면 `match-results` 아래의 경기 폴더에서 `recording/replay.html`을 여세요. 재생하려면 인터넷 연결과 WebGL이 필요해요. 타임라인을 이벤트 시점으로 끌어 옮기고 화면을 회전하거나 확대해 로봇의 위치를 확인하세요.

<img src="/images/erebus/replay-playback.gif" alt="3D 리플레이에서 앞뒤로 이동하고 시점 바꾸기" width="900" height="750" loading="lazy" decoding="async" />

페널티를 받기 직전으로 되감아 보세요. 재생 위치에 따라 이벤트 목록이 바뀌어요. 필드 점수와 탈출 보너스, 지도 보너스를 비교하면 총점이 어떻게 계산됐는지 알 수 있어요.

화면이 비어 있으면 WebGL과 인터넷 연결을 확인하세요. 녹화 폴더 전체를 HTTP나 HTTPS로 제공할 수도 있어요.

[경기 이벤트와 CSV 내보내기](/docs/match-studio/events/) · [저장된 파일](/docs/match-studio/files/) · [녹화 및 공개](/docs/competition/organizers/publishing/)
