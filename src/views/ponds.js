/**
 * src/views/ponds.js
 * แผนผังบ่อหมักสิ่งปฏิกูล 31 บ่อ (แถวที่ 1: บ่อ 1–16, แถวที่ 2: บ่อ 17–31) ลานทรายอยู่ด้านนอกของแต่ละแถว
 * The 2D map is the accessible, always-present view; the 3D scene is an enhancement
 * mounted afterwards (see components/pondScene.js) and shares the same selection.
 * Editors release fermented sludge to a pit's sand bed (the pit becomes empty) and later
 * record the dried sludge collected; the bed counts drying days in between.
 */
import { apiRequest, apiPondsUrl, can } from '../api.js';
import { showToast } from '../components/toast.js';
import { showConfirmModal } from '../components/confirmModal.js';
import { esc, number, thaiDate } from '../utils/format.js';
import { icon } from '../utils/icons.js';
import { pageHeading, primaryButton } from '../utils/layout.js';
import { stopCode } from '../data.js';
import { pondWaterColor, textOn, daysFermented, overdueText, FERMENT_GRADIENT } from '../utils/pondColors.js';

// Same day-graded water colour as the 3D view; empty pits keep the bare-concrete tile.
const fermentDays = () => state.meta.ferment_days || 28;
const waterStyle = pond => {
  const color = pondWaterColor(pond, fermentDays());
  return color ? ` style="background-color:${color};border-color:${color};color:${textOn(color)}"` : '';
};

export const POND_STATUS = {
  empty: { label: 'ว่าง', note: 'พร้อมรับสิ่งปฏิกูล' },
  fermenting: { label: 'กำลังหมัก', note: 'อยู่ในรอบหมัก 28 วัน' },
  ready: { label: 'หมักครบ 28 วัน', note: 'พร้อมปล่อยลงลานทราย' },
};

let state = { ponds: [], meta: {}, selected: null };
let scene = null;

export async function loadPonds() {
  const result = await apiRequest(apiPondsUrl());
  state = { ...state, ponds: result.data || [], meta: result.meta || {} };
  if (!state.ponds.some(pond => pond.id === state.selected)) state.selected = null;
  return state;
}

const statusOf = pond => POND_STATUS[pond.status] || POND_STATUS.empty;
const bedOf = pond => pond.bed || { status: 'empty' };
const isDrying = pond => bedOf(pond).status === 'drying';
const todayIso = () => state.meta.today || new Date().toISOString().slice(0, 10);
const dayText = pond => pond.status === 'fermenting' ? `เหลือ ${number(pond.days_left)} วัน` : pond.status === 'ready' ? (pond.cycle_day ? `หมัก ${number(pond.cycle_day)} วัน` : 'ครบแล้ว') : 'ว่าง';

function pondTile(pond, selectedId) {
  const selected = pond.id === selectedId;
  return `
    <li class="pond-cell">
      <button type="button" class="pond-tile pond-${esc(pond.status)}"${waterStyle(pond)} data-action="select-pond" data-pond-id="${esc(String(pond.id))}"
        aria-pressed="${selected}" aria-label="${esc(pond.name)}: ${esc(statusOf(pond).label)}${pond.status === 'fermenting' ? ` เหลือ ${esc(String(pond.days_left))} วัน` : ''}${overdueText(pond) ? ` ${esc(overdueText(pond))}` : ''}${isDrying(pond) ? ` ลานทรายกำลังตากตะกอน ${esc(String(bedOf(pond).drying_days))} วัน` : ''}">
        <span class="pond-tile-number">${esc(String(pond.number))}</span>
        <span class="pond-tile-state">${esc(dayText(pond))}</span>
      </button>
      <span class="pond-sand${isDrying(pond) ? ' pond-sand-drying' : ''}" aria-hidden="true">${isDrying(pond) ? `ตาก ${number(bedOf(pond).drying_days)} วัน` : ''}</span>
    </li>`;
}

