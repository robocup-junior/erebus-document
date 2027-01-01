---
title: Match events and CSV
---

While the game is running, the match events appear at the bottom of the window. They tell you exactly why you gained or lost points, so they are the best tool to check your program.

![The control window during a game, with the match events](../../getting-started/control_window_running.png)

**Before Reset**

Before pressing **Reset**, use **Export CSV** to save the events in chronological order. The timestamps show elapsed match time. Reset clears the list. Erebus also writes a log to `game/logs` when the game ends.

The panel shows the newest event first. The UTF-8 CSV starts with the oldest event. Use `Timestamp` to find the same moment in the replay and `Event` to check the score change.

![Webots HUD with the score, elapsed time and a checkpoint event](../../getting-started/webots-hud.png)

The HUD shows the three most recent events. You can hide it without stopping the recording. For competition runs, leave **Disable automatic LoP** off.

[3D replay](/docs/match-studio/replay/) · [Saved files](/docs/match-studio/files/)
