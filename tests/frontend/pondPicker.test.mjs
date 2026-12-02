import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><body></body>', { url: 'http://localhost/Servicehub/' });
globalThis.window = dom.window; globalThis.document = dom.window.document;
window.serviceHubUser = { roles: ['super-admin'], permissions: [] };

const { pitOptionLabel, applyPitAvailability } = await import('../../src/views/pondPicker.js');
const { fieldInput } = await import('../../src/views/activities.js');
const { modules } = await import('../../src/data.js');

const pits = [{ id: 1, name: 'บ่อ 1', is_active: true }, { id: 5, name: 'บ่อ 5', is_active: true }, { id: 6, name: 'บ่อ 6', is_active: true }];
const pondField = modules.find(m => m.id === 'septic-pumpings').fields.find(f => f.name === 'pond_id');
const selectFor = value => {
  const host = document.createElement('div');
  host.innerHTML = fieldInput(pondField, value, '', { 'fermentation-ponds': pits });
  document.body.append(host);
  return host.querySelector('select');
};

test('the pit field stays a native select so blocked pits show greyed out', () => {
  assert.ok(selectFor('').classList.contains('master-native-select'));
});

test('labels say why a pit is blocked on the chosen date', () => {
  assert.equal(pitOptionLabel('บ่อ 1', { available: true }, '2026-12-02'), 'บ่อ 1');
  assert.equal(pitOptionLabel('บ่อ 5', { available: false, conflict_date: '2026-11-20' }, '2026-12-02'), 'บ่อ 5 · กำลังหมัก วันที่ 13');
  assert.equal(pitOptionLabel('บ่อ 6', { available: false, conflict_date: '2026-10-01' }, '2026-12-02'), 'บ่อ 6 · หมักครบ วันที่ 63');
  assert.match(pitOptionLabel('บ่อ 6', { available: false, conflict_date: '2026-12-10' }, '2026-12-02'), /^บ่อ 6 · มีรายการใส่ 10 ธ\.ค\. 2569$/);
});

test('occupied pits are disabled, free pits stay selectable, labels refresh on a new date', () => {
  const select = selectFor('');
  const items = [{ id: 1, available: true, conflict_date: null }, { id: 5, available: false, conflict_date: '2026-11-20' }, { id: 6, available: false, conflict_date: '2026-10-01' }];
  applyPitAvailability(select, items, '2026-12-02', 28);
  const option = id => select.querySelector(`option[value="${id}"]`);
  assert.equal(option(1).disabled, false);
  assert.equal(option(5).disabled, true);
  assert.equal(option(5).textContent, 'บ่อ 5 · กำลังหมัก วันที่ 13');
  assert.equal(option(6).textContent, 'บ่อ 6 · หมักครบ วันที่ 63');
  assert.match(select.parentElement.querySelector('[data-pit-note]').textContent, /ปล่อยลงลานทราย/);

  // A later date with pit 5 released: it is free again and its plain name comes back.
  applyPitAvailability(select, items.map(i => i.id === 5 ? { ...i, available: true, conflict_date: null } : i), '2026-12-05', 28);
  assert.equal(option(5).disabled, false);
  assert.equal(option(5).textContent, 'บ่อ 5');
});

test('a chosen pit that turns out to be occupied on the new date is cleared with a note', () => {
  const select = selectFor('5');
  assert.equal(select.value, '5');
  applyPitAvailability(select, [{ id: 5, available: false, conflict_date: '2026-11-20' }], '2026-12-02', 28);
  assert.equal(select.value, '');
  assert.match(select.parentElement.querySelector('[data-pit-note]').textContent, /บ่อ 5 ไม่ว่าง/);
});