function pondRow(rowNumber, ponds, selectedId) {
  const rowPonds = ponds.filter(pond => pond.row === rowNumber).sort((a, b) => a.position - b.position);
  if (!rowPonds.length) return '';
  const first = rowPonds[0].number;
  const last = rowPonds[rowPonds.length - 1].number;
  return `
    <div class="pond-row">
      <h3 class="pond-row-title">แถวที่ ${rowNumber} <span>บ่อ ${first}–${last}</span></h3>
      <ol class="pond-row-grid pond-row-grid-r${rowNumber}" style="--pond-count:${rowPonds.length}">${rowPonds.map(pond => pondTile(pond, selectedId)).join('')}</ol>
    </div>`;
}

export function pondDetail(pond) {
  if (!pond) {
    return `<p class="text-sm text-muted">เลือกบ่อจากแผนผังเพื่อดูรอบหมัก วันครบกำหนด และปริมาณที่ใส่</p>`;
  }
  const status = statusOf(pond);
  const row = (label, value) => `<div class="flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-b-0"><dt class="text-sm text-muted">${label}</dt><dd class="m-0 text-right text-sm font-bold tabular-nums text-ink">${value}</dd></div>`;
  return `
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-lg font-bold text-ink">${esc(pond.name)}</h3>
        <p class="mt-0.5 text-xs text-muted">แถวที่ ${esc(String(pond.row))} · ตำแหน่งที่ ${esc(String(pond.position))}</p>
      </div>
      <span class="pond-badge pond-${esc(pond.status)}"${waterStyle(pond)}>${esc(status.label)}${pond.status === 'fermenting' ? ` วันที่ ${number(daysFermented(pond, fermentDays()) + 1)}` : ''}${pond.status === 'ready' && pond.cycle_day ? ` · วันที่ ${number(pond.cycle_day)}` : ''}</span>
    </div>
    ${pond.status === 'fermenting' ? `
      <div class="mt-4">
        <p class="type-kpi tabular-nums text-ink">${number(pond.days_left)} <span class="text-sm font-normal text-muted">วันจะครบกำหนด</span></p>
        <div class="pond-progress mt-2" role="progressbar" aria-label="ความคืบหน้ารอบหมัก" aria-valuemin="0" aria-valuemax="${esc(String(state.meta.ferment_days || 28))}" aria-valuenow="${esc(String((state.meta.ferment_days || 28) - pond.days_left))}"><span style="width:${Math.min(100, Math.max(0, ((state.meta.ferment_days || 28) - pond.days_left) / (state.meta.ferment_days || 28) * 100))}%"></span></div>
      </div>` : pond.status === 'ready' && pond.cycle_day ? `
      <div class="mt-4">
        <p class="type-kpi tabular-nums text-ink">${number(pond.cycle_day)} <span class="text-sm font-normal text-muted">วันที่หมักแล้ว</span></p>
        <p class="mt-1 text-sm font-semibold text-[#8A4B0B]">${pond.days_overdue ? `เกินกำหนด ${number(pond.days_overdue)} วัน · ` : ''}${esc(status.note)}</p>
      </div>` : `<p class="mt-4 text-sm text-muted">${esc(status.note)}</p>`}
    <dl class="m-0 mt-4">
      ${row('เริ่มรอบหมัก', pond.cycle_start ? thaiDate(pond.cycle_start) : '—')}
      ${row('ครบ 28 วัน', pond.ready_on ? thaiDate(pond.ready_on) : '—')}
      ${row('ใส่ล่าสุด', pond.last_fill ? thaiDate(pond.last_fill) : '—')}
      ${row('จำนวนครั้งที่ใส่ในรอบนี้', `${number(pond.fills)} ครั้ง`)}
      ${row('ปริมาณในรอบนี้', `${number(pond.volume)} <span class="text-xs font-normal text-muted">ลบ.ม.</span>`)}
    </dl>
    ${bedSection(pond)}`;
}

const field = (label, input) => `<label class="block text-xs font-bold text-ink">${label}${input}</label>`;

