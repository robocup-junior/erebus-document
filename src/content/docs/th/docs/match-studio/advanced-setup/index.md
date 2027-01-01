---
title: การตั้งค่าขั้นสูง
---

ค่าเริ่มต้นเปิดทั้ง **Show head-up display** และ **HTML replay recording** โดย HUD ใน Webots แสดงเวลาที่ผ่านไป ส่วน Match Studio แสดงเวลาที่เหลือ

| การตั้งค่า | ค่าเริ่มต้น | การใช้งาน |
| --- | --- | --- |
| Show head-up display | เปิด | แสดงคะแนน เวลา และเหตุการณ์ล่าสุดในหน้าต่างของ Webots |
| Automatic camera | ปิด | ทำให้มุมมองติดตามหุ่นยนต์ |
| HTML replay recording | เปิด | บันทึกการแข่งขันแต่ละครั้งเป็นรีเพลย์ 3 มิติแบบโต้ตอบได้ในโฟลเดอร์ `match-results` |
| Automatic map result | ปิด | บันทึกและเปิดผลของแผนที่ทันทีที่หุ่นยนต์ส่งแผนที่ |
| Disable automatic LoP | ปิด | ปิดการไม่มีความคืบหน้าอัตโนมัติหลังผ่านไป 20 วินาที ใช้สำหรับดีบักเท่านั้น |
| Enable debugging | ปิด | แสดงข้อมูลเพิ่มเติมในคอนโซลของ Webots เช่น สาเหตุที่การรายงานสัญลักษณ์บนผนังถูกปฏิเสธ |

![แผง Advanced setup ของหน้าต่างควบคุม](../../../../docs/getting-started/settings.png)

HUD แสดงเหตุการณ์ล่าสุดสามรายการ คุณซ่อน HUD ได้โดยไม่ต้องหยุดบันทึก ระหว่างการแข่งขันให้ปิด **Disable automatic LoP** ไว้

![คะแนนและเวลาที่ผ่านไปใน Webots](../../../../docs/getting-started/webots-hud.png)

[เหตุการณ์ในการแข่งขันและการส่งออก CSV](/docs/match-studio/events/) · [รีเพลย์ 3 มิติ](/docs/match-studio/replay/) · [การตรวจสอบแผนที่](/docs/match-studio/map-review/)
