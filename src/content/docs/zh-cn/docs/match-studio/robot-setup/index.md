---
title: 机器人设置
---

按 **Robot setup** 来加载你的程序和机器人。

![已加载程序和机器人的 Robot setup 面板](../../../../docs/getting-started/robot-setup.png)

| 部分 | 用途 |
|---|---|
| **Controller** | **Load file** 加载机器人的程序。Python 文件可以直接加载。C 和 C++ 程序必须先编译。 |
| **Robot JSON** | **Load file** 加载你的机器人，即用[机器人定制器](/docs/robot/customizer/)制作的 `.json` 文件 |
| **Keep files after Reset** | 重置比赛时保持程序和机器人的加载状态。默认开启。 |
| **Reload before Run** | 每次运行比赛时，都从 **Original controller file** 重新加载程序，以使用你最新的修改。请填写运行 Webots 的计算机上该文件的路径。 |
| **Remote mode** | 让在 Webots 外部运行的程序控制机器人。参见[远程控制器](/docs/competition/remote-controller/)。**Keep on Reset** 会在重置比赛时保持开启。 |
| **Docker project path** | 含有 `Dockerfile` 的文件夹，用 **Run Docker** 在容器中运行你的控制器。参见 [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles) 仓库。这是可选的。 |

**默认值** · Keep files after Reset (开) · Reload before Run (关) · Remote mode → Keep on Reset (关)

| Keep files after Reset | Reload before Run | 下一场比赛 |
| --- | --- | --- |
| 关 | 关 | 重新加载两个文件。 |
| 开 | 关 | 沿用两个副本，原文件的修改不会生效。 |
| 关 | 开 | 从磁盘重新加载控制器。请重新选择机器人的 JSON 文件。 |
| 开 | 开 | 保留两个副本，并从磁盘更新控制器。 |

在 **Original controller file** 中填写运行 Webots 的计算机上的文件路径。相对路径以 Erebus 项目文件夹为起点。在浏览器中选择文件只会上传一个副本。

只有开始新的本地比赛时才会重新加载。暂停后继续比赛或使用 **Remote mode** 时会跳过这一步。如果找不到文件，请检查 **Robot setup** 中的路径。程序错误可在 Webots 控制台中查看。

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · 编译后不带扩展名的可执行文件

<img src="/images/erebus/setup-walkthrough.gif" alt="设置机器人、重新加载控制器和搜索世界" width="900" height="964" loading="lazy" decoding="async" />

[高级设置](/docs/match-studio/advanced-setup/) · [选择世界](/docs/match-studio/worlds/)
