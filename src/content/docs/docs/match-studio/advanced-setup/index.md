---
title: Advanced setup
---

By default, **Show head-up display** and **HTML replay recording** are on. The HUD shows elapsed time in Webots. Match Studio shows the time remaining.

| Setting | Default | Use |
| --- | --- | --- |
| Show head-up display | On | Shows the score, the time and the latest events in the Webots window |
| Automatic camera | Off | Makes the view follow the robot |
| HTML replay recording | On | Saves each match as an interactive 3D replay in the `match-results` folder |
| Automatic map result | Off | Saves and opens the result of the map as soon as the robot submits it |
| Disable automatic LoP | Off | Stops the automatic lack of progress after 20 seconds. Only for debugging. |
| Enable debugging | Off | Prints extra information in the Webots console, for example why a wall token report was rejected |

![The Advanced setup panel of the control window](../../getting-started/settings.png)

The HUD shows the three most recent events. You can hide it without stopping the recording. For competition runs, leave **Disable automatic LoP** off.

![Webots HUD with the score, elapsed time and a checkpoint event](../../getting-started/webots-hud.png)

[Match events and CSV](/docs/match-studio/events/) · [3D replay](/docs/match-studio/replay/) · [Map review](/docs/match-studio/map-review/)
