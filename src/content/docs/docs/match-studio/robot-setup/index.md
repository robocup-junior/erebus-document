---
title: Robot setup
---

Press **Robot setup** to load your program and your robot.

![The Robot setup panel, with a program and a robot loaded](../../getting-started/robot-setup.png)

| Part | Use |
|---|---|
| **Controller** | **Load file** loads the program of your robot. Python files are loaded as they are. C and C++ programs must be compiled first. |
| **Robot JSON** | **Load file** loads your robot, the `.json` file made with the [Robot Customizer](/docs/robot/customizer/) |
| **Keep files after Reset** | Keeps your program and robot loaded when the game is reset. On by default. |
| **Reload before Run** | Loads your program again from **Original controller file** each time you run a match, so that your latest changes are used. Write the path of the file on the computer that runs Webots. |
| **Remote mode** | Lets a program running outside Webots control the robot. See [Remote Controller](/docs/competition/remote-controller/). **Keep on Reset** keeps it on when the game is reset. |
| **Docker project path** | Folder with a `Dockerfile`, to run your controller in a container with **Run Docker**. See the [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles) repository. This is optional. |

**Default** · Keep files after Reset (On) · Reload before Run (Off) · Remote mode → Keep on Reset (Off)

| Keep files after Reset | Reload before Run | Next match |
| --- | --- | --- |
| Off | Off | Load both files again. |
| On | Off | Reuse both copies. Changes to the originals are ignored. |
| Off | On | Reload the controller from disk and select the robot JSON again. |
| On | On | Keep both copies and refresh the controller from disk. |

Enter the path in **Original controller file** on the computer running Webots. Relative paths start in the Erebus project folder. Selecting a file in the browser only uploads a copy.

Reloading applies to a new local run. Resuming after a pause and using **Remote mode** skip this step. If a file is missing, check the path in **Robot setup**. Check the Webots console for program errors.

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · compiled executable without a file extension

<img src="/images/erebus/setup-walkthrough.gif" alt="Robot setup, controller reload and world search" width="900" height="964" loading="lazy" decoding="async" />

[Advanced setup](/docs/match-studio/advanced-setup/) · [Worlds](/docs/match-studio/worlds/)