/** ลานทรายตากตะกอน: drying-day count, plus release (ปล่อยตะกอน) and collect (เก็บตะกอนแห้ง) forms for editors. */
export function bedSection(pond) {
  const bed = bedOf(pond);
  const canEdit = can('fermentation-ponds.update');
  const today = todayIso();
  const errorBox = '<p class="pond-form-error mt-2 hidden text-xs text-red-700" role="alert"></p>';
  const cancelButton = canEdit && bed.last_batch_id
    ? `<button type="button" data-action="cancel-release" data-batch-id="${esc(String(bed.last_batch_id))}" class="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-[#E5B8B5] bg-white px-4 text-sm text-[#991B1B] hover:bg-[#FDF3F2]">ยกเลิกการปล่อยตะกอนครั้งล่าสุด</button>`
    : '';
  if (bed.status === 'drying') {
    return `
      <section class="pond-bed mt-4 border-t border-line pt-3" aria-label="ลานทรายตากตะกอน">
        <h4 class="text-sm font-bold text-ink">ลานทรายตากตะกอน</h4>
        <p class="mt-1 type-kpi tabular-nums text-ink">${number(bed.drying_days)} <span class="text-sm font-normal text-muted">วันที่ตากแล้ว</span></p>
        <p class="text-xs text-muted">ปล่อยตะกอนเมื่อ ${thaiDate(bed.released_on)} · ${number(bed.released_volume)} ลบ.ม.</p>
        ${canEdit ? `
          <details class="pond-action mt-3">
            <summary class="pond-action-toggle">เก็บตะกอนแห้ง</summary>
            <form class="mt-3 space-y-3" data-pond-form="collect" data-batch-id="${esc(String(bed.batch_id))}" novalidate>
              ${field('วันที่เก็บ', `<input class="field mt-1" type="date" name="collected_on" value="${esc(today)}" min="${esc(bed.released_on)}" max="${esc(today)}" required>`)}
              ${field('น้ำหนักตะกอนแห้ง (กก.)', '<input class="field mt-1" type="number" name="dried_weight" min="0" step="0.001" inputmode="decimal" required>')}
              ${errorBox}
              <button type="submit" class="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-white hover:bg-primary-dark">บันทึกการเก็บตะกอนแห้ง</button>            </form>
          </details>` : ''}
        ${cancelButton}
      </section>`;
  }
  const last = bed.last_collected_on
    ? ` · เก็บล่าสุด ${thaiDate(bed.last_collected_on)} (ตาก ${number(bed.last_drying_days)} วัน · ${number(bed.last_dried_weight)} กก.)`
    : '';
  return `
    <section class="pond-bed mt-4 border-t border-line pt-3" aria-label="ลานทรายตากตะกอน">
      <h4 class="text-sm font-bold text-ink">ลานทรายตากตะกอน</h4>
      <p class="mt-1 text-xs text-muted">ลานว่าง${last}</p>
      ${canEdit && pond.status !== 'empty' ? `
        <details class="pond-action mt-3">
          <summary class="pond-action-toggle">ปล่อยตะกอนลงลานทราย</summary>
          <form class="mt-3 space-y-3" data-pond-form="release" data-pond-id="${esc(String(pond.id))}" novalidate>
            ${pond.status === 'fermenting' ? `<p class="text-xs text-[#8A4B0B]">บ่อนี้หมักยังไม่ครบ 28 วัน (เหลือ ${number(pond.days_left)} วัน)</p>` : ''}
            ${field('วันที่ปล่อยตะกอน', `<input class="field mt-1" type="date" name="released_on" value="${esc(today)}" min="${esc(pond.cycle_start || '')}" max="${esc(today)}" required>`)}
            ${field('ปริมาณที่ปล่อย (ลบ.ม.)', `<input class="field mt-1" type="number" name="released_volume" value="${esc(String(pond.volume ?? ''))}" min="0" step="0.001" inputmode="decimal" required>`)}
            ${field('หมายเหตุ', '<input class="field mt-1" type="text" name="remark" maxlength="1000" placeholder="ไม่บังคับ">')}
            ${errorBox}
            <button type="submit" class="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-white hover:bg-primary-dark">บันทึกการปล่อยตะกอน</button>
            <p class="text-[11px] text-muted">บันทึกแล้วบ่อจะกลับเป็นว่าง และเริ่มนับวันตากบนลานทราย</p>
          </form>
        </details>` : ''}
      ${cancelButton}
    </section>`;
}

