---
title: 지도 검토
---

제어 창에서 **Save map**을 누르면 지도가 어떻게 채점됐는지 볼 수 있어요. Erebus는 결과를 `match-results`에 있는 경기의 `map` 폴더에 저장하고 브라우저에서 열어요. **Advanced setup**의 **Automatic map result**를 켜면 지도가 평가되자마자 열려요.

**Reset을 누르기 전에** 지도를 저장하세요. 다시 보려면 경기 폴더에서 `map/map-review.html`을 여세요. ZIP 파일에는 리플레이만 들어 있으므로 공유할 때 `map` 폴더는 따로 보관하세요.

채점이 끝나면 로봇이 제거된 뒤에도 접수된 지도를 저장할 수 있어요. 여러 번 저장해도 폴더는 같아요. 나중에 제출한 지도가 거부되면 기존 지도는 그대로 유지돼요.

![예제의 지도 확인 화면: 모든 셀이 정답이에요](../../../../docs/programming/map-bonus/map-review.png)

틀린 셀은 빨간색으로 표시돼요.

셀을 선택하면 원래 좌표에서 제출한 값과 정답을 비교할 수 있어요. 지도를 90°씩 회전하거나 확대, 축소, 이동할 수 있고 화면에 맞출 수도 있어요. 두 지도에서 모두 비어 있는 바깥 여백만 잘려요. 비교 대상이 아닌 셀은 따로 표시돼요.

**Save matrix**는 로봇이 보낸 지도를, **Save PNG**는 그림을 저장해요.

<img src="/images/erebus/map-review.gif" alt="지도에서 빠진 청록색 타일 확인하기, 지도 회전 및 확대하기" width="900" height="830" loading="lazy" decoding="async" />

[저장된 파일](/docs/match-studio/files/) · [3D 리플레이](/docs/match-studio/replay/)
