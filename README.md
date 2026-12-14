# HD Clinic UI

ระบบบันทึกงานหน่วยไตเทียม (HTML ไฟล์เดียวต่อหน้า ข้อมูลเก็บใน localStorage ของเบราว์เซอร์ ยังไม่มีระบบหลังบ้าน)

**คู่มือการใช้งาน: [USAGE.md](USAGE.md)**

## เปิดดู

**https://qinkkung.github.io/HD-Clinic-UI/hd-today-prototype.html**

เข้าใช้งานได้เลยไม่ต้องเข้าสู่ระบบ ขอบัญชีแอดมินเฉพาะข้อมูลบุคลากร สต็อก และตั้งค่า

เปิดได้ทุกเครื่อง ทั้งคอมพิวเตอร์ แท็บเล็ต และมือถือ ไม่ต้องติดตั้งอะไร

- ดูแบบจอมือถือเทียบกัน: https://qinkkung.github.io/HD-Clinic-UI/hd-preview.html

## ข้อมูลตั้งต้น

- เปิดครั้งแรกในเบราว์เซอร์ใด ระบบจะใส่ข้อมูลตั้งต้นให้อัตโนมัติ (`hd-demo-seed.js`) เช่น บันทึกการฟอกของวันล่าสุด สต็อกยาแยกล็อต และค่าตั้งต้นการฟอกของคนไข้
- ข้อมูลที่แก้จะเก็บอยู่ในเบราว์เซอร์นั้นเท่านั้น ไม่ส่งไปที่ไหน และไม่ถูกทับด้วยข้อมูลตั้งต้นอีก
- อยากเริ่มใหม่: ล้างข้อมูลเว็บไซต์ (Site data) ของ qinkkung.github.io ในเบราว์เซอร์ แล้วเปิดลิงก์อีกครั้ง

## หน้าในระบบ

| หน้า | ไฟล์ |
|---|---|
| ตรวจเบิก · รายงาน | `hd-report-prototype.html` |
| บันทึกการฟอก | `hd-today-prototype.html` |
| เวชระเบียน | `hd-patients-prototype.html` |
| ตัวชี้วัด | `hd-qi-prototype.html` |
| สต็อก | `hd-stock-prototype.html` |
| บุคลากร | `hd-admin-prototype.html` |
| ตั้งค่า | `hd-settings-prototype.html` |

## เปิดในเครื่อง (ไม่จำเป็น)

```bash
python3 -m http.server 8765
```

แล้วเข้า http://localhost:8765/hd-today-prototype.html
