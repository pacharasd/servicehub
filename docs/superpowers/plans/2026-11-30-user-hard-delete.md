# User Hard Delete Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ผู้ดูแลระบบลบบัญชีผู้ใช้ออกจากฐานข้อมูลจริงได้ทุกบัญชี

**Architecture:** migration เปลี่ยน FK `created_by`/`updated_by` เป็น `nullOnDelete`; endpoint `DELETE /api/users/{user}` พร้อมกันพลาดและ audit log; ปุ่มลบ + กล่องยืนยันใน `src/views/users.js`

**Tech Stack:** Laravel + Spatie Permission + Fortify, vanilla JS (Vite → `public/dist`)

**Spec:** `docs/superpowers/specs/2026-11-30-user-hard-delete-design.md`

## Global Constraints
- ข้อความผู้ใช้เป็นภาษาไทย
- สิทธิ์: ใช้ permission เดิม `users.disable` (ไม่เพิ่ม permission ใหม่)
- ตาราง: `road_washings, waterway_cleanings, road_sweepings, outsourced_cleanings, waste_collections, drain_cleanings, septic_pumpings, septic_treatments, waste_management_projects`

## Review Focus
- ลบผู้ใช้ที่มีงาน soft-deleted อยู่ → ต้องลบได้ (FK ยังผูกแถวที่ soft delete)
- ลบผู้ใช้ที่กำลังล็อกอินอยู่ → session ของเขาต้องหาย
- ลบ admin คนสุดท้ายที่ role เป็น `admin` (ไม่ใช่ `super-admin`) → ต้องนับรวมทั้งสอง role
- audit log ของการกระทำเก่าที่ผู้ใช้ถูกลบเป็น actor → ยังอยู่, actor_id = null
- ลบ user id ที่ไม่มี → 404

---

### Task 1: FK nullOnDelete migration

**Files:**
- Create: `database/migrations/2026_11_30_000001_null_on_delete_activity_users.php`
- Test: `tests/Feature/UserDeletionTest.php`

- [ ] Step 1: test `test_deleting_user_nulls_activity_authorship` — สร้าง user, insert แถว `road_washings` (และแถว soft-deleted) ที่ `created_by`/`updated_by` = user, `$user->delete()`; assert แถวยังอยู่ และ `created_by`, `updated_by` เป็น null. เปิด `PRAGMA foreign_keys = ON` บน sqlite ตามแบบ `UserLifecycleSecurityTest`
- [ ] Step 2: `php artisan test --filter=UserDeletionTest` → FAIL (constraint)
- [ ] Step 3: migration loop ทุกตาราง: `dropForeign([$col])` แล้ว `foreign($col)->references('id')->on('users')->nullOnDelete()`; `down()` กลับเป็น `restrictOnDelete()`
- [ ] Step 4: test → PASS
- [ ] Step 5: commit

### Task 2: DELETE endpoint

**Files:**
- Create: `app/Http/Requests/DeleteUserRequest.php` (authorize: `users.disable`, แบบเดียวกับ `ToggleUserStatusRequest`)
- Modify: `app/Http/Controllers/Api/UserController.php` เพิ่ม `destroy(DeleteUserRequest $request, User $user): JsonResponse`
- Modify: `routes/api.php` → `Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('api.users.destroy');`
- Modify: `app/Services/AuditLogService.php` เพิ่ม `logUserDeleted(User $targetUser, ?User $actor = null): AuditLog` action `user.deleted`, before = `['username','name','roles']`, after = null
- Test: `tests/Feature/UserDeletionTest.php`

**Produces:** `DELETE /api/users/{id}` → 200 `{message: 'ลบบัญชีผู้ใช้เรียบร้อยแล้ว'}`; 422 key `user`

- [ ] Step 1: tests
  - `test_admin_deletes_user` → 200, `assertDatabaseMissing('users', ['id'=>…])`, session rows ของ user หาย, audit log `user.deleted` มี username
  - `test_cannot_delete_self` → 422 ข้อความ `ไม่สามารถลบบัญชีของตนเองได้`
  - `test_cannot_delete_last_administrator` → 422 `ไม่สามารถลบผู้ดูแลระบบคนสุดท้ายได้` (นับ `User::role(['super-admin','admin'])`)
  - `test_staff_cannot_delete` → 403
  - `test_missing_user_returns_404`
- [ ] Step 2: run → FAIL
- [ ] Step 3: implement ใน `DB::transaction`: เช็คกันพลาด, log audit ก่อน (target_user_id ใน audit ต้องไม่ผูก FK ที่ block — ถ้าผูกให้เก็บเป็น null + เก็บ username ใน before), `DB::table('sessions')->where('user_id',$id)->delete()`, `$user->syncRoles([])`, `$user->delete()`
- [ ] Step 4: run → PASS, และ `php artisan test` ทั้งหมดผ่าน
- [ ] Step 5: commit

### Task 3: ปุ่มลบในหน้าเว็บ

**Files:**
- Modify: `src/views/users.js` (แถวปุ่มบรรทัด ~209, handler แบบ `um-reset-password` ~345/532)
- Build: `npm run build` → `public/dist`

- [ ] Step 1: ปุ่ม `data-action="um-delete"` สีแดง ข้อความ "ลบ" แสดงเมื่อ `canDo('users.disable') && !isSelf`
- [ ] Step 2: กดแล้วเปิดกล่องยืนยันแบบเดียวกับ reset: "ลบบัญชี {name} ถาวร? งานที่บัญชีนี้บันทึกไว้จะไม่แสดงชื่อผู้บันทึก และย้อนกลับไม่ได้" → `DELETE apiUsersUrl('/'+id)` → toast message → โหลดรายการใหม่; error 422 แสดงข้อความจาก server
- [ ] Step 3: `npm run build`, เปิด `localhost/Servicehub/#/users` ตรวจ: ลบบัญชีทดสอบได้, ไม่มีปุ่มลบที่แถวตัวเอง
- [ ] Step 4: commit
