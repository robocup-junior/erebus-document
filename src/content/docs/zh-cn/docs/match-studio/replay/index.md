---
title: 3D 回放
---

机器人和 HUD 就绪后，录制随即开始。比赛结束时，Erebus 会完成录像保存，包括时间耗尽或点击 **Give up**、**Reset** 的情况。

默认开启 **HTML replay recording**。在 `match-results` 下找到本场比赛的文件夹，打开 `recording/replay.html`。播放器需要联网并支持 WebGL。将时间轴滑块拖到某个事件，再旋转或缩放视图以查看机器人的位置。

<img src="/images/erebus/replay-playback.gif" alt="在 3D 回放中快进、回退和切换视角" width="900" height="750" loading="lazy" decoding="async" />

将回放拖到受罚前一刻。事件列表会随播放进度更新。对照场地得分、离场奖励和地图奖励，就能核对总分。

如果播放器一片空白，请检查 WebGL 和网络连接。也可以通过 HTTP 或 HTTPS 提供整个录像文件夹。

[比赛事件与 CSV 导出](/docs/match-studio/events/) · [保存的文件](/docs/match-studio/files/) · [录制与发布](/docs/competition/organizers/publishing/)