export function pondsPage({ ponds = state.ponds, meta = state.meta, selected = state.selected } = {}) {
  const count = key => ponds.filter(pond => pond.status === key).length;
  const fermentingVolume = ponds.filter(pond => pond.status === 'fermenting').reduce((sum, pond) => sum + Number(pond.volume || 0), 0);
  const selectedPond = ponds.find(pond => pond.id === selected) || null;
  const action = can('septic-pumpings.create') ? primaryButton('บันทึกการสูบ', '#/module/septic-pumpings/new') : '';
  const cell = (label, value, unit, tone = '') => `<div class="bg-white px-5 py-4"><p class="flex items-center gap-2 text-sm text-muted">${tone ? `<span class="pond-swatch pond-${tone}" aria-hidden="true"></span>` : ''}${label}</p><p class="dashboard-kpi-number type-kpi mt-1 text-ink">${value} <span class="text-sm font-normal text-muted">${unit}</span></p></div>`;

  return `
    ${pageHeading('', 'แผนผังบ่อหมักสิ่งปฏิกูล', 'สถานะบ่อหมักทั้ง 31 บ่อ นับรอบหมัก 28 วันจากวันแรกที่ใส่ ข้อมูลจากรายการงานสูบสิ่งปฏิกูล', action, stopCode('septic-pumpings'), `สาย 3 · งานสูบสิ่งปฏิกูล · ${number(ponds.length)} บ่อ · หมักบ่อละ ${number(meta.ferment_days || 28)} วัน`)}
    <section aria-label="สรุปสถานะบ่อ" class="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-[#D8DDD8] lg:grid-cols-5">
      ${cell('ว่าง', number(count('empty')), 'บ่อ', 'empty')}
      ${cell('กำลังหมัก', number(count('fermenting')), 'บ่อ', 'fermenting')}
      ${cell('หมักครบ 28 วัน', number(count('ready')), 'บ่อ', 'ready')}
      ${cell('ปริมาณที่กำลังหมัก', number(fermentingVolume), 'ลบ.ม.')}
      ${cell('ลานทรายที่กำลังตาก', number(ponds.filter(isDrying).length), 'ลาน', 'sand-drying')}
    </section>
    <section aria-labelledby="pond-3d-title" class="min-w-0 overflow-hidden rounded-md border border-line bg-white">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#F3F5F2] px-4 py-3 sm:px-5">
          <div>
            <h2 id="pond-3d-title" class="text-base font-bold text-ink">ภาพจำลองบ่อหมัก 3 มิติ</h2>
            <p class="mt-0.5 text-xs text-muted">แบบจำลอง ไม่ตามมาตราส่วน · ลากเพื่อหมุน คลิกขวาลากเพื่อเลื่อน Ctrl + ล้อเมาส์เพื่อซูม · คลิกบ่อเพื่อดูรายละเอียด</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="pond-views" role="group" aria-label="มุมมองภาพ">
              <button type="button" data-action="pond-view-reset" data-view="iso" aria-pressed="true">มุมเฉียง</button>
              <button type="button" data-action="pond-view-top" data-view="top" aria-pressed="false">มุมบน</button>
              <button type="button" data-action="pond-view-front" data-view="front" aria-pressed="false">มุมหน้า</button>
              <button type="button" data-action="pond-view-side" data-view="side" aria-pressed="false">มุมข้าง</button>
            </div>
            <div class="pond-views pond-zoom" role="group" aria-label="ซูมและรีเซ็ตกล้อง">
              <button type="button" data-action="pond-zoom-in" aria-label="ซูมเข้า" title="ซูมเข้า">+</button>
              <button type="button" data-action="pond-zoom-out" aria-label="ซูมออก" title="ซูมออก">−</button>
              <button type="button" data-action="pond-view-home" title="กลับมุมเริ่มต้น">รีเซ็ต</button>
            </div>
          </div>
        </div>
        <div class="pond-stage">
        <div id="pond-scene" class="pond-scene" role="img" aria-label="ภาพจำลองสามมิติของบ่อหมัก ${esc(String(ponds.length))} บ่อ ว่าง ${count('empty')} บ่อ กำลังหมัก ${count('fermenting')} บ่อ หมักครบแล้ว ${count('ready')} บ่อ">
          <p class="pond-scene-status" data-pond-scene-status>กำลังเตรียมภาพจำลอง…</p>
          <div class="pond-tooltip" data-pond-tooltip hidden></div>
        </div>
        <div id="pond-detail" class="pond-detail-card" role="region" aria-label="รายละเอียดบ่อที่เลือก" aria-live="polite" ${selectedPond ? '' : 'hidden'}>${selectedPond ? pondDetailCard(selectedPond) : ''}</div>
        </div>
        <ul class="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line px-4 py-3 text-xs text-muted sm:px-5" aria-label="คำอธิบายสี">
          <li class="flex items-center gap-2"><span class="pond-swatch pond-empty" aria-hidden="true"></span>ว่าง</li>
          <li class="flex items-center gap-2">กำลังหมัก<span class="text-[11px]">วันแรก</span><span class="pond-scale" style="background:${FERMENT_GRADIENT}" aria-hidden="true"></span><span class="text-[11px]">วันที่ 28</span></li>
          <li class="flex items-center gap-2"><span class="pond-swatch pond-ready" aria-hidden="true"></span>หมักครบ 28 วัน</li>
          <li class="flex items-center gap-2"><span class="pond-swatch pond-sand-swatch" aria-hidden="true"></span>ลานทรายว่าง</li>
          <li class="flex items-center gap-2"><span class="pond-swatch pond-sand-drying" aria-hidden="true"></span>ลานทรายกำลังตากตะกอน</li>
        </ul>
      </section>
    <section aria-labelledby="pond-map-title" class="mt-6 rounded-md border border-line bg-white">
      <div class="border-b border-line bg-[#F3F5F2] px-4 py-3 sm:px-5">
        <h2 id="pond-map-title" class="text-base font-bold text-ink">ผังบ่อ</h2>
        <p class="mt-0.5 text-xs text-muted">ตัวเลขคือเลขบ่อ ลานทรายตากตะกอนอยู่ด้านนอกของแต่ละแถว ท่อรวมอยู่ตรงกลาง</p>
      </div>
      <div class="pond-map px-4 py-5 sm:px-5">
        ${pondRow(1, ponds, selected)}
        <div class="pond-pipe" aria-hidden="true"><span>ท่อรวม</span></div>
        ${pondRow(2, ponds, selected)}
      </div>
    </section>`;
}

