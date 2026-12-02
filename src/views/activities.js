/**
 * src/views/activities.js
 * 9 Municipal Service Activities Views (List, Detail, Form, Delete)
 * Conforms to ADR 0007, ADR 0009 & WCAG 2.2 Level AA
 */
import { apiRequest, allPages, can, apiActivityUrl, apiReferenceUrl } from '../api.js';
import { modules, groups, stopCode, lineNumber } from '../data.js';

// Header meta line: the service line, its name and the units this module records in.
const headingMeta = (module, group) => {
  const units = [...new Set(module.fields.map(field => field.unit).filter(Boolean))];
  return [`สาย ${lineNumber(module.group)}`, group?.label, units.length ? `หน่วย ${units.join(' / ')}` : ''].filter(Boolean).join(' · ');
};
import { esc, number, thaiDate } from '../utils/format.js';
import { icon } from '../utils/icons.js';
import { pageHeading, primaryButton, outlinedButton } from '../utils/layout.js';
import { showConfirmModal } from '../components/confirmModal.js';
import { showToast } from '../components/toast.js';
import { navigate } from '../router.js';
import { bindPitPicker } from './pondPicker.js';
import { renderDatePresets } from '../utils/filter.js';

// Module state for activities
let activityRecords = [];
let activityReferences = {
  'cleaning-zones': [],
  'waste-types': [],
  'drain-work-types': [],
};
const loadedReferenceTypes = new Set();
const expandedFilters = new Set();
let formDraft = null;

export function getActivityRecords() {
  return activityRecords;
}

export function setActivityRecords(records) {
  activityRecords = records || [];
}

export function getActivityReferences() {
  return activityReferences;
}

export function setActivityReferences(refs) {
  activityReferences = { ...activityReferences, ...refs };
}

export function invalidateActivityReference(type) {
  loadedReferenceTypes.delete(type);
  activityReferences[type] = [];
}

// Pit options read in pit order and say whether the pit is empty, fermenting or done.
const pondNumber = item => Number(String(item.name).replace(/\D/g, '')) || 0;
const pondStatusText = pond => pond.status === 'fermenting' ? `หมักอยู่ เหลือ ${number(pond.days_left)} วัน` : pond.status === 'ready' ? 'หมักครบ 28 วันแล้ว' : 'ว่าง';
async function withPondStatus(items) {
  const sorted = [...items].sort((a, b) => pondNumber(a) - pondNumber(b));
  try {
    const statusUrl = apiReferenceUrl('fermentation-ponds').replace(/references\/fermentation-ponds.*$/, 'ponds');
    const { data = [] } = await apiRequest(statusUrl);
    const byId = new Map(data.map(pond => [String(pond.id), pond]));
    return sorted.map(item => byId.has(String(item.id)) ? { ...item, option_label: `${item.name} · ${pondStatusText(byId.get(String(item.id)))}` } : item);
  } catch {
    return sorted;
  }
}

async function loadActivityReferences(module) {
  const types = [...new Set(module.fields.filter((field) => field.type === 'reference').map((field) => field.reference))];
  for (const type of types) {
    if (loadedReferenceTypes.has(type) || !can(`${type}.view`)) continue;
    activityReferences[type] = await allPages(apiReferenceUrl(type));
    if (type === 'fermentation-ponds') activityReferences[type] = await withPondStatus(activityReferences[type]);
    loadedReferenceTypes.add(type);
  }
}

export async function refreshActivityData(moduleId, params = new URLSearchParams()) {
  const module = modules.find((item) => item.id === moduleId);
  if (!module) throw new Error('Unknown activity module');
  const query = new URLSearchParams({ per_page: '6', page: String(Math.max(1, Number.parseInt(params.get('page'), 10) || 1)) });
  for (const key of ['q', 'from', 'to', 'sort', ...module.fields.filter((field) => field.type === 'reference').map((field) => field.name)]) {
    if (params.get(key)) query.set(key, params.get(key));
  }
  const result = await apiRequest(`${apiActivityUrl(moduleId)}?${query}`);
  activityRecords = Array.isArray(result.data) ? result.data : [];
  return result;
}

export function formatField(field, value, references = activityReferences) {
  if (!field) return '—';
  if (value === undefined || value === null || value === '') return field.name === 'drain_work_type_id' ? 'ยังไม่ระบุประเภทงาน' : field.name === 'service_users_count' ? 'ไม่ระบุ' : '—';
  if (field.type === 'reference') {
    return esc(references[field.reference]?.find((item) => String(item.id) === String(value))?.name || 'ไม่พบข้อมูลอ้างอิง');
  }
  if (field.type === 'number' || field.type === 'integer') {
    return `${number(value)}${field.unit ? ` ${esc(field.unit)}` : ''}`;
  }
  if (field.type === 'date') return thaiDate(value);
  return esc(value);
}

