import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><body></body>', { url: 'http://localhost/Servicehub/' });
globalThis.window = dom.window; globalThis.document = dom.window.document;
window.serviceHubUser = { roles: ['viewer'], permissions: ['fermentation-ponds.view'] };

const { pondsPage, pondDetail } = await import('../../src/views/ponds.js');

const ponds = Array.from({ length: 31 }, (_, i) => {
  const number = i + 1;
  return {
    id: 100 + number, number, name: `บ่อ ${number}`, row: number <= 16 ? 1 : 2, position: number <= 16 ? number : number - 16,
    status: number === 5 ? 'fermenting' : number === 6 ? 'ready' : 'empty',
    cycle_start: number === 5 ? '2026-11-20' : number === 6 ? '2026-10-01' : null,
    ready_on: number === 5 ? '2026-12-18' : number === 6 ? '2026-10-29' : null,
    last_fill: number === 5 ? '2026-11-25' : null,
    days_left: number === 5 ? 17 : number === 6 ? 0 : null,
    volume: number === 5 ? 15.5 : number === 6 ? 8 : 0, fills: number === 5 ? 2 : number === 6 ? 1 : 0,
  };
});

test('pit map lays out 16 + 15 pits in order, each with a sand bed below it', () => {
  const doc = new JSDOM(pondsPage({ ponds, meta: { ferment_days: 28 }, selected: null })).window.document;
  const rows = [...doc.querySelectorAll('.pond-row-grid')];
  assert.equal(rows.length, 2);
  assert.deepEqual([...rows[0].querySelectorAll('.pond-tile-number')].map(n => n.textContent), Array.from({ length: 16 }, (_, i) => String(i + 1)));
  assert.deepEqual([...rows[1].querySelectorAll('.pond-tile-number')].map(n => n.textContent), Array.from({ length: 15 }, (_, i) => String(i + 17)));
  assert.equal(doc.querySelectorAll('.pond-cell .pond-sand').length, 31);
  assert.match(doc.body.textContent, /แถวที่ 1\s*บ่อ 1–16/);
  assert.match(doc.body.textContent, /แถวที่ 2\s*บ่อ 17–31/);
});

test('pit tiles are keyboard buttons that announce status and days left', () => {
  const doc = new JSDOM(pondsPage({ ponds, meta: {}, selected: 105 })).window.document;
  const tile = doc.querySelector('[data-pond-id="105"]');
  assert.equal(tile.tagName, 'BUTTON');
  assert.equal(tile.getAttribute('aria-pressed'), 'true');
  assert.match(tile.getAttribute('aria-label'), /บ่อ 5: กำลังหมัก เหลือ 17 วัน/);
  assert.match(doc.querySelector('[data-pond-id="106"]').getAttribute('aria-label'), /หมักครบ 28 วัน/);
  assert.ok(doc.querySelector('#pond-scene[role="img"]'));
});

test('summary counts and the selected pit detail', () => {
  const doc = new JSDOM(pondsPage({ ponds, meta: { ferment_days: 28 }, selected: 105 })).window.document;
  const summary = doc.querySelector('[aria-label="สรุปสถานะบ่อ"]').textContent.replace(/\s+/g, ' ');
  assert.match(summary, /ว่าง\s*29 บ่อ/);
  assert.match(summary, /กำลังหมัก\s*1 บ่อ/);
  assert.match(summary, /หมักครบ 28 วัน\s*1 บ่อ/);
  assert.match(summary, /15\.5\s*ลบ\.ม\./);
  const detail = doc.querySelector('#pond-detail').textContent.replace(/\s+/g, ' ');
  assert.match(detail, /บ่อ 5/);
  assert.match(detail, /17 วันจะครบกำหนด/);
  assert.match(detail, /2 ครั้ง/);
  assert.match(pondDetail(null), /เลือกบ่อจากแผนผัง/);
  assert.ok(doc.querySelector('#pond-detail [data-action="close-pond-detail"]'));
});

test('3D view is full width: no side panel, detail card hidden until a pit is picked', () => {
  const doc = new JSDOM(pondsPage({ ponds, meta: {}, selected: null })).window.document;
  assert.equal(doc.querySelector('aside'), null);
  const card = doc.querySelector('.pond-stage #pond-detail');
  assert.ok(card.hasAttribute('hidden'));
  assert.equal(card.textContent.trim(), '');
  assert.equal(doc.querySelector('#pond-scene #pond-detail'), null);
});

