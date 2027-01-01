---
title: Recording and publishing
---

Enable **HTML replay recording** before the match. After the run, open the replay and verify its final score and events. Check the organizer’s sharing permissions before publishing.

[Match events and CSV](/docs/match-studio/events/) · [Map review](/docs/match-studio/map-review/) · [Saved files](/docs/match-studio/files/)

Upload the complete `recording/` folder to a web server. Adapt the example URL to your match. A results page can read `match-result.json` to display the score.

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

Open the hosted page in a browser with WebGL and internet access. Verify playback and seeking with the same access rights as your audience.

[3D replay](/docs/match-studio/replay/) · [Competition settings](/docs/competition/organizers/)
