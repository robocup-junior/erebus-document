---
title: Map review
---

Press **Save map** in the control window to see how your map was scored. Erebus saves the result in the `map` folder of the match, in `match-results`, and opens it in your browser. With **Automatic map result** in **Advanced setup**, it opens as soon as the map is evaluated.

Save the map **before Reset**. To reopen it, go to the match folder and open `map/map-review.html`. Keep the `map` folder separately when sharing a replay. The recording ZIP contains only the replay.

After evaluation you can still save the accepted map even if the robot has been removed. Repeated saves use the same folder. A rejected submission cannot replace the accepted one.

![The map review of the example: every cell is correct](../../programming/map-bonus/map-review.png)

Wrong cells are marked in red.

Select a cell to compare the submitted and expected values at its original coordinates. Rotate in 90° steps, zoom, pan or fit the map. Only outer margins empty in both maps are cropped. Cells outside the comparison are marked separately.

**Save matrix** saves the map your robot sent, and **Save PNG** saves the picture.

<img src="/images/erebus/map-review.gif" alt="Checking a missing cyan tile, rotating and zooming the map" width="900" height="830" loading="lazy" decoding="async" />

[Saved files](/docs/match-studio/files/) · [3D replay](/docs/match-studio/replay/)
