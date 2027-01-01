---
title: Match Studio
---

Match Studio opens in your browser when you load a world. If it stays closed, right-click Main Supervisor in Webots and select **Show Robot Window**.

[Robot setup](/docs/match-studio/robot-setup/) · [Advanced setup](/docs/match-studio/advanced-setup/) · [Worlds](/docs/match-studio/worlds/)

![The control window during a game, with the match events](../getting-started/control_window_running.png)

| Part | Use |
|---|---|
| World and status | The name of the world, and the state of the match: Ready, Running, Paused or Finished |
| Score | The current score |
| **Robot battery** | The battery level of the robot. It shows "Low battery" below 20%. See [Battery](/docs/programming/battery/). |
| **Simulation remaining** | The game time left. **Real-world allowance** shows how much more real time is left than game time. The game ends when either of them runs out. |
| **Match events** | The history of the match, newest first. **Export CSV** saves it as a file. |

Open one setup panel at a time. Use the button at the top right for a compact window. Allow pop-ups if it does not open.

## Match controls

![The match controls](../getting-started/match-controls.png)

| Button | Use |
|---|---|
| **Run match** | Starts the game. The robot appears in the world, and your program starts. |
| **Pause** | Stops the robot temporarily. Press **Run match** to continue. |
| **Relocate** | Calls a lack of progress: the robot moves back to the last checkpoint it reached, and you lose 5 points |
| **Reset** | Resets the game, and the world |
| **Give up** | Ends the game |
| **Save map** | Saves the result of the map your robot submitted, and opens it. See [Submitting the map](/docs/programming/map-bonus/). |

**Before Reset**

[Match events and CSV](/docs/match-studio/events/) · [3D replay](/docs/match-studio/replay/) · [Map review](/docs/match-studio/map-review/) · [Saved files](/docs/match-studio/files/)

The **References** at the bottom of the window lead to the changelog, this documentation and the tools for making worlds and robots. To make worlds with the 2027 rules, use the [World Editor](https://world.erebus.rcj.cloud/).

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