// List cells carry the bare figure; the unit lives once in the column header and the totals row.
const isNumeric = field => field.type === 'number' || field.type === 'integer';
const columnLabel = field => isNumeric(field) && field.unit && !String(field.label).includes('(') ? `${field.label} (${field.unit})` : field.label;
function listCell(field, value, references) {
  if (isNumeric(field) && value !== undefined && value !== null && value !== '') return number(value);
  return formatField(field, value, references);
}

function isHazardousWaste(typeId, references) {
  return references['waste-types']?.some(item => String(item.id) === String(typeId) && item.code === 'WASTE-004') || false;
}

export function syncHazardousWasteInput(form) {
  if (form?.dataset.module !== 'waste-collections') return;
  const select = form.elements.waste_type_id;
  const wrapper = form.querySelector('[data-hazardous-waste-field]');
  const input = form.elements.hazardous_waste_name;
  if (!wrapper || !input) return;
  const visible = select?.selectedOptions[0]?.dataset.code === 'WASTE-004';
  wrapper.hidden = !visible;
  input.disabled = !visible;
  if (!visible) {
    input.value = '';
    input.removeAttribute('aria-invalid');
    form.querySelector('#field-hazardous_waste_name-help').textContent = '';
  }
}

export function fieldInput(field, value = '', error = '', references = activityReferences) {
  const id = `field-${field.name}`;
  const common = `id="${id}" name="${field.name}" class="field" ${field.required ? 'required' : ''} ${error ? 'aria-invalid="true"' : ''} aria-describedby="${id}-help"`;
  let input;

  if (field.type === 'textarea') {
    input = `<textarea ${common} rows="4" maxlength="10000">${esc(value)}</textarea>`;
  } else if (field.type === 'reference') {
    // The pit list keeps the native select: taken pits show greyed out (see pondPicker.js).
    input = `
      <select ${field.name === 'pond_id' ? common.replace('class="field"', 'class="field master-native-select"') : common}>
        <option value="" ${field.required ? 'disabled' : ''} ${!value ? 'selected' : ''}>${field.required ? `เลือก${esc(field.label)}` : `ไม่ระบุ${esc(field.label)}`}</option>
        ${(references[field.reference] || []).filter((item) => item.is_active || String(item.id) === String(value)).map((item) => `
          <option value="${esc(item.id)}" data-code="${esc(item.code || '')}" ${String(value) === String(item.id) ? 'selected' : ''}>
            ${esc(item.option_label || item.name)}${item.symbol ? ` (${esc(item.symbol)})` : ''}
          </option>
        `).join('')}
      </select>
    `;
  } else if (field.type === 'select') {
    input = `
      <select ${common}>
        <option value="" disabled ${!value ? 'selected' : ''}>ระบุ${esc(field.label)}</option>
        ${(field.options || []).map((opt) => `<option value="${esc(opt)}" ${value === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
      </select>
    `;
  } else {
    const isNum = field.type === 'number' || field.type === 'integer';
    const step = field.type === 'number' ? (['distance_km', 'fee_amount'].includes(field.name) ? '0.01' : '0.001') : '1';
    input = `<input ${common} type="${isNum ? 'number' : field.type}" ${isNum ? `step="${step}" min="${field.min ?? 0}"` : ''} ${field.type === 'text' ? `maxlength="${field.name === 'project_name' ? 500 : field.name === 'remark' ? 1000 : 255}"` : ''} value="${esc(value)}" placeholder="${field.type === 'text' ? `ระบุ${esc(field.label)}` : ''}">`;
  }

  return `
    <div class="${field.type === 'textarea' ? 'sm:col-span-2' : ''}">
      <label for="${id}" class="mb-1.5 block text-sm font-semibold text-[#41564c]">
        ${esc(field.label)} ${field.required ? '<span class="text-[#bf5b53]" aria-label="จำเป็น">*</span>' : ''}
      </label>
      ${input}
      <p id="${id}-help" class="mt-1.5 min-h-4 text-xs ${error ? 'text-[#b73c35]' : 'text-muted'}">
        ${error ? esc(error) : field.unit ? `หน่วย: ${esc(field.unit)}` : '&nbsp;'}
      </p>
    </div>
  `;
}

export function validateForm(form, module, references = activityReferences) {
  const data = Object.fromEntries(new FormData(form));
  const errors = {};

  module.fields.forEach((field) => {
    if (field.wasteTypeCode && !isHazardousWaste(data.waste_type_id, references)) {
      data[field.name] = null;
      return;
    }
    const value = String(data[field.name] ?? '').trim();
    data[field.name] = value;
    if (field.required && !value) {
      errors[field.name] = `กรุณาระบุ${field.label}`;
    } else if (field.wasteTypeCode && [...value].length > 255) {
      errors[field.name] = 'ชื่อขยะอันตรายต้องไม่เกิน 255 ตัวอักษร';
    } else if (value && (field.type === 'number' || field.type === 'integer')) {
      const num = Number(value);
      if (!Number.isFinite(num) || num < (field.min ?? 0) || (field.name === 'service_users_count' && num > 4294967295) || (field.type === 'integer' && !Number.isInteger(num))) {
        errors[field.name] = `กรุณาระบุ${field.label}เป็นจำนวนที่ถูกต้อง`;
      }
    } else if (value && field.type === 'date' && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(new Date(`${value}T00:00:00Z`).getTime()) || new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) !== value)) {
      errors[field.name] = 'กรุณาระบุวันที่ที่ถูกต้อง';
    } else if (field.type === 'reference' && value && !references[field.reference]?.some((item) => String(item.id) === value && (item.is_active || (field.name === 'drain_work_type_id' && form.dataset.originalDrainType === value)))) {
      errors[field.name] = `กรุณาเลือก${field.label}จากรายการ`;
    }
  });

  if (module.fields.some((field) => field.name === 'end_date') && data.end_date && data.service_date && data.end_date < data.service_date) {
    errors.end_date = 'วันที่สิ้นสุดต้องไม่ก่อนวันเริ่ม';
  }
  return { data, errors };
}

export function listPage({ module, group, params, records = activityRecords, references = activityReferences, meta = null }) {
  const query = params.get('q') || '';
  const from = params.get('from') || '';
  const to = params.get('to') || '';
  const sort = params.get('sort') || 'newest';
  const pageSize = 6;
  const total = Math.max(0, Number(meta?.total ?? records.length) || 0);
  const pages = Math.max(1, Number(meta?.last_page) || Math.ceil(total / pageSize) || 1);
  const safePage = Math.min(pages, Math.max(1, Number(meta?.current_page ?? params.get('page')) || 1));
  const visible = records;
  const shownFields = ['septic-pumpings', 'septic-treatments', 'drain-cleanings'].includes(module.id) ? module.fields.filter(f => f.name !== 'service_date') : module.fields.filter((f) => f.name !== 'service_date').slice(0, ['waste-collections', 'waterway-cleanings'].includes(module.id) ? 4 : 3);

  const buildPage = (next) => {
    const nextParams = new URLSearchParams(params);
    nextParams.set('page', String(next));
    return `#/module/${module.id}?${nextParams}`;
  };

  const selectFilters = module.fields.filter((f) => f.type === 'reference' && f.name !== 'drain_work_type_id').map((f) => {
    const fValue = params.get(f.name) || '';
    return `
      <div class="w-full min-w-0 sm:w-[170px]">
        <label for="${f.name}-filter" class="mb-1.5 block text-xs font-bold text-[#55645F]">${f.label}</label>
        <select id="${f.name}-filter" name="${f.name}" class="field">
          <option value="">ทั้งหมด</option>
          ${(references[f.reference] || []).map((opt) => `<option value="${esc(opt.id)}" ${fValue === String(opt.id) ? 'selected' : ''}>${esc(opt.name)}</option>`).join('')}
        </select>
      </div>
    `;
  }).join('');

  const activeAdvancedFilters = Boolean(from || to || sort !== 'newest' || module.fields.some((f) => f.type === 'reference' && params.get(f.name)));
  if (activeAdvancedFilters) expandedFilters.add(module.id);
  const filtersOpen = expandedFilters.has(module.id);

  const activeFilterLabels = [];
  if (from && to) activeFilterLabels.push(`ช่วงวันที่ ${thaiDate(from)} – ${thaiDate(to)}`);
  else if (from) activeFilterLabels.push(`ตั้งแต่วันที่ ${thaiDate(from)}`);
  else if (to) activeFilterLabels.push(`ถึงวันที่ ${thaiDate(to)}`);
  if (query) activeFilterLabels.push(`ค้นหา "${query}"`);
  module.fields.filter((f) => f.type === 'reference').forEach((f) => {
    const val = params.get(f.name);
    if (val) {
      const refItem = references[f.reference]?.find((item) => String(item.id) === String(val));
      if (refItem) activeFilterLabels.push(`${f.label}: ${refItem.name}`);
    }
  });
  const hasActiveFilters = activeFilterLabels.length > 0;

  const filterBanner = hasActiveFilters ? `
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfe5d6] bg-[#f0f8f3] px-4 py-3 text-xs sm:text-sm text-[#2b4c3c]" role="region" aria-label="สถานะตัวกรองข้อมูล">
      <div class="flex items-center gap-2">
        ${icon('filter', 16, 'shrink-0 text-primary')}
        <div>
          <span class="font-bold">กำลังกรองข้อมูล:</span>
          <span class="text-[#3c594b]">${esc(activeFilterLabels.join(' · '))}</span>
          <span class="ml-1 text-xs text-muted font-normal">(${total > 0 ? `พบ ${number(total)} รายการ` : 'ไม่พบรายการ'})</span>
        </div>
      </div>
      <a href="#/module/${module.id}" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#b2dac0] bg-white px-3.5 py-1.5 text-xs font-bold text-primary shadow-xs hover:bg-[#ebf5ee]">
        ${icon('close', 14)}แสดงข้อมูลทั้งหมดทุกช่วงเวลา
      </a>
    </div>
  ` : '';

  return `
    ${pageHeading(group?.label || '', module.label, `จัดการข้อมูล${module.short} ค้นหาและกรองรายการตามช่วงวันที่`, can(`${module.id}.create`) ? primaryButton('เพิ่มข้อมูล', `#/module/${module.id}/new`) : '', stopCode(module.id), headingMeta(module, group))}
    <section aria-label="ตัวกรองรายการ" class="panel-shadow mb-5 w-full max-w-full min-w-0 rounded-2xl border border-line bg-white p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-muted">ตัวกรองข้อมูล</h2>
        ${renderDatePresets({ from, to, formId: 'filter-form' })}
      </div>
      <form id="filter-form" data-module="${module.id}" class="flex flex-wrap items-end gap-3">
        <div class="w-full min-w-0 sm:min-w-[180px] sm:flex-1">
          <label for="search" class="mb-1.5 block text-xs font-bold text-[#55645F]">ค้นหา</label>
          <div class="relative">
            ${icon('search', 18, 'pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9daf9f]')}
            <input id="search" name="q" class="field pl-10" type="search" placeholder="พิมพ์คำค้นหาแล้วกด Enter..." value="${esc(query)}" autocomplete="off">
          </div>
        </div>
        <button type="button" data-action="toggle-mobile-filters" data-module="${module.id}" aria-expanded="${filtersOpen}" aria-controls="advanced-filters-${module.id}" class="inline-flex min-h-11 w-full items-center justify-between rounded-xl border border-line px-4 text-sm font-semibold text-primary-dark md:hidden">
          ตัวกรองเพิ่มเติม ${icon('chevronDown', 16, filtersOpen ? 'rotate-180' : '')}
        </button>
        <div id="advanced-filters-${module.id}" class="${filtersOpen ? 'flex' : 'hidden'} w-full flex-wrap items-end gap-3 md:contents">
          <div class="w-full min-w-0 sm:w-[150px]">
            <label for="date-from" class="mb-1.5 block text-xs font-bold text-[#55645F]">ตั้งแต่วันที่</label>
            <input id="date-from" class="field" type="date" name="from" value="${esc(from)}">
          </div>
          <div class="w-full min-w-0 sm:w-[150px]">
            <label for="date-to" class="mb-1.5 block text-xs font-bold text-[#55645F]">ถึงวันที่</label>
            <input id="date-to" class="field" type="date" name="to" value="${esc(to)}">
          </div>
          ${selectFilters}
          <div class="w-full min-w-0 sm:w-[150px]">
            <label for="sort" class="mb-1.5 block text-xs font-bold text-[#55645F]">เรียงตาม</label>
            <select id="sort" name="sort" class="field">
              <option value="newest" ${sort === 'newest' ? 'selected' : ''}>วันที่ล่าสุด</option>
              <option value="oldest" ${sort === 'oldest' ? 'selected' : ''}>วันที่เก่าสุด</option>
            </select>
          </div>
          <div class="w-full sm:w-auto">
            <a href="#/module/${module.id}" data-action="clear-filters" class="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-line px-4 text-xs font-semibold text-muted hover:bg-canvas sm:w-auto">ล้างตัวกรอง</a>
          </div>
        </div>
        <button type="submit" class="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark sm:w-auto">ค้นหา</button>
      </form>
    </section>

    ${filterBanner}

    <section aria-labelledby="records-title" class="panel-shadow overflow-hidden w-full max-w-full min-w-0 rounded-2xl border border-line bg-white">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3.5 sm:px-6 sm:py-4">
        <div>
          <h2 id="records-title" class="text-sm font-bold">รายการข้อมูล</h2>
          <p class="mt-0.5 text-xs text-muted">พบ ${number(total)} รายการ</p>
        </div>
      </div>
      ${visible.length ? `
      <div class="data-table-scroll block overflow-x-auto w-full max-w-full min-w-0">
        <table class="w-full min-w-[650px] text-left text-sm" role="table">
          <thead class="bg-[#f9fbf9] text-xs font-semibold text-muted">
            <tr>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap">${module.fields.find((field) => field.name === 'service_date').label}</th>
              ${shownFields.map((f) => `<th scope="col" class="px-5 py-3.5 whitespace-nowrap ${['number', 'integer'].includes(f.type) ? 'text-right tabular-nums' : ''}">${esc(columnLabel(f))}</th>`).join('')}
              <th scope="col" class="keep-nowrap px-5 py-3.5 whitespace-nowrap">ผู้บันทึก</th>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap text-right">ดูข้อมูล</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#eef2ee]">
            ${visible.map((r) => `
              <tr class="transition hover:bg-[#fafcfa]">
                <td class="whitespace-nowrap px-5 py-3.5 font-semibold text-ink">${thaiDate(r.service_date)}</td>
                ${shownFields.map((f) => `<td class="max-w-[240px] ${['number', 'integer'].includes(f.type) || f.name === 'drain_work_type_id' ? 'whitespace-normal break-words' : 'truncate'} ${['number', 'integer'].includes(f.type) ? 'text-right tabular-nums' : ''} px-5 py-3.5 text-[#53675e]">${listCell(f, r[f.name], references)}</td>`).join('')}
                <td class="whitespace-nowrap px-5 py-3.5 text-muted">${esc(r.created_by)}</td>
                <td class="whitespace-nowrap px-5 py-3.5 text-right">
                  <a href="#/module/${module.id}/${encodeURIComponent(r.id)}" class="inline-flex items-center gap-1 font-bold text-primary hover:underline">
                    รายละเอียด ${icon('arrow', 15)}
                  </a>
                </td>
              </tr>
            `).join('')}
          </tbody>
          ${meta?.sums && shownFields.some(isNumeric) ? `<tfoot class="list-totals">
            <tr>
              <th scope="row" class="whitespace-nowrap px-5 py-3.5 text-left">รวมตามตัวกรอง <span class="font-normal text-muted">(${number(total)} รายการ)</span></th>
              ${shownFields.map((f) => isNumeric(f) && meta.sums[f.name] !== undefined ? `<td class="whitespace-nowrap px-5 py-3.5 text-right tabular-nums"><strong>${number(meta.sums[f.name])}</strong>${f.unit ? ` <span class="text-xs font-normal text-muted">${esc(f.unit)}</span>` : ''}</td>` : '<td class="px-5 py-3.5"></td>').join('')}
              <td class="px-5 py-3.5"></td><td class="px-5 py-3.5"></td>
            </tr>
          </tfoot>` : ''}
        </table>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3.5 text-xs text-muted sm:px-6 sm:py-4">
        <span>แสดง ${number((safePage - 1) * pageSize + 1)}–${number(Math.min(safePage * pageSize, total))} จาก ${number(total)} รายการ</span>
        <div class="flex items-center gap-2">
          <a href="${buildPage(Math.max(1, safePage - 1))}" class="inline-flex min-h-11 items-center rounded-lg border border-line px-3 py-1.5 ${safePage === 1 ? 'pointer-events-none opacity-45' : 'hover:bg-canvas'}" ${safePage === 1 ? 'aria-disabled="true" tabindex="-1"' : ''}>ก่อนหน้า</a>
          <span class="px-1 font-bold text-ink">${safePage} / ${pages}</span>
          <a href="${buildPage(Math.min(pages, safePage + 1))}" class="inline-flex min-h-11 items-center rounded-lg border border-line px-3 py-1.5 ${safePage === pages ? 'pointer-events-none opacity-45' : 'hover:bg-canvas'}" ${safePage === pages ? 'aria-disabled="true" tabindex="-1"' : ''}>ถัดไป</a>
        </div>
      </div>` : `
      <div class="flex flex-col items-center px-6 py-14 text-center">
        <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${hasActiveFilters ? 'bg-[#fef5e7] text-[#c2782b]' : 'bg-[#f1f7f2] text-primary'}">${icon('empty', 27)}</div>
        <h3 class="text-base font-bold text-ink">${hasActiveFilters ? 'ไม่พบรายการข้อมูลตามเงื่อนไขที่เลือก' : 'ยังไม่มีข้อมูลในหมวดนี้'}</h3>
        <p class="mt-2 max-w-md text-sm leading-relaxed text-muted">
          ${hasActiveFilters
            ? `ไม่มีการบันทึกงานบริการ${esc(module.short)}${from && to ? ` ระหว่างวันที่ ${thaiDate(from)} ถึง ${thaiDate(to)}` : ''} คุณสามารถคลิกปุ่มด้านล่างเพื่อดูข้อมูลทั้งหมดในอดีต หรือเลือกช่วงเวลาอื่น`
            : `เริ่มต้นด้วยการเพิ่มรายการข้อมูลการดำเนินงานในหมวด${esc(module.short)}`}
        </p>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
          ${hasActiveFilters ? `
            <a href="#/module/${module.id}" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white shadow-sm hover:bg-primary-dark">
              ${icon('grid', 16)}แสดงข้อมูลทั้งหมดทุกช่วงเวลา
            </a>
          ` : ''}
          ${can(`${module.id}.create`) ? `
            <a href="#/module/${module.id}/new" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl ${hasActiveFilters ? 'border border-line bg-white text-ink hover:bg-canvas' : 'bg-primary text-white hover:bg-primary-dark'} px-5 text-sm font-bold">
              ${icon('plus', 16)}เพิ่มข้อมูลใหม่
            </a>
          ` : ''}
        </div>
      </div>`}
    </section>
  `;
}

export function detailPage({ module, group, record, references = activityReferences }) {
  return `
    ${pageHeading(group?.label || '', 'รายละเอียดข้อมูล', `ข้อมูล${module.short} วันที่ ${thaiDate(record.service_date)}`, `
      <div class="flex flex-wrap gap-2">
        ${can(`${module.id}.update`) ? outlinedButton('แก้ไข', `#/module/${module.id}/${encodeURIComponent(record.id)}/edit`, 'edit') : ''}
        ${can(`${module.id}.delete`) ? `
          <button type="button" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#eed8d5] bg-white px-4 text-sm font-bold text-[#b45148] hover:bg-[#fff7f6]" data-action="delete-activity" data-module="${module.id}" data-id="${esc(record.id)}">
            ${icon('trash', 17)}ลบรายการ
          </button>` : ''}
      </div>
    `, stopCode(module.id), headingMeta(module, group))}
    <div class="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
      <section class="panel-shadow rounded-2xl border border-line bg-white">
        <div class="border-b border-line px-5 py-5 sm:px-7">
          <h2 class="font-bold">ข้อมูลการดำเนินงาน</h2>
        </div>
        <dl class="grid min-w-0 grid-cols-1 gap-x-8 gap-y-0 p-5 sm:grid-cols-2 sm:p-7">
          ${module.fields.filter(f => !f.wasteTypeCode || isHazardousWaste(record.waste_type_id, references)).map((f) => `
            <div class="border-b border-[#edf1ed] py-4">
              <dt class="text-xs font-semibold text-muted">${esc(f.label)}</dt>
              <dd class="mt-1.5 break-words text-sm font-bold text-ink">${formatField(f, record[f.name], references)}</dd>
            </div>
          `).join('')}
        </dl>
      </section>
      <aside class="h-fit rounded-2xl border border-line bg-white p-5">
        <h2 class="text-sm font-bold">ประวัติรายการ</h2>
        <div class="mt-5 space-y-5 border-l-2 border-[#d8eadf] pl-4">
          <div>
            <p class="text-xs font-bold text-primary">บันทึกข้อมูล</p>
            <p class="mt-1 text-xs text-muted">${esc(record.created_by || 'ไม่ระบุ')}</p>
            <p class="mt-0.5 text-xs text-muted">${thaiDate(record.created_at)}</p>
          </div>
          <div>
            <p class="text-xs font-bold text-primary">แก้ไขล่าสุด</p>
            <p class="mt-1 text-xs text-muted">${esc(record.updated_by || 'ไม่ระบุ')}</p>
            <p class="mt-0.5 text-xs text-muted">${thaiDate(record.updated_at)}</p>
          </div>
        </div>
        <div class="mt-5 rounded-xl bg-[#f4f8f4] p-3 text-[11px] leading-relaxed text-muted">
          การเปลี่ยนแปลงถูกบันทึกใน Audit Log ของระบบ
        </div>
      </aside>
    </div>
  `;
}

export function formPage({ module, group, record = null, errors = {}, values = null, references = activityReferences, notice = '' }) {
  const editing = Boolean(record);
  const data = { ...(values || formDraft || record || {}) };
  const formFields = [...module.fields];
  if (module.id === 'drain-cleanings') {
    const locationIndex = formFields.findIndex(field => field.name === 'location');
    const typeIndex = formFields.findIndex(field => field.name === 'drain_work_type_id');
    [formFields[locationIndex], formFields[typeIndex]] = [formFields[typeIndex], formFields[locationIndex]];
  }
  if (!editing && !data.service_date) {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const part = (type) => parts.find((item) => item.type === type).value;
    data.service_date = `${part('year')}-${part('month')}-${part('day')}`;
  }
  const title = `${editing ? 'แก้ไข' : 'เพิ่ม'}ข้อมูล${module.short}`;

  return `
    ${pageHeading(group?.label || '', title, editing ? 'ตรวจสอบและแก้ไขรายละเอียดรายการนี้' : 'กรอกข้อมูลการดำเนินงานให้ครบตามช่องที่กำหนด', '', stopCode(module.id), headingMeta(module, group))}
    ${notice ? `<div role="status" class="mb-5 rounded-md border border-[#C9A04A] bg-[#FBF3DF] px-4 py-3 text-sm text-ink">${esc(notice)}</div>` : ''}
    <section class="panel-shadow w-full max-w-full min-w-0 rounded-2xl border border-line bg-white">
      <div class="border-b border-line px-5 py-5 sm:px-7">
        <h2 class="font-bold">รายละเอียดการดำเนินงาน</h2>
        <p class="mt-1 text-xs text-muted">ช่องที่มีเครื่องหมาย * จำเป็นต้องกรอก</p>
      </div>
      <form id="record-form" data-module="${module.id}" data-original-drain-type="${esc(record?.drain_work_type_id || '')}" data-id="${record ? esc(record.id) : ''}" novalidate class="p-5 sm:p-7">
        <div class="grid min-w-0 grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          ${formFields.map((f) => {
            const rendered = fieldInput(f, data[f.name] ?? '', errors[f.name], references);
            if (f.name === 'drain_work_type_id' && !(references['drain-work-types'] || []).some(item => item.is_active || String(item.id) === String(data[f.name]))) {
              return rendered + '<p class="text-sm text-muted sm:col-span-2">ยังไม่มีประเภทงานที่เลือกได้ กรุณาเพิ่มประเภทก่อนบันทึก' + (can('drain-work-types.create') && can('drain-work-types.view') ? ' <a class="underline text-primary" href="#/drain-work-types/new">เพิ่มประเภทงานลอกท่อ</a>' : ' หรือติดต่อผู้ดูแลประเภทงาน') + '</p>';
            }
            if (!f.wasteTypeCode) return rendered;
            const visible = isHazardousWaste(data.waste_type_id, references);
            const nameInput = fieldInput(f, visible ? data.hazardous_waste_name ?? '' : '', errors.hazardous_waste_name, references)
              .replace('name="hazardous_waste_name"', `name="hazardous_waste_name" ${visible ? '' : 'disabled'}`);
            return `<div class="min-w-0" data-hazardous-waste-field ${visible ? '' : 'hidden'}>${nameInput}</div>`;
          }).join('')}
        </div>
        <div class="mt-7 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
          <a href="${record ? `#/module/${module.id}/${encodeURIComponent(record.id)}` : `#/module/${module.id}`}" class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 text-sm font-bold text-[#566a60] hover:bg-canvas">
            ยกเลิก
          </a>
          <button type="submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark">
            ${icon('check', 18)}${editing ? 'บันทึกการแก้ไข' : 'บันทึกข้อมูล'}
          </button>
        </div>
      </form>
    </section>
  `;
}

export async function deleteActivity(moduleId, recordId, { navigate: nav = navigate, showToast: toastFn = showToast } = {}) {
  const confirmed = await showConfirmModal({
    title: 'ยืนยันการลบรายการ',
    message: 'รายการนี้จะถูกลบออกจากฐานข้อมูลอย่างถาวร คุณต้องการดำเนินการต่อหรือไม่?',
    confirmText: 'ลบรายการ',
    variant: 'danger',
    iconName: 'trash',
  });

  if (!confirmed) return;

  try {
    const url = `${apiActivityUrl(moduleId)}/${recordId}`;
    await apiRequest(url, { method: 'DELETE' });
    toastFn('ลบรายการเรียบร้อยแล้ว');
    nav(`/module/${moduleId}`);
  } catch (error) {
    toastFn(error.message || 'ไม่สามารถลบรายการได้', 'error');
  }
}

export async function submitActivity(form) {
  const moduleId = form.dataset.module;
  const module = modules.find((m) => m.id === moduleId);
  if (!module) return;

  const { data, errors } = validateForm(form, module, activityReferences);
  const existing = form.dataset.id ? { id: form.dataset.id, drain_work_type_id: form.dataset.originalDrainType || null } : null;

  if (Object.keys(errors).length) {
    formDraft = data;
    const group = groups.find((g) => g.id === module.group);
    const content = formPage({ module, group, record: existing, errors, values: data, references: activityReferences });
    const mainEl = document.querySelector('#main-content');
    if (mainEl) mainEl.innerHTML = content;
    bindPitPicker(document.getElementById('record-form'));
    document.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  try {
    const url = existing ? `${apiActivityUrl(module.id)}/${existing.id}` : apiActivityUrl(module.id);
    const method = existing ? 'PUT' : 'POST';
    const response = await apiRequest(url, { method, body: data });
    formDraft = null;
    navigate(`/module/${module.id}/${response.data.id}`);
    showToast('บันทึกข้อมูลแล้ว');
  } catch (error) {
    formDraft = data;
    const fieldErrors = error.fieldErrors || Object.fromEntries(Object.entries(error.fields || {}).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]));
    showToast(error.message || 'ไม่สามารถบันทึกข้อมูลได้', 'error');
    const group = groups.find((g) => g.id === module.group);
    const content = formPage({ module, group, record: existing, errors: fieldErrors, values: data, references: activityReferences });
    const mainEl = document.querySelector('#main-content');
    if (mainEl) mainEl.innerHTML = content;
    bindPitPicker(document.getElementById('record-form'));
    document.querySelector('[aria-invalid="true"]')?.focus();
  }
}

export async function renderActivitiesView(ctx) {
  const moduleId = ctx.parts[1];
  const module = modules.find((m) => m.id === moduleId);
  if (!module) {
    return `<div class="p-8 text-center text-muted">ไม่พบข้อมูลโมดูลงานบริการ</div>`;
  }
  const group = groups.find((g) => g.id === module.group);

  if (ctx.parts.length === 2) {
    const [result] = await Promise.all([refreshActivityData(moduleId, ctx.params), loadActivityReferences(module)]);
    if (!ctx.isCurrent()) return null;
    const requestedPage = Math.max(1, Number.parseInt(ctx.params.get('page'), 10) || 1);
    const lastPage = Math.max(1, Number(result.meta?.last_page) || 1);
    if (Number(result.meta?.total) > 0 && requestedPage > lastPage) {
      const nextParams = new URLSearchParams(ctx.params);
      nextParams.set('page', String(lastPage));
      navigate(`/module/${moduleId}?${nextParams}`);
      return null;
    }
    return listPage({ module, group, params: ctx.params, records: result.data, references: activityReferences, meta: result.meta });
  }

  if (ctx.parts.length === 3 && ctx.parts[2] === 'new') {
    if (!can(`${module.id}.create`)) {
      return `<div class="p-8 text-center text-red-600">ไม่มีสิทธิ์สร้างข้อมูลในหมวดนี้</div>`;
    }
    await loadActivityReferences(module);
    // A new record can arrive pre-filled from the URL (e.g. after collecting dried sludge on
    // the pit map, the septic-treatment form opens with the batch's dates and amounts).
    const prefill = {};
    for (const field of [{ name: 'service_date' }, ...module.fields]) {
      const value = ctx.params.get(field.name);
      if (value !== null && value !== '') prefill[field.name] = value;
    }
    const fromPond = ctx.params.get('from_pond');
    const notice = fromPond ? `ข้อมูลจากการเก็บตะกอนแห้งของ${fromPond} ตรวจสอบและกรอกช่องที่เหลือ แล้วกดบันทึก` : '';
    return formPage({ module, group, record: null, values: Object.keys(prefill).length ? prefill : null, notice, references: activityReferences });
  }

  const recordId = decodeURIComponent(ctx.parts[2] || '');
  let result;
  try {
    [result] = await Promise.all([apiRequest(`${apiActivityUrl(moduleId)}/${encodeURIComponent(recordId)}`), loadActivityReferences(module)]);
  } catch (error) {
    if (error.status === 404) return `<div class="p-8 text-center text-muted">ไม่พบรายการข้อมูลที่ต้องการ</div>`;
    throw error;
  }
  if (!ctx.isCurrent()) return null;
  const record = result.data;

  if (ctx.parts.length === 4 && ctx.parts[3] === 'edit') {
    if (!can(`${module.id}.update`)) {
      return `<div class="p-8 text-center text-red-600">ไม่มีสิทธิ์แก้ไขข้อมูลในหมวดนี้</div>`;
    }
    return formPage({ module, group, record, references: activityReferences });
  }

  return detailPage({ module, group, record, references: activityReferences });
}
