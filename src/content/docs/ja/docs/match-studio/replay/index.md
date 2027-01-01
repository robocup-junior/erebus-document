---
title: 3D リプレイ
---

ロボットと HUD の準備が整うと録画が始まります。時間切れや **Give up**、**Reset** で試合が終わった場合も、Erebus は録画を保存します。

**HTML replay recording** がオン（初期設定）なら、`match-results` 内の試合フォルダーから `recording/replay.html` を開きます。再生にはインターネット接続と WebGL が必要です。タイムラインをイベントの時刻に合わせ、視点を回転したり拡大したりしてロボットの位置を確認できます。

<img src="/images/erebus/replay-playback.gif" alt="3D リプレイの早送り、巻き戻し、視点の変更" width="900" height="750" loading="lazy" decoding="async" />

ペナルティーの直前まで巻き戻してみましょう。再生位置に合わせてイベントの表示が変わります。フィールドスコア、脱出ボーナス、地図ボーナスから最終得点の内訳を確認できます。

画面が空白の場合は WebGL とインターネット接続を確認してください。録画フォルダー全体を HTTP または HTTPS で配信することもできます。

[試合のイベントと CSV 出力](/docs/match-studio/events/) · [保存ファイル](/docs/match-studio/files/) · [録画と公開](/docs/competition/organizers/publishing/)
