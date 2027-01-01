---
title: 대회 환경 설정
---

모든 서버에서 Webots 버전과 그래픽 설정을 통일하세요. 참가 팀이 입장하기 전에 원격 컨트롤러로 시험 경기를 진행해 카메라 영상, 타이머, 이벤트 내보내기를 확인하세요.

팀에 RJ-45 포트 하나를 제공하세요. 팀은 자체 컴퓨터에서 컨트롤러를 실행하고 경기 서버에 연결해요. [Remote Controller](/docs/competition/remote-controller/)

## OpenGL 설정 {#opengl-settings}
주최 측이 따로 공지하지 않으면 다음 설정을 사용해요. 카메라에 보이는 모습에 영향을 주므로, 이 설정으로 테스트하세요. Webots 환경 설정(Preferences)의 OpenGL 탭에서 찾을 수 있어요.

| 설정 | 값 |
|---|---|
| Ambient Occlusion | Low |
| Texture Quality | Low |
| Max Texture Filtering | 4 |
| Shadows | Disabled |
| Anti-aliasing | Disabled |

승인된 월드와 로봇이 로드됐는지, 자동 LoP 감지와 녹화가 켜져 있는지 확인하세요. 초기화하기 전에 CSV를 내보내고 채점된 지도가 있으면 저장하세요.

[고급 설정](/docs/match-studio/advanced-setup/) · [배터리 설정](/docs/competition/organizers/battery/) · [녹화 및 공개](/docs/competition/organizers/publishing/)
