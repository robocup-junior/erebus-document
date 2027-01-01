---
title: 3D replay
---

Recording starts once the robot and HUD are ready. Erebus finishes writing the recording when the run ends, including on timeout, **Give up** or **Reset**.

With **HTML replay recording** enabled (the default), open `recording/replay.html` in the match folder under `match-results`. The viewer needs internet access and WebGL. Drag the timeline to an event, then rotate or zoom the view to inspect the robot’s position.

<img src="/images/erebus/replay-playback.gif" alt="Seeking, rewinding and inspecting the 3D replay" width="900" height="750" loading="lazy" decoding="async" />

Seek backwards to just before a penalty. The event list follows playback. Compare the final field score, exit bonus and map bonus to see how the total was calculated.

If the viewer is blank, check WebGL and internet access. You can also serve the complete recording folder over HTTP or HTTPS.

[Match events and CSV](/docs/match-studio/events/) · [Saved files](/docs/match-studio/files/) · [Recording and publishing](/docs/competition/organizers/publishing/)