// Floating card over the 3D view: appears only once a pit is picked, closes with ×.
const pondDetailCard = pond => `<button type="button" data-action="close-pond-detail" class="pond-detail-close" aria-label="ปิดรายละเอียดบ่อ">${icon('close', 16)}</button>${pondDetail(pond)}`;

/** Wire selection between the 2D map, the floating detail card and the 3D scene. */
export function bindPondsPage(root = document) {
  const select = (id, { fromScene = false } = {}) => {
    state.selected = id;
    const pond = state.ponds.find(item => item.id === id) || null;
    const detail = root.querySelector('#pond-detail');
    if (detail) {
      detail.innerHTML = pond ? pondDetailCard(pond) : '';
      detail.hidden = !pond;
    }
    root.querySelectorAll('[data-action="select-pond"]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.pondId) === id)));
    if (!fromScene) scene?.select(id, { focus: true });
  };

  root.querySelectorAll('[data-action="select-pond"]').forEach(button => {
    button.addEventListener('click', () => select(Number(button.dataset.pondId)));
  });
  root.querySelector('#pond-detail')?.addEventListener('click', async event => {
    const cancel = event.target.closest('[data-action="cancel-release"]');
    if (cancel) {
      const ok = await showConfirmModal({
        title: 'ยกเลิกการปล่อยตะกอน',
        message: 'ลบการปล่อยตะกอนครั้งล่าสุดของบ่อนี้ (รวมข้อมูลการเก็บตะกอนแห้งของครั้งนั้น) บ่อจะกลับไปเป็นรอบหมักเดิม ใช้เมื่อบันทึกผิดหรือบันทึกทดสอบ',
        confirmText: 'ยกเลิกการปล่อย',
        variant: 'danger',
        iconName: 'trash',
      });
      if (!ok) return;
      cancel.disabled = true;
      try {
        const result = await apiRequest(`${apiPondsUrl()}/batches/${encodeURIComponent(cancel.dataset.batchId)}`, { method: 'DELETE' });
        showToast(result?.message || 'ยกเลิกการปล่อยตะกอนแล้ว');
        await loadPonds();
        root.innerHTML = pondsPage();
        bindPondsPage(root);
      } catch (error) {
        showToast(error?.errors?.batch?.[0] || error?.message || 'ยกเลิกไม่สำเร็จ', 'error');
        cancel.disabled = false;
      }
      return;
    }
    if (!event.target.closest('[data-action="close-pond-detail"]')) return;
    select(null, { fromScene: true });
    scene?.select(null);
  });
  root.querySelector('#pond-detail')?.addEventListener('submit', async event => {
    const form = event.target.closest('form[data-pond-form]');
    if (!form) return;
    event.preventDefault();
    const kind = form.dataset.pondForm;
    const errorBox = form.querySelector('.pond-form-error');
    const submit = form.querySelector('button[type="submit"]');
    const body = Object.fromEntries(new FormData(form));
    const url = kind === 'release'
      ? `${apiPondsUrl()}/${encodeURIComponent(form.dataset.pondId)}/release`
      : `${apiPondsUrl()}/batches/${encodeURIComponent(form.dataset.batchId)}/collect`;
    if (submit) submit.disabled = true;
    try {
      const result = await apiRequest(url, { method: 'POST', body });
      showToast(result?.message || (kind === 'release' ? 'บันทึกการปล่อยตะกอนแล้ว' : 'บันทึกการเก็บตะกอนแห้งแล้ว'));
      await loadPonds();
      root.innerHTML = pondsPage();
      bindPondsPage(root);
    } catch (error) {
      const messages = error?.errors ? Object.values(error.errors).flat() : [error?.message || 'บันทึกไม่สำเร็จ'];
      if (errorBox) {
        errorBox.textContent = messages.join(' ');
        errorBox.classList.remove('hidden');
      }
      if (submit) submit.disabled = false;
    }
  });
  const actions = {
    'pond-view-reset': 'resetView', 'pond-view-top': 'topView', 'pond-view-front': 'frontView', 'pond-view-side': 'sideView',
    'pond-view-home': 'resetView', 'pond-zoom-in': 'zoomIn', 'pond-zoom-out': 'zoomOut',
  };
  // The pressed view button follows the camera: cleared once the visitor orbits freely.
  const markView = name => root.querySelectorAll('.pond-views [data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === name)));
  root.querySelectorAll('.pond-views [data-action]').forEach(button => button.addEventListener('click', () => {
    scene?.[actions[button.dataset.action]]?.();
  }));

  const container = root.querySelector('#pond-scene');
  if (!container) return;
  scene?.dispose();
  scene = null;
  const status = container.querySelector('[data-pond-scene-status]');
  import('../components/pondScene.js')
    .then(({ createPondScene }) => {
      if (!container.isConnected) return;
      scene = createPondScene(container, state.ponds, {
        selected: state.selected,
        onSelect: id => select(id, { fromScene: true }),
        onViewChange: markView,
        tooltip: container.querySelector('[data-pond-tooltip]'),
        describe: pond => `${pond.name} · ${statusOf(pond).label}${pond.status === 'fermenting' ? ` · เหลือ ${pond.days_left} วัน` : ''}${overdueText(pond) ? ` · ${overdueText(pond)}` : ''}${isDrying(pond) ? ` · ลานทรายตาก ${bedOf(pond).drying_days} วัน` : ''}`,
      });
      status?.remove();
    })
    .catch(() => {
      if (status) status.textContent = 'เครื่องนี้แสดงภาพ 3 มิติไม่ได้ ใช้ผังบ่อด้านล่างแทน';
      container.classList.add('pond-scene-unavailable');
    });
}

export function disposePondScene() {
  scene?.dispose();
  scene = null;
}
