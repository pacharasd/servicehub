import { wastePieChart, distributionChart } from './components/dashboardCharts.js';
import { renderDatePresets } from './utils/filter.js';
import { pageHeading } from './utils/layout.js';
import { stopCode, lineNumber } from './data.js';

const metricUnits = {
  distance_km: 'กิโลเมตร', quantity: 'ลูกบาศก์เมตร', weight: 'กิโลกรัม', sediment_quantity: 'ลูกบาศก์เมตร',
  volume: 'ลูกบาศก์เมตร', treated_volume: 'ลูกบาศก์เมตร', fee_amount: 'บาท', sludge_quantity: 'กิโลกรัม',
  fertilizer_remaining_latest: 'กิโลกรัม', communities_count: 'ชุมชน', participants_count: 'คน',
};

const metricNames = {
  fertilizer_remaining_latest: 'ปุ๋ยคงเหลือล่าสุด',
};

// One formal municipal-green treatment for every service group; groups are told apart by name, not colour.
const corridorBase = {
  top: '',
  headerBg: 'bg-[#F3F5F2] border-b border-line',
  softIcon: 'bg-[#EEF2EF] text-ink',
  band: 'bg-[#F3F5F2] text-ink',
  iconText: 'text-muted',
};
const groupCorridors = {
  cleaning: { ...corridorBase, groupIcon: 'truck', subtitle: 'ดูแลความสะอาดถนน คลองสาธารณะ และพื้นที่สาธารณะ' },
  waste: { ...corridorBase, groupIcon: 'recycle', subtitle: 'จัดเก็บ ขนส่ง และกำจัดขยะมูลฝอยอย่างถูกต้อง' },
  sanitation: { ...corridorBase, groupIcon: 'truck', subtitle: 'สูบ ขนส่ง และบำบัดสิ่งปฏิกูลตามมาตรฐาน' },
  projects: { ...corridorBase, groupIcon: 'bars', subtitle: 'โครงการและการพัฒนาระบบจัดการมูลฝอย' },
};

const emptyIllustrationSvg = '<p class="text-xs text-muted">ยังไม่มีข้อมูลในช่วงเวลาที่เลือก</p>';

const dashboardDate = value => new Intl.DateTimeFormat('th-TH', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Bangkok',
}).format(new Date(`${String(value).slice(0, 10)}T12:00:00+07:00`));

const dashboardDateTime = value => value ? new Intl.DateTimeFormat('th-TH', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  timeZone: 'Asia/Bangkok',
}).format(new Date(String(value).replace(' ', 'T') + (String(value).includes('Z') || /[+-]\d\d:\d\d$/.test(String(value)) ? '' : '+00:00'))) : '—';

