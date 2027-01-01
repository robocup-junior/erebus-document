---
title: 录制与发布
---

赛前开启 **HTML replay recording**。赛后打开回放，核对最终得分和事件。发布前请确认主办方允许的分享范围。

[比赛事件与 CSV 导出](/docs/match-studio/events/) · [地图核对](/docs/match-studio/map-review/) · [保存的文件](/docs/match-studio/files/)

将整个 `recording/` 文件夹上传到 Web 服务器。根据比赛实际路径修改示例中的 URL。成绩页面可以读取 `match-result.json` 来显示分数。

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

在支持 WebGL 且能联网的浏览器中打开已发布的页面。使用与观众相同的访问权限，测试播放和跳转功能。

[3D 回放](/docs/match-studio/replay/) · [比赛环境设置](/docs/competition/organizers/)
