---
title: 比赛环境设置
---

所有服务器都应使用相同的 Webots 版本和图形设置。参赛队入场前，用远程控制器进行一场测试赛，检查摄像头画面、计时器和事件导出功能。

为参赛队提供一个 RJ-45 网口。参赛队在自己的电脑上运行控制器并连接比赛服务器。 [Remote Controller](/docs/competition/remote-controller/)

## OpenGL 设置 {#opengl-settings}
除非组织者另行公布，否则会使用以下设置。它们会影响摄像头看到的画面，所以请用这些设置进行测试。你可以在 Webots 首选项（Preferences）的 OpenGL 标签页中找到它们。

| 设置 | 值 |
|---|---|
| Ambient Occlusion | Low |
| Texture Quality | Low |
| Max Texture Filtering | 4 |
| Shadows | Disabled |
| Anti-aliasing | Disabled |

确认已加载指定的世界和机器人，并已启用自动 LoP 检测和录制。重置前请导出 CSV，如果地图已评分，还要保存地图。

[高级设置](/docs/match-studio/advanced-setup/) · [电池设置](/docs/competition/organizers/battery/) · [录制与发布](/docs/competition/organizers/publishing/)
