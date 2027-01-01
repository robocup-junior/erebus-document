---
title: การบันทึกและเผยแพร่
---

เปิด **HTML replay recording** ก่อนแข่งขัน เมื่อจบแล้วให้เปิดรีเพลย์เพื่อตรวจคะแนนสุดท้ายและเหตุการณ์ ก่อนเผยแพร่ ให้ตรวจสอบว่าผู้จัดอนุญาตให้แชร์ได้ในขอบเขตใด

[เหตุการณ์ในการแข่งขันและการส่งออก CSV](/docs/match-studio/events/) · [การตรวจสอบแผนที่](/docs/match-studio/map-review/) · [ไฟล์ที่บันทึกไว้](/docs/match-studio/files/)

อัปโหลดโฟลเดอร์ `recording/` ทั้งโฟลเดอร์ไปยังเว็บเซิร์ฟเวอร์ ปรับ URL ตัวอย่างให้ตรงกับการแข่งขัน หน้าผลการแข่งขันสามารถอ่าน `match-result.json` เพื่อแสดงคะแนนได้

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

เปิดหน้าที่เผยแพร่แล้วในเบราว์เซอร์ที่รองรับ WebGL และเชื่อมต่ออินเทอร์เน็ต ทดสอบการเล่นและการข้ามไปยังช่วงต่าง ๆ ด้วยสิทธิ์เข้าถึงเดียวกับผู้ชม

[รีเพลย์ 3 มิติ](/docs/match-studio/replay/) · [การตั้งค่าการแข่งขัน](/docs/competition/organizers/)