test('water colour is graded by days fermented, readable on every day, ochre when done', async () => {
  const { pondWaterColor, fermentColor, textOn, contrast, READY_COLOR } = await import('../../src/utils/pondColors.js');
  const at = daysLeft => pondWaterColor({ status: 'fermenting', days_left: daysLeft }, 28);
  assert.equal(pondWaterColor({ status: 'empty' }), null);
  assert.equal(pondWaterColor({ status: 'ready', days_left: 0 }), READY_COLOR);
  assert.equal(at(28), fermentColor(0));
  assert.notEqual(at(28), at(14));
  assert.notEqual(at(14), at(1));
  for (let day = 0; day <= 28; day++) {
    const color = fermentColor(day / 28);
    assert.ok(contrast(color, textOn(color)) >= 4.5, `day ${day} ${color}`);
  }
  assert.ok(contrast(READY_COLOR, textOn(READY_COLOR)) >= 4.5);
});

test('fermenting tiles and badge carry the graded colour and the cycle day', () => {
  const doc = new JSDOM(pondsPage({ ponds, meta: { ferment_days: 28 }, selected: 105 })).window.document;
  const tile = doc.querySelector('[data-pond-id="105"]');
  assert.match(tile.getAttribute('style'), /background-color:#[0-9A-F]{6}/);
  assert.equal(doc.querySelector('[data-pond-id="101"]').getAttribute('style'), null);
  assert.match(doc.querySelector('#pond-detail .pond-badge').textContent, /กำลังหมัก วันที่ 12/);
  assert.ok(doc.querySelector('.pond-scale'));
});

test('sand bed shows drying days, and editors get release / collect forms', async () => {
  const { bedSection } = await import('../../src/views/ponds.js');
  window.serviceHubUser = { roles: ['super-admin'], permissions: [] };
  const drying = { ...ponds[4], status: 'empty', bed: { status: 'drying', batch_id: 9, released_on: '2026-11-24', released_volume: 11.5, drying_days: 7 } };
  let doc = new JSDOM(bedSection(drying)).window.document;
  assert.match(doc.body.textContent.replace(/\s+/g, ' '), /7 วันที่ตากแล้ว/);
  const collect = doc.querySelector('form[data-pond-form="collect"]');
  assert.equal(collect.dataset.batchId, '9');
  assert.ok(collect.querySelector('input[name="collected_on"][min="2026-11-24"]'));
  assert.ok(collect.querySelector('input[name="dried_weight"][required]'));
  assert.equal(doc.querySelector('form[data-pond-form="release"]'), null);

  const ready = { ...ponds[5], bed: { status: 'empty', last_collected_on: '2026-11-01', last_drying_days: 18, last_dried_weight: 412.5 } };
  doc = new JSDOM(bedSection(ready)).window.document;
  const release = doc.querySelector('form[data-pond-form="release"]');
  assert.equal(release.dataset.pondId, '106');
  assert.equal(release.querySelector('input[name="released_volume"]').value, '8');
  assert.match(doc.body.textContent, /ตาก 18 วัน/);

  // Empty pit: nothing to release. Viewer: no forms at all.
  assert.equal(new JSDOM(bedSection({ ...ponds[0], bed: { status: 'empty' } })).window.document.querySelector('form'), null);
  window.serviceHubUser = { roles: ['viewer'], permissions: ['fermentation-ponds.view'] };
  assert.equal(new JSDOM(bedSection(drying)).window.document.querySelector('form'), null);
  assert.equal(new JSDOM(bedSection(ready)).window.document.querySelector('form'), null);
});

test('2D map labels drying beds and the summary counts them', () => {
  const withBeds = ponds.map(p => p.number === 3 ? { ...p, status: 'empty', bed: { status: 'drying', batch_id: 1, released_on: '2026-11-20', released_volume: 5, drying_days: 11 } } : { ...p, bed: { status: 'empty' } });
  const doc = new JSDOM(pondsPage({ ponds: withBeds, meta: { ferment_days: 28 }, selected: null })).window.document;
  const strip = doc.querySelector('[data-pond-id="103"]').parentElement.querySelector('.pond-sand');
  assert.ok(strip.classList.contains('pond-sand-drying'));
  assert.equal(strip.textContent, 'ตาก 11 วัน');
  assert.match(doc.querySelector('[data-pond-id="103"]').getAttribute('aria-label'), /ลานทรายกำลังตากตะกอน 11 วัน/);
  assert.match(doc.querySelector('[aria-label="สรุปสถานะบ่อ"]').textContent.replace(/\s+/g, ' '), /ลานทรายที่กำลังตาก\s*1 ลาน/);
});

test('collecting dried sludge opens a septic-treatment form filled from the batch', async () => {
  const { treatmentPrefill } = await import('../../src/views/ponds.js');
  const { formPage } = await import('../../src/views/activities.js');
  const { modules, groups } = await import('../../src/data.js');
  const query = new URLSearchParams(treatmentPrefill({ released_on: '2026-11-10', collected_on: '2026-11-28', released_volume: '8.000', dried_weight: '412.500' }, { name: 'บ่อ 11' }));
  assert.deepEqual(Object.fromEntries(query), { service_date: '2026-11-10', end_date: '2026-11-28', treated_volume: '8', sludge_quantity: '412.5', from_pond: 'บ่อ 11' });

  window.serviceHubUser = { roles: ['super-admin'], permissions: [] };
  const module = modules.find(m => m.id === 'septic-treatments');
  const values = Object.fromEntries(query); delete values.from_pond;
  const doc = new JSDOM(formPage({ module, group: groups.find(g => g.id === module.group), values, notice: 'ข้อมูลจากการเก็บตะกอนแห้งของบ่อ 11' })).window.document;
  assert.equal(doc.querySelector('[name="service_date"]').value, '2026-11-10');
  assert.equal(doc.querySelector('[name="end_date"]').value, '2026-11-28');
  assert.equal(doc.querySelector('[name="treated_volume"]').value, '8');
  assert.equal(doc.querySelector('[name="sludge_quantity"]').value, '412.5');
  assert.equal(doc.querySelector('[name="fertilizer_remaining"]').value, '');
  assert.match(doc.querySelector('[role="status"]').textContent, /บ่อ 11/);
});

test('editors can cancel the latest release from the pit card; viewers cannot', async () => {
  const { bedSection } = await import('../../src/views/ponds.js');
  const drying = { ...ponds[4], status: 'empty', bed: { status: 'drying', batch_id: 9, last_batch_id: 9, released_on: '2026-11-24', released_volume: 11.5, drying_days: 7 } };
  const done = { ...ponds[5], bed: { status: 'empty', last_batch_id: 4, last_collected_on: '2026-11-01', last_drying_days: 18, last_dried_weight: 412.5 } };
  window.serviceHubUser = { roles: ['super-admin'], permissions: [] };
  assert.equal(new JSDOM(bedSection(drying)).window.document.querySelector('[data-action="cancel-release"]').dataset.batchId, '9');
  assert.equal(new JSDOM(bedSection(done)).window.document.querySelector('[data-action="cancel-release"]').dataset.batchId, '4');
  assert.equal(new JSDOM(bedSection({ ...ponds[0], bed: { status: 'empty' } })).window.document.querySelector('[data-action="cancel-release"]'), null);
  window.serviceHubUser = { roles: ['viewer'], permissions: ['fermentation-ponds.view'] };
  assert.equal(new JSDOM(bedSection(drying)).window.document.querySelector('[data-action="cancel-release"]'), null);
});

test('a finished pit keeps counting days past 28 on the card, tile and badge', async () => {
  const { pondsPage, pondDetail } = await import('../../src/views/ponds.js');
  const overdue = ponds.map(p => p.number === 6 ? { ...p, cycle_day: 63, days_overdue: 34 } : p.number === 5 ? { ...p, cycle_day: 12, days_overdue: 0 } : p);
  const doc = new JSDOM(pondsPage({ ponds: overdue, meta: { ferment_days: 28 }, selected: 106 })).window.document;
  const card = doc.querySelector('#pond-detail').textContent.replace(/\s+/g, ' ');
  assert.match(doc.querySelector('#pond-detail .pond-badge').textContent, /หมักครบ 28 วัน · วันที่ 63/);
  assert.match(card, /63 วันที่หมักแล้ว/);
  assert.match(card, /เกินกำหนด 34 วัน/);
  const tile = doc.querySelector('button[data-pond-id="106"]');
  assert.match(tile.textContent.replace(/\s+/g, ' '), /หมัก 63 วัน/);
  assert.match(tile.getAttribute('aria-label'), /วันที่ 63 เกินกำหนด 34 วัน/);
  assert.match(pondDetail(overdue[4]), /วันที่ 12/);
});

test('3D plate line shows the running day count for a finished pit', async () => {
  const { plateLine } = await import('../../src/utils/pondColors.js');
  assert.equal(plateLine({ status: 'ready', days_left: 0, cycle_day: 63 }), '63 วัน');
  assert.equal(plateLine({ status: 'fermenting', days_left: 6 }), '6 วัน');
  assert.equal(plateLine({ status: 'empty' }), 'ว่าง');
});
