---
title: Match Studio
---

เมื่อโหลดเวิลด์ Match Studio จะเปิดในเบราว์เซอร์ หากไม่เปิด ให้คลิกขวาที่ Main Supervisor ใน Webots แล้วเลือก **Show Robot Window**

[การตั้งค่าหุ่นยนต์](/docs/match-studio/robot-setup/) · [การตั้งค่าขั้นสูง](/docs/match-studio/advanced-setup/) · [เวิลด์](/docs/match-studio/worlds/)

![หน้าต่างควบคุมระหว่างเกม พร้อมเหตุการณ์ของการแข่งขัน](../../../docs/getting-started/control_window_running.png)

| ส่วน | การใช้งาน |
|---|---|
| โลกและสถานะ | ชื่อของโลก และสถานะของการแข่งขัน: Ready, Running, Paused หรือ Finished |
| คะแนน | คะแนนปัจจุบัน |
| **Robot battery** | ระดับแบตเตอรี่ของหุ่นยนต์ เมื่อต่ำกว่า 20% จะแสดง "Low battery" ดู[แบตเตอรี่](/docs/programming/battery/) |
| **Simulation remaining** | เวลาของเกมที่เหลือ **Real-world allowance** แสดงว่าเวลาจริงที่เหลือมากกว่าเวลาของเกมที่เหลืออยู่เท่าใด เกมจะจบเมื่อเวลาใดเวลาหนึ่งหมด |
| **Match events** | ประวัติของการแข่งขัน เรียงจากล่าสุด **Export CSV** จะบันทึกเป็นไฟล์ |

เปิดแผงการตั้งค่าทีละแผง ใช้ปุ่มมุมขวาบนเพื่อเปิดหน้าต่างขนาดเล็ก หากหน้าต่างไม่ปรากฏ ให้อนุญาตป๊อปอัป

## ปุ่มควบคุมการแข่งขัน {#match-controls}

![ปุ่มควบคุมการแข่งขัน](../../../docs/getting-started/match-controls.png)

| ปุ่ม | การใช้งาน |
|---|---|
| **Run match** | เริ่มเกม หุ่นยนต์จะปรากฏในโลก และโปรแกรมของคุณจะเริ่มทำงาน |
| **Pause** | หยุดหุ่นยนต์ชั่วคราว กด **Run match** เพื่อทำต่อ |
| **Relocate** | ประกาศการไม่มีความคืบหน้า หุ่นยนต์จะย้ายกลับไปยังจุดตรวจล่าสุดที่ไปถึง และคุณเสีย 5 คะแนน |
| **Reset** | รีเซ็ตเกมและโลก |
| **Give up** | จบเกม |
| **Save map** | บันทึกผลของแผนที่ที่หุ่นยนต์ส่ง แล้วเปิดดู ดู[การส่งแผนที่](/docs/programming/map-bonus/) |

**ก่อนกด Reset**

[เหตุการณ์ในการแข่งขันและการส่งออก CSV](/docs/match-studio/events/) · [รีเพลย์ 3 มิติ](/docs/match-studio/replay/) · [การตรวจสอบแผนที่](/docs/match-studio/map-review/) · [ไฟล์ที่บันทึกไว้](/docs/match-studio/files/)

**References** ที่ด้านล่างของหน้าต่างจะพาไปยังบันทึกการเปลี่ยนแปลง เอกสารนี้ และเครื่องมือสำหรับสร้างโลกและหุ่นยนต์ หากต้องการสร้างโลกตามกติกาปี 2027 ให้ใช้ [World Editor](https://world.erebus.rcj.cloud/)

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
