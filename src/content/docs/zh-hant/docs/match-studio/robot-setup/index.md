---
title: 機器人設定
---

按 **Robot setup** 來載入你的程式和機器人。

![已載入程式和機器人的 Robot setup 面板](../../../../docs/getting-started/robot-setup.png)

| 部分 | 用途 |
|---|---|
| **Controller** | **Load file** 載入機器人的程式。Python 檔案可以直接載入。C 和 C++ 程式必須先編譯。 |
| **Robot JSON** | **Load file** 載入你的機器人，也就是用[機器人客製化工具](/docs/robot/customizer/)做的 `.json` 檔案 |
| **Keep files after Reset** | 重設比賽時保持程式和機器人的載入狀態。預設開啟。 |
| **Reload before Run** | 每次執行比賽時，都從 **Original controller file** 重新載入程式，以使用你最新的修改。請填寫執行 Webots 的電腦上該檔案的路徑。 |
| **Remote mode** | 讓在 Webots 外部執行的程式控制機器人。請參閱[遠端控制器](/docs/competition/remote-controller/)。**Keep on Reset** 會在重設比賽時保持開啟。 |
| **Docker project path** | 含有 `Dockerfile` 的資料夾，用 **Run Docker** 在容器中執行你的控制器。請參閱 [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles) 儲存庫。這是選用的。 |

**預設值** · Keep files after Reset (開啟) · Reload before Run (關閉) · Remote mode → Keep on Reset (關閉)

| Keep files after Reset | Reload before Run | 下一場比賽 |
| --- | --- | --- |
| 關閉 | 關閉 | 重新載入兩個檔案。 |
| 開啟 | 關閉 | 沿用兩份副本，原始檔案的變更不會生效。 |
| 關閉 | 開啟 | 從磁碟重新載入控制器。請重新選取機器人的 JSON 檔。 |
| 開啟 | 開啟 | 保留兩份副本，並從磁碟更新控制器。 |

請在 **Original controller file** 填入執行 Webots 的電腦上的檔案路徑。相對路徑以 Erebus 專案資料夾為起點。在瀏覽器中選取檔案只會上傳一份副本。

只有在本機開始新比賽時才會重新載入。暫停後繼續比賽或使用 **Remote mode** 時會略過這個步驟。若找不到檔案，請檢查 **Robot setup** 中的路徑。程式錯誤可在 Webots 主控台查看。

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · 編譯後沒有副檔名的執行檔

<img src="/images/erebus/setup-walkthrough.gif" alt="設定機器人、重新載入控制器及搜尋世界" width="900" height="964" loading="lazy" decoding="async" />

[進階設定](/docs/match-studio/advanced-setup/) · [選擇世界](/docs/match-studio/worlds/)
