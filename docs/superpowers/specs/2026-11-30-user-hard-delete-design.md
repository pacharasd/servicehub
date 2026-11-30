# ลบบัญชีผู้ใช้ (hard delete) — design

## Intent
ผู้ดูแลระบบลบบัญชีผู้ใช้ออกจากฐานข้อมูลจริงได้จากหน้า "จัดการผู้ใช้งาน" ทุกบัญชี รวมถึงบัญชีที่เคยบันทึกงาน

## Approaches
- A: ลบได้เฉพาะบัญชีที่ไม่มีงานผูก — ไม่เลือก (ผู้ใช้ต้องการลบได้ทุกบัญชี)
- **B (เลือก):** เปลี่ยน FK `created_by` / `updated_by` ในตารางงานเป็น `nullOnDelete` แล้วลบจริง — ข้อเสีย: งานเก่าไม่รู้ผู้บันทึก ย้อนกลับไม่ได้

## Design
- Migration ใหม่: drop + recreate FK `created_by`, `updated_by` ทุกตารางที่เป็น `restrictOnDelete` → `nullOnDelete` (audit_logs.actor_id เป็น nullOnDelete อยู่แล้ว)
- API: `DELETE /api/users/{user}` ใน `UserController@destroy` สิทธิ์เดียวกับจัดการผู้ใช้
- กันพลาด: ห้ามลบตัวเอง, ห้ามลบผู้ดูแลสูงสุดคนสุดท้าย (422 ข้อความไทย)
- ใน transaction: บันทึก audit log (ชื่อ/username ของบัญชีที่ลบ) ก่อน แล้วลบ sessions, passkeys/roles ที่ผูก, แล้วลบ user
- หน้าเว็บ: ปุ่ม "ลบ" สีแดงในคอลัมน์การดำเนินการ (ไม่แสดงกับบัญชีตัวเอง) → กล่องยืนยันระบุชื่อบัญชีและบอกว่าย้อนกลับไม่ได้ → ลบแล้วรีเฟรชรายการ
- Tests: ลบสำเร็จ, งานเดิมยังอยู่และ created_by เป็น null, ลบตัวเองไม่ได้, ลบ admin คนสุดท้ายไม่ได้, staff ลบไม่ได้, มี audit log

## Builder's calls
- ชื่อ/ข้อความปุ่มและกล่องยืนยัน, รูปแบบ audit log ตาม `AuditLogService` เดิม
