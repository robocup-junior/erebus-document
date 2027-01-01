---
title: การตั้งค่าหุ่นยนต์
---

กด **Robot setup** เพื่อโหลดโปรแกรมและหุ่นยนต์ของคุณ

![แผง Robot setup ที่โหลดโปรแกรมและหุ่นยนต์แล้ว](../../../../docs/getting-started/robot-setup.png)

| ส่วน | การใช้งาน |
|---|---|
| **Controller** | **Load file** ใช้โหลดโปรแกรมของหุ่นยนต์ ไฟล์ Python โหลดได้ตามเดิม โปรแกรม C และ C++ ต้องคอมไพล์ก่อน |
| **Robot JSON** | **Load file** ใช้โหลดหุ่นยนต์ของคุณ คือไฟล์ `.json` ที่สร้างด้วย [Robot Customizer](/docs/robot/customizer/) |
| **Keep files after Reset** | คงโปรแกรมและหุ่นยนต์ที่โหลดไว้เมื่อรีเซ็ตเกม เปิดอยู่เป็นค่าเริ่มต้น |
| **Reload before Run** | โหลดโปรแกรมใหม่จาก **Original controller file** ทุกครั้งที่รันการแข่งขัน เพื่อใช้การแก้ไขล่าสุด ให้เขียนพาธของไฟล์บนคอมพิวเตอร์ที่รัน Webots |
| **Remote mode** | ให้โปรแกรมที่รันอยู่นอก Webots ควบคุมหุ่นยนต์ได้ ดู[รีโมตคอนโทรลเลอร์](/docs/competition/remote-controller/) **Keep on Reset** จะคงสถานะเปิดไว้เมื่อรีเซ็ตเกม |
| **Docker project path** | โฟลเดอร์ที่มี `Dockerfile` สำหรับรันคอนโทรลเลอร์ในคอนเทนเนอร์ด้วย **Run Docker** ดูรีโพซิทอรี [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles) ส่วนนี้ไม่บังคับ |

**ค่าเริ่มต้น** · Keep files after Reset (เปิด) · Reload before Run (ปิด) · Remote mode → Keep on Reset (ปิด)

| Keep files after Reset | Reload before Run | การแข่งขันครั้งถัดไป |
| --- | --- | --- |
| ปิด | ปิด | โหลดทั้งสองไฟล์อีกครั้ง |
| เปิด | ปิด | ใช้สำเนาทั้งสองต่อไป การแก้ไขไฟล์ต้นฉบับจะไม่มีผล |
| ปิด | เปิด | ระบบโหลดคอนโทรลเลอร์จากดิสก์อีกครั้ง ให้เลือกไฟล์ JSON ของหุ่นยนต์ใหม่ |
| เปิด | เปิด | เก็บสำเนาทั้งสองไว้และอัปเดตคอนโทรลเลอร์จากดิสก์ |

ในช่อง **Original controller file** ให้ระบุพาธของไฟล์บนเครื่องที่รัน Webots พาธสัมพัทธ์จะเริ่มจากโฟลเดอร์โปรเจกต์ Erebus การเลือกไฟล์ผ่านเบราว์เซอร์จะอัปโหลดเพียงสำเนา

ระบบจะโหลดไฟล์ใหม่เมื่อเริ่มการแข่งขันครั้งใหม่บนเครื่องเท่านั้น หากเล่นต่อหลังหยุดชั่วคราวหรือใช้ **Remote mode** ระบบจะข้ามขั้นตอนนี้ หากไม่พบไฟล์ ให้ตรวจสอบพาธใน **Robot setup** ส่วนข้อผิดพลาดของโปรแกรมให้ดูที่คอนโซลของ Webots

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · ไฟล์ปฏิบัติการที่คอมไพล์แล้วและไม่มีนามสกุล

<img src="/images/erebus/setup-walkthrough.gif" alt="การตั้งค่าหุ่นยนต์ โหลดคอนโทรลเลอร์ใหม่ และค้นหาเวิลด์" width="900" height="964" loading="lazy" decoding="async" />

[การตั้งค่าขั้นสูง](/docs/match-studio/advanced-setup/) · [เวิลด์](/docs/match-studio/worlds/)