export function dashboardContent({ data, loading, error, params, groups, modules, icon, esc, number, moduleHref }) {
  const from = params.get('from') || data?.period?.from || '';
  const to = params.get('to') || data?.period?.to || '';
  const isFiltered = Boolean(from || to);
  const topControlBand = `
    ${pageHeading('', 'แดชบอร์ดฝ่ายบริการ', 'ภาพรวมงานบริการทุกหมวดจากฐานข้อมูลจริง ตามสิทธิ์การเข้าถึงของคุณ')}
    <div class="mb-5 rounded-md border border-line bg-white">
      <section aria-labelledby="dashboard-filter-title" class="p-4 sm:px-5 sm:py-3.5">
        <h2 id="dashboard-filter-title" class="sr-only">${isFiltered ? 'ช่วงวันที่ดำเนินงาน' : 'ข้อมูลสะสมทั้งหมดตั้งแต่เริ่มระบบ'}</h2>
        <div class="flex flex-wrap items-end justify-between gap-3">
          <form id="dashboard-filter" class="grid min-w-0 flex-1 basis-[440px] gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] sm:items-end">
            <label class="min-w-0 text-xs font-bold text-ink">ตั้งแต่วันที่<input class="field mt-1" type="date" name="from" value="${esc(from)}" placeholder="ทั้งหมด"></label>
            <label class="min-w-0 text-xs font-bold text-ink">ถึงวันที่<input class="field mt-1" type="date" name="to" value="${esc(to)}" placeholder="ทั้งหมด"></label>
            <button type="submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0D4A44] px-4 text-sm font-bold text-white hover:bg-[#0B4D45]">${icon('filter', 16)}<span>กรองข้อมูล</span></button>
            ${isFiltered ? '<a href="#/dashboard" class="flex min-h-11 items-center justify-center rounded-md border border-line bg-white px-3 text-sm text-muted hover:bg-canvas" title="คืนค่าเป็นทั้งหมดทุกช่วงเวลา">ดูทั้งหมด</a>' : ''}
          </form>
          ${renderDatePresets({ from, to, formId: 'dashboard-filter' })}
          <p id="dashboard-filter-error" role="alert" class="hidden w-full mt-2 text-sm text-red-700"></p>
        </div>
      </section>
    </div>
  `;

  if (loading || (!data && !error)) return `${topControlBand}<div role="status" aria-live="polite" class="rounded-md border border-line bg-white p-6 text-sm text-muted">กำลังโหลดข้อมูลภาพรวม…</div>`;
  if (error) return `${topControlBand}<div role="alert" class="rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700"><p class="font-semibold">โหลดข้อมูลภาพรวมไม่สำเร็จ</p><p class="mt-1">${esc(error)}</p><button type="button" data-action="retry-dashboard" class="mt-3 min-h-11 rounded-md border border-red-300 bg-white px-4 font-semibold">ลองอีกครั้ง</button></div>`;

  const visibleModules = modules.filter(module => Object.hasOwn(data.module_summary, module.id));
  const visible = id => visibleModules.some(module => module.id === id);
  const periodLink = id => (data.period?.from && data.period?.to)
    ? `${moduleHref(id)}?${new URLSearchParams({ from: data.period.from, to: data.period.to })}`
    : moduleHref(id);
  const periodTotal = data.period.total;
  const activeModuleCount = visibleModules.filter(module => data.module_summary[module.id].count > 0).length;
  const summaryCard = (label, value, suffix, description) => `
    <div class="dashboard-card bg-white px-5 py-4">
      <p class="text-sm text-muted">${label}</p>
      <p class="dashboard-kpi-number type-kpi mt-1 text-ink">${number(value)} <span class="text-sm font-normal text-muted">${suffix}</span></p>
      <p class="mt-1 text-xs text-muted">${description}</p>
    </div>
  `;

  const usersNote = coverage => coverage?.missing ? `ยังไม่ระบุจำนวน ${number(coverage.missing)} รายการ` : '';
  const metricText = (module, key, value) => {
    const label = metricNames[key] || module.fields.find(field => field.name === key)?.label || key;
    const note = key === 'service_users_count' ? usersNote(data.module_summary[module.id]?.service_users_coverage) : '';
    return `<div class="border-l border-line pl-3 text-left"><span class="block text-xs text-muted">${esc(label)}:</span><strong class="mt-0.5 block break-words text-sm font-bold tabular-nums text-ink">${value === null ? (key === 'service_users_count' ? 'ยังไม่มีข้อมูลจำนวนผู้ใช้บริการ' : 'ไม่มีข้อมูล') : `${number(value)} ${module.fields.find(field => field.name === key)?.unit || metricUnits[key] || ''}`}</strong>${note ? `<span class="mt-0.5 block text-xs text-muted">${note}</span>` : ''}</div>`;
  };
  const metricValue = (id, key) => data.module_summary[id]?.metrics[key] ?? 0;
  const waste = data.module_summary['waste-collections'];
  const wasteOverview = waste?.waste_overview;
  const groupMetrics = {
    cleaning: [
      ['ระยะทางงานอื่นรวม', visibleModules.filter(m => m.group === 'cleaning' && m.id !== 'waterway-cleanings').reduce((sum, m) => sum + metricValue(m.id, 'distance_km'), 0), 'กิโลเมตร', '', 'road'],
      ...(visible('waterway-cleanings') ? [['ระยะทางงานคลอง', metricValue('waterway-cleanings', 'distance_km'), 'เมตร', '', 'waves'], ['ผักตบชวาและมูลฝอยที่กำจัด', metricValue('waterway-cleanings', 'quantity'), 'ลูกบาศก์เมตร', '', 'box']] : []),
    ],
    waste: [
      ['น้ำหนักมูลฝอย', metricValue('waste-collections', 'weight'), 'กิโลกรัม', '', 'bag'],
    ],
    sanitation: [
      ...(visible('drain-cleanings') ? [['ตะกอนจากงานลอกท่อ', metricValue('drain-cleanings', 'sediment_quantity'), 'ลูกบาศก์เมตร', '', 'box']] : []),
      ...(visible('septic-pumpings') ? [['สิ่งปฏิกูลที่สูบ', metricValue('septic-pumpings', 'volume'), 'ลูกบาศก์เมตร', '', 'droplet'], ['ผู้ใช้บริการงานสูบสิ่งปฏิกูล', data.module_summary['septic-pumpings'].metrics.service_users_count ?? null, 'คน', usersNote(data.module_summary['septic-pumpings'].service_users_coverage), 'users']] : []),
      ...(visible('septic-treatments') ? [['บำบัดสิ่งปฏิกูลรวม', metricValue('septic-treatments', 'treated_volume'), 'ลูกบาศก์เมตร', '', 'flask'], ['ตะกอนสำหรับทำปุ๋ย', metricValue('septic-treatments', 'sludge_quantity'), 'กิโลกรัม', '', 'leaf']] : []),
    ],
    projects: [['ผู้เข้าร่วมโครงการ', metricValue('waste-management-projects', 'participants_count'), 'คน', '', 'users']],
  };
  const visibleGroups = groups.filter(group => visibleModules.some(m => m.group === group.id));
  const groupCards = visibleGroups.map(group => {
    const corridor = groupCorridors[group.id] || groupCorridors.cleaning;
    const firstMod = visibleModules.find(m => m.group === group.id);
    const groupCount = data.group_summary[group.id] || 0;
    const cols = group.id === 'waste' ? 'sm:grid-cols-2 lg:grid-cols-3' : group.id === 'cleaning' ? 'sm:grid-cols-3' : group.id === 'sanitation' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
    const metricBoxes = groupMetrics[group.id].map(([label, value, unit, note, ic]) => `
      <div class="flex min-w-0 items-start gap-2 text-left">
        <div class="min-w-0 flex-1 text-left">
          <dt class="text-xs leading-snug text-muted">${label}</dt><dd class="m-0 mt-0.5 text-left text-sm font-bold tabular-nums text-ink">${value === null ? 'ยังไม่มีข้อมูลจำนวนผู้ใช้บริการ' : `${number(value)} ${unit}`}${note ? `<span class="block text-xs font-normal text-muted">${note}</span>` : ''}</dd>
        </div>
      </div>
    `).join('');
    const extraWaste = group.id === 'waste' ? wastePieChart({ breakdown: wasteOverview?.breakdown, esc, number, icon }) : '';
    const emptyProject = group.id === 'projects' && groupCount === 0 ? emptyIllustrationSvg : '';
    return `
      <section class="dashboard-card department-card flex min-w-0 flex-col justify-between rounded-md border border-line bg-white p-5 ${corridor.top}">
        <div>
          <div class="flex items-start justify-between gap-3">
            <div class="flex min-w-0 items-center gap-3">
              <div class="min-w-0">
                <h3 class="flex items-center gap-2.5 break-words text-base font-bold text-ink"><span class="stop-tag" aria-hidden="true">${lineNumber(group.id)}</span>${esc(group.label)}</h3>
                <p class="mt-0.5 text-xs text-muted">${corridor.subtitle}</p>
              </div>
            </div>
            ${firstMod ? `<a href="${periodLink(firstMod.id)}" class="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"><span>ดูรายละเอียด</span>${icon('chevron', 14)}</a>` : ''}
          </div>
          <div class="mt-3">
            <p class="type-kpi tabular-nums text-ink">${number(groupCount)} <span class="text-xs font-normal text-muted">${isFiltered ? 'รายการในช่วงที่เลือก' : 'รายการสะสม'}</span></p>
          </div>
          <dl class="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 border-t border-[#EAEEEC] pt-3.5 ${cols}">${metricBoxes}${extraWaste}${emptyProject ? `<div class="flex items-center justify-end">${emptyProject}</div>` : ''}</dl>
        </div>
      </section>
    `;
  }).join('');

  const groupedModuleLedger = visibleGroups.map(group => {
    const groupMods = visibleModules.filter(m => m.group === group.id);
    const corridor = groupCorridors[group.id] || groupCorridors.cleaning;
    const groupCount = data.group_summary[group.id] || 0;
    const rows = groupMods.map(module => {
      const item = data.module_summary[module.id];
      const metricsHtml = Object.entries(item.metrics).map(([key, value]) => metricText(module, key, value)).join('');
      return `
        <a href="${periodLink(module.id)}" class="dash-stop grid min-w-0 grid-cols-1 items-center gap-3 border-t border-[#EAEEEC] bg-white px-4 py-3.5 transition hover:bg-[#F9FAF7] focus-visible:outline sm:px-5 lg:grid-cols-[minmax(280px,380px)_minmax(0,1fr)_auto]">
          <div class="flex min-w-0 items-center justify-between gap-3">
            <div class="flex min-w-0 items-center gap-3">
              <span class="stop-tag stop-tag-quiet" aria-hidden="true">${stopCode(module.id)}</span><span class="min-w-0 break-words text-sm font-bold leading-snug text-ink">${esc(module.short)}</span>
            </div>
            <strong class="shrink-0 text-sm font-bold tabular-nums text-ink">${number(item.count)} <span class="text-xs font-normal text-muted">รายการ</span></strong>
          </div>
          <div class="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">${metricsHtml || '<span class="text-xs text-muted">ไม่มีค่าปริมาณ</span>'}</div>
          <span class="hidden text-muted lg:inline-flex">${icon('chevron', 16)}</span>
        </a>
      `;
    }).join('');
    return `
      <div class="overflow-hidden rounded-md border border-line bg-white">
        <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 ${corridor.headerBg}">
          <div class="flex min-w-0 items-center gap-3">
            <div class="min-w-0">
              <h3 class="flex items-center gap-2.5 text-sm font-bold text-ink"><span class="stop-tag" aria-hidden="true">${lineNumber(group.id)}</span>${esc(group.label)}</h3>
              <p class="mt-0.5 text-xs text-muted">${corridor.subtitle}</p>
            </div>
          </div>
          <span class="inline-flex items-baseline gap-1.5 text-xs text-muted"><strong class="text-base font-bold tabular-nums text-ink">${number(groupCount)}</strong> รายการรวม</span>
        </div>
        ${rows}
      </div>
    `;
  }).join('');

  const recentRows = data.recent.slice(0, 6).map(item => {
    const module = modules.find(candidate => candidate.id === item.module);
    if (!module) return '';
    const corridor = groupCorridors[module.group] || groupCorridors.cleaning;
    return `
      <a href="${moduleHref(module.id)}/${encodeURIComponent(item.id)}" class="flex min-w-0 flex-col gap-2 border-t border-[#EAEEEC] px-4 py-3 transition hover:bg-[#F9FAF7] first:border-t-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <div class="min-w-0 flex-1">
            <strong class="block break-words text-sm font-bold text-ink">${esc(item.title || module.short)}</strong>
            <span class="block break-words text-xs text-muted">${esc(module.short)}</span>
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 text-xs sm:flex-col sm:items-end">
          <span class="inline-flex items-center gap-1 font-bold tabular-nums text-ink"><span class="font-normal text-muted">ดำเนินงาน:</span> ${dashboardDate(item.service_date)}</span>
          <time class="text-xs tabular-nums text-muted" datetime="${esc(item.created_at)}">บันทึกเมื่อ ${dashboardDateTime(item.created_at)}</time>
        </div>
      </a>
    `;
  }).join('');

  const periodTotalLabel = isFiltered ? 'รายการในช่วงที่เลือก' : 'รายการสะสมทั้งหมด';
  const periodDescription = (data.period?.from && data.period?.to)
    ? `${dashboardDate(data.period.from)} – ${dashboardDate(data.period.to)}`
    : from ? `ตั้งแต่ ${dashboardDate(from)} เป็นต้นไป` : to ? `ถึง ${dashboardDate(to)}` : 'ข้อมูลสะสมตั้งแต่เริ่มระบบ';

  const operationalSplit = `
    <div class="dashboard-panels mb-6 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
      <section class="flex min-w-0 flex-col overflow-hidden rounded-md border border-line bg-white" aria-labelledby="distribution-heading">
        <div class="flex items-start gap-3 border-b border-line bg-[#F3F5F2] px-4 py-3.5 sm:px-5">
          <div class="min-w-0">
            <h2 id="distribution-heading" class="text-base font-bold text-ink">สัดส่วนจำนวนรายการตามกลุ่มงาน</h2>
            <p class="mt-0.5 text-xs text-muted">${isFiltered ? 'ใช้ช่วงวันที่ที่เลือก' : 'ข้อมูลสะสมทั้งหมด'} · เฉพาะกลุ่มที่คุณมีสิทธิ์ดู</p>
          </div>
        </div>
        <div class="flex-1 p-4 sm:p-5">
          ${distributionChart({ groups: visibleGroups, summary: data.group_summary, esc, number, icon })}
        </div>
      </section>
      <section class="flex min-w-0 flex-col overflow-hidden rounded-md border border-line bg-white" aria-labelledby="recent-heading">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#F3F5F2] px-4 py-3.5 sm:px-5">
          <div class="flex min-w-0 items-start gap-3">
            <div class="min-w-0">
              <h2 id="recent-heading" class="text-base font-bold text-ink">สมุดบันทึกกิจกรรมล่าสุด</h2>
              <p class="mt-0.5 text-xs text-muted">เรียงตามเวลาบันทึก ครอบคลุมข้อมูลทุกช่วงเวลา</p>
            </div>
          </div>
          <a href="#/reports" class="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"><span>ดูรายงานสรุป</span>${icon('chevron', 14)}</a>
        </div>
        <div class="flex-1">${recentRows || '<p class="p-4 text-sm text-muted">ยังไม่มีรายการบันทึก</p>'}</div>
      </section>
    </div>
  `;

  return `
    ${topControlBand}
    <section aria-label="ยอดรวม" class="dashboard-summary mb-6 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-[#D8DDD8] sm:grid-cols-3">${summaryCard(periodTotalLabel, periodTotal, 'รายการ', periodDescription + (isFiltered ? ` · จากยอดสะสมทั้งหมด ${number(data.total)} รายการ` : ''))}${summaryCard('หมวดงานที่มีข้อมูล', activeModuleCount, 'หมวด', isFiltered ? 'มีรายการในช่วงวันที่ที่เลือก' : 'มีรายการสะสม เฉพาะหมวดที่คุณมีสิทธิ์ดู')}${summaryCard('ดำเนินงานวันนี้', data.today, 'รายการ', 'วันนี้ตามเวลาไทย ไม่ขึ้นกับช่วงที่เลือก')}</section>
    <section aria-labelledby="group-heading" class="mb-6"><div class="mb-3.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line pb-2"><h2 id="group-heading" class="text-lg font-bold text-ink">ดัชนีภาพรวม 4 กลุ่มงาน</h2><span class="text-xs text-muted">สรุปจำนวนรายการและปริมาณงานหลักตามสายงาน</span></div>${visibleModules.length ? `<div class="dashboard-summary grid grid-cols-1 gap-4 lg:grid-cols-2">${groupCards}</div>` : '<p class="rounded-md border border-line bg-white p-4 text-sm text-muted">ไม่มีหมวดงานที่คุณมีสิทธิ์ดู</p>'}</section>
    ${operationalSplit}
    <section aria-labelledby="module-heading" class="mb-6"><div class="mb-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2"><div class="flex items-center gap-2.5"><h2 id="module-heading" class="text-lg font-bold text-ink">ทะเบียนงานบริการรายหมวด (9 หมวดงาน)</h2></div><p class="text-xs text-muted">${isFiltered ? 'จำนวนและปริมาณในช่วงวันที่ที่เลือก' : 'จำนวนและปริมาณสะสมทั้งหมด'}; คลิกที่หมวดงานเพื่อดูรายละเอียดหรือบันทึกข้อมูล</p></div>${isFiltered && periodTotal === 0 ? '<p class="mb-4 rounded-md border border-line bg-white p-4 text-sm text-muted">ยังไม่มีรายการดำเนินงานในช่วงวันที่นี้ ลองเลือกช่วงอื่นเพื่อดูข้อมูล</p>' : ''}<div class="space-y-4">${groupedModuleLedger}</div></section>
`;
}
