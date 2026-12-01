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
