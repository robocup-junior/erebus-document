---
title: 녹화 및 공개
---

경기 전에 **HTML replay recording**을 켜세요. 경기가 끝나면 리플레이를 열어 최종 점수와 이벤트를 확인하세요. 공개하기 전에 주최 측이 허용한 공유 범위를 확인하세요.

[경기 이벤트와 CSV 내보내기](/docs/match-studio/events/) · [지도 검토](/docs/match-studio/map-review/) · [저장된 파일](/docs/match-studio/files/)

`recording/` 폴더 전체를 웹 서버에 업로드하세요. 예시 URL을 해당 경기에 맞게 바꾸세요. 결과 페이지에서 `match-result.json`을 읽어 점수를 표시할 수 있어요.

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

인터넷에 연결된 WebGL 지원 브라우저에서 공개 페이지를 여세요. 관람자와 같은 접근 권한으로 재생과 구간 이동을 시험하세요.

[3D 리플레이](/docs/match-studio/replay/) · [대회 환경 설정](/docs/competition/organizers/)
