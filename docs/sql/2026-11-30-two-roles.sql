-- ลดบทบาทเหลือ 2 แบบ: super-admin (ผู้แก้ไขข้อมูล) และ viewer (ผู้ดูข้อมูล)
-- เทียบเท่า migration 2026_11_30_000003_reduce_to_two_roles สำหรับรันใน phpMyAdmin
-- สำรองฐานข้อมูลก่อนรัน

-- 1) ให้มีบทบาทใหม่ครบ
INSERT IGNORE INTO `roles` (`name`, `guard_name`, `created_at`, `updated_at`) VALUES
  ('super-admin', 'web', NOW(), NOW()),
  ('viewer', 'web', NOW(), NOW());
SET @editor = (SELECT `id` FROM `roles` WHERE `name` = 'super-admin' AND `guard_name` = 'web');
SET @viewer = (SELECT `id` FROM `roles` WHERE `name` = 'viewer' AND `guard_name` = 'web');

-- 2) ให้มีสิทธิ์ครบทุกตัว (เผื่อฐานข้อมูลไม่เคยถูก seed)
INSERT IGNORE INTO `permissions` (`name`, `guard_name`, `created_at`, `updated_at`)
SELECT CONCAT(m.module, '.', a.action), 'web', NOW(), NOW()
FROM (SELECT 'road-washings' AS module UNION ALL SELECT 'waterway-cleanings' UNION ALL SELECT 'road-sweepings'
      UNION ALL SELECT 'outsourced-cleanings' UNION ALL SELECT 'waste-collections' UNION ALL SELECT 'drain-cleanings'
      UNION ALL SELECT 'septic-pumpings' UNION ALL SELECT 'septic-treatments' UNION ALL SELECT 'waste-management-projects'
      UNION ALL SELECT 'cleaning-zones' UNION ALL SELECT 'waste-types' UNION ALL SELECT 'drain-work-types') m
CROSS JOIN (SELECT 'view' AS action UNION ALL SELECT 'create' UNION ALL SELECT 'update'
            UNION ALL SELECT 'delete' UNION ALL SELECT 'export') a;
INSERT IGNORE INTO `permissions` (`name`, `guard_name`, `created_at`, `updated_at`)
SELECT p.name, 'web', NOW(), NOW()
FROM (SELECT 'users.view' AS name UNION ALL SELECT 'users.create' UNION ALL SELECT 'users.update'
      UNION ALL SELECT 'users.disable' UNION ALL SELECT 'roles.view' UNION ALL SELECT 'roles.manage'
      UNION ALL SELECT 'audit-logs.view') p;

-- 3) ย้ายผู้ใช้: admin, staff -> super-admin ; auditor -> viewer
INSERT IGNORE INTO `model_has_roles` (`role_id`, `model_type`, `model_id`)
SELECT @editor, mhr.`model_type`, mhr.`model_id` FROM `model_has_roles` mhr
JOIN `roles` r ON r.`id` = mhr.`role_id` WHERE r.`name` IN ('admin', 'staff') AND r.`guard_name` = 'web';
INSERT IGNORE INTO `model_has_roles` (`role_id`, `model_type`, `model_id`)
SELECT @viewer, mhr.`model_type`, mhr.`model_id` FROM `model_has_roles` mhr
JOIN `roles` r ON r.`id` = mhr.`role_id` WHERE r.`name` = 'auditor' AND r.`guard_name` = 'web';

-- คนที่เคยมีทั้ง viewer/auditor และ admin/staff ให้เหลือแค่ super-admin
DELETE FROM `model_has_roles` WHERE `role_id` = @viewer AND (`model_type`, `model_id`) IN (
  SELECT t.`model_type`, t.`model_id` FROM (SELECT `model_type`, `model_id` FROM `model_has_roles` WHERE `role_id` = @editor) t);

-- 4) ลบบทบาทเก่า
DELETE mhr FROM `model_has_roles` mhr JOIN `roles` r ON r.`id` = mhr.`role_id` WHERE r.`name` IN ('admin', 'staff', 'auditor');
DELETE rhp FROM `role_has_permissions` rhp JOIN `roles` r ON r.`id` = rhp.`role_id` WHERE r.`name` IN ('admin', 'staff', 'auditor');
DELETE FROM `roles` WHERE `name` IN ('admin', 'staff', 'auditor');

-- 5) ตั้งสิทธิ์: super-admin ได้ทุกอย่าง ; viewer ดูและดาวน์โหลดรายงานได้อย่างเดียว
INSERT IGNORE INTO `role_has_permissions` (`permission_id`, `role_id`)
SELECT `id`, @editor FROM `permissions` WHERE `guard_name` = 'web';
DELETE FROM `role_has_permissions` WHERE `role_id` = @viewer;
INSERT IGNORE INTO `role_has_permissions` (`permission_id`, `role_id`)
SELECT `id`, @viewer FROM `permissions`
WHERE `guard_name` = 'web' AND (`name` LIKE '%.view' OR `name` LIKE '%.export')
  AND `name` NOT IN ('users.view', 'roles.view', 'audit-logs.view');

-- 6) ล้างแคชสิทธิ์ และบันทึกว่ารัน migration นี้แล้ว
DELETE FROM `cache` WHERE `key` LIKE '%spatie.permission.cache%';
INSERT INTO `migrations` (`migration`, `batch`)
SELECT x.`migration`, x.`batch`
FROM (SELECT '2026_11_30_000003_reduce_to_two_roles' AS `migration`, COALESCE(MAX(`batch`), 0) + 1 AS `batch` FROM `migrations`) x
WHERE NOT EXISTS (SELECT 1 FROM `migrations` WHERE `migration` = '2026_11_30_000003_reduce_to_two_roles');
