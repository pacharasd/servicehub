---
version: 1
slug: "src-dashboard-js"
primary_target: "src/dashboard.js"
related_targets: ["resources/views/auth/layout.blade.php","resources/views/auth/login.blade.php","src/style.css","src/components/navigation.js","src/views/activities.js","src/reports.js"]
---

# Surface Brief: ServiceHub Application & Auth Surfaces

## Scope and Visitor Mode
- **Primary Target:** `src/dashboard.js`
- **Related Targets:** auth layout/login, `src/style.css`, `src/typography.css`, `src/components/navigation.js`, `src/views/activities.js`, `src/reports.js`, `src/views/*.js`
- **Mode:** `operate`

## Audience, Job, Action & Constraints
- **Audience:** เจ้าหน้าที่ฝ่ายบริการและผู้บริหารเทศบาลนครนนทบุรี ใช้งานบนคอมพิวเตอร์สำนักงานใต้ไฟนีออน (ธีมสว่าง)
- **Task (most frequent):** หน้ารายการงาน + ฟอร์มบันทึก (เช่น งานสูบสิ่งปฏิกูล) รองลงมาคือแดชบอร์ด
- **User answers (2026-11-30):** ตอนนี้ "เรียบ/จืดเกินไป"; หน้าสำคัญที่สุดคือหน้ารายการและฟอร์ม; ห้ามดูหวือหวาแบบสตาร์ทอัป; สีเขียวเทศบาลเข้มเป็นข้อกำหนด (ไม่เอากรมท่า-ทอง)
- **Constraints:** รักษา DOM contracts, `data-action`, `aria-*`, WCAG 2.2 AA, `@media print` A4 landscape; ตำแหน่งเมนูและปุ่มเดิม

## Direction contract

THESIS: ระบบงานบริการที่อ่านเหมือนแผนผังเส้นทางเรือด่วนเจ้าพระยา (ท่าเรือนนทบุรี N30 ปลายสาย): กลุ่มงานคือสายเรือ หมวดงานคือท่าที่จอด ปฏิเสธการ์ดลอยตัวสีรุ้งและหน้าราชการจืดแบบแม่แบบ
OWN-WORLD: แถบข้างเขียวเทศบาลเข้ม `#0A2A25` เส้นสายทองหม่น `#A8873A` จุดท่าเรือวงแหวนขาว, พื้นงานเทาอมเขียวอ่อน `#F3F4F1` แผงขาวคั่นเส้นบาง 1px มุม 4–6px, ป้ายหมายเลขท่า (เช่น `3.2`) กรอบเหลี่ยมพื้นเขียวตัวเลขขาวแบบป้ายท่าเรือ, IBM Plex Sans Thai ตัวเลข tabular, เขียวใช้กับสิ่งที่กดได้เท่านั้น ทองเป็นเส้นอย่างเดียว
STORY: เจ้าหน้าที่รู้ทันทีว่าตนอยู่ "ท่า" ไหนของสายงานใด บันทึกงานรายวันได้เร็ว อ่านยอดรวมพร้อมหน่วยท้ายตารางได้โดยไม่ต้องคำนวณเอง
FIRST VIEWPORT: ซ้าย: แถบข้างเขียวเข้ม ตราเทศบาล + สำนักฯ เส้นทอง แล้วเมนูกลุ่มงานวาดเป็นเส้นสายแนวตั้ง หมวดงานเป็นจุดท่า ท่าปัจจุบันเป็นจุดทึบ. ขวา: หัวหน้าเป็นป้ายท่า (ป้ายหมายเลขท่า + ชื่อหมวด + สายงาน·หน่วย) ปุ่ม "เพิ่มข้อมูล" ขวาบน, แถบตัวกรองแถวเดียว, ตารางหัวเขียวเข้มพร้อมแถวยอดรวมชิดขวาพร้อมหน่วย. Signature move: เส้นสายและป้ายหมายเลขท่าเดียวกันในเมนู หัวหน้า และ breadcrumb
RAISES: totals ชิดขวาแน่นพร้อมหน่วย (from cassette j-card); เส้นกริดจัดแนวเดียวทั้งหน้า (from crouwel grid); เขียวสงวนให้สิ่งที่กดได้ (from warm consumer app); แถวที่โฟกัส/เลือกยกเด่นชัด (from streaming wall); ลำดับชั้นด้วยขนาดตัวเลขใหญ่-เล็ก (from variable font specimen)
FORM: ป้ายและแผนผังเส้นทางท่าเรือด่วนเจ้าพระยา (Chao Phraya pier-line signage), position 7 on grounded list, seed:240d9f230958ad53
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
