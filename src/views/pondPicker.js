/**
 * src/views/pondPicker.js
 * The "บ่อหมักที่ใส่" dropdown on the septic-pumping form: one fill per pit per cycle, so a
 * pit still holding sludge on the chosen date is shown greyed out with why, and is not
 * selectable. Availability comes from GET /api/ponds/availability for the form's date and
 * refreshes when the date changes; the server checks the same rule again on save.
 */
import { apiRequest, apiPondsUrl } from '../api.js';
import { thaiDate } from '../utils/format.js';

const dayDiff = (from, to) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000);

/** Option text: the plain pit name when free, otherwise the reason it is taken on `date`. */
export function pitOptionLabel(name, item, date, fermentDays = 28) {
  if (!item || item.available || !item.conflict_date) return name;
  const filled = item.conflict_date;
  if (filled > date) return `${name} · มีรายการใส่ ${thaiDate(filled)}`;
  const days = dayDiff(filled, date); // days fermented by `date`: 0 on the fill day
  return `${name} · ${days >= fermentDays ? 'หมักครบแล้ว' : 'กำลังหมัก'} ${days} วัน`;
}

/** Disable taken pits, relabel every option, and clear a chosen pit that is taken on `date`. */
export function applyPitAvailability(select, items, date, fermentDays = 28) {
  const byId = new Map(items.map(item => [String(item.id), item]));
  let cleared = '';
  let blockedCount = 0;
  for (const option of select.options) {
    if (!option.value) continue;
    if (!option.dataset.name) option.dataset.name = option.textContent.trim();
    const item = byId.get(option.value);
    const blocked = Boolean(item && !item.available);
    if (blocked) blockedCount++;
    option.disabled = blocked;
    option.textContent = pitOptionLabel(option.dataset.name, item, date, fermentDays);
    if (blocked && option.selected) cleared = option.dataset.name;
  }
  if (cleared) select.value = '';

  let note = select.parentElement.querySelector('[data-pit-note]');
  if (!note) {
    note = document.createElement('p');
    note.dataset.pitNote = '';
    note.className = 'mt-1 text-xs text-[#8A4B0B]';
    note.setAttribute('role', 'status');
    select.after(note);
  }
  note.textContent = cleared
    ? `${cleared} ไม่ว่างในวันที่เลือก กรุณาเลือกบ่ออื่น`
    : blockedCount ? 'บ่อสีเทาใส่ไม่ได้ เพราะยังมีสิ่งปฏิกูลอยู่ ต้องปล่อยลงลานทรายก่อน' : '';
  note.hidden = !note.textContent;
  return cleared;
}

/** Wire the dropdown on a septic-pumping form (safe to call after every render). */
export function bindPitPicker(form) {
  if (!form || form.dataset.module !== 'septic-pumpings' || form.dataset.pitBound) return;
  const select = form.querySelector('select[name="pond_id"]');
  const date = form.querySelector('[name="service_date"]');
  if (!select || !date) return;
  form.dataset.pitBound = '1';
  let request = 0;
  const refresh = async () => {
    const day = date.value;
    if (!day) return;
    const current = ++request;
    const query = new URLSearchParams({ date: day });
    if (form.dataset.id) query.set('except', form.dataset.id);
    try {
      const result = await apiRequest(`${apiPondsUrl()}/availability?${query}`);
      if (current !== request || !form.isConnected) return;
      applyPitAvailability(select, result.data || [], day, result.meta?.ferment_days || 28);
    } catch {
      // Leave the list as it is: the server still refuses a taken pit on save.
    }
  };
  date.addEventListener('change', refresh);
  refresh();
}
