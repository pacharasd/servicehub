/**
 * src/main.js — Enterprise Application Orchestrator
 * Conforms to ADR 0007 (Modular Vanilla JS ES Architecture) & WCAG 2.2 AA
 */
import './style.css';
import { groups, modules, stopCode } from './data.js';
import { initRouter, navigate, route } from './router.js';
import { apiRequest, can, canManageUsers } from './api.js';
import { esc, number, thaiDate, moduleHref } from './utils/format.js';
import { icon } from './utils/icons.js';
import { primaryButton, outlinedButton } from './utils/layout.js';
import { initToastContainer, showToast } from './components/toast.js';
import { initCustomSelects } from './components/select.js';
import { initThaiDatePickers, syncThaiDateInputs } from './components/thaiDatePicker.js';
import { debounce } from './utils/filter.js';
import {
  initShell,
  mountShell,
  toggleMobileMenu,
  closeUserMenu,
  toggleUserMenu,
  expandActiveSidebarGroup,
} from './components/navigation.js';

// Core Landing & Consolidated Feature Views
import { dashboardContent } from './dashboard.js';
import { renderUsersView } from './views/users.js';
import {
  renderActivitiesView,
  deleteActivity,
  submitActivity,
  syncHazardousWasteInput,
} from './views/activities.js';
import {
  renderReferencesView,
  deleteReference,
  refreshReferenceData,
  submitReference,
} from './views/references.js';
import { renderProfileView } from './views/profile.js';
import { renderAuditLogsView } from './views/auditLogs.js';
import { loadPonds, pondsPage, bindPondsPage, disposePondScene } from './views/ponds.js';
import { bindPitPicker } from './views/pondPicker.js';
import { reportBody } from './reports.js';

const app = document.querySelector('#app');

// State for dashboard and reports
let overview = null;
let overviewLoading = false;
let overviewError = '';
let overviewRequest = 0;

let reportData = {};
let reportDetail = null;
let reportMeta = null;
let reportLoading = false;
let reportError = '';
let reportRequest = 0;
let routeRetryAt = 0;

async function loadDashboard(ctx = null) {
  const requestId = ++overviewRequest;
  const { params } = route();
  const isCurrent = () => (ctx ? ctx.isCurrent() : route().parts[0] === 'dashboard');
  overviewLoading = true;
  overviewError = '';
  if (isCurrent()) renderDashboard();

  try {
    const query = new URLSearchParams();
    if (params.get('from')) query.set('from', params.get('from'));
    if (params.get('to')) query.set('to', params.get('to'));
    const url = (window.serviceHubUrls?.apiDashboard || '/api/dashboard') + (query.size ? `?${query}` : '');
    const result = await apiRequest(url);
    if (requestId !== overviewRequest || !isCurrent()) return;
    overview = result.data;
  } catch (error) {
    if (requestId !== overviewRequest || !isCurrent()) return;
    overviewError = error.message || 'ไม่สามารถโหลดภาพรวมได้';
  } finally {
    if (requestId === overviewRequest && isCurrent()) {
      overviewLoading = false;
      renderDashboard();
    }
  }
}

function renderDashboard() {
  if (route().parts[0] !== 'dashboard') return;
  const { params } = route();
  const content = dashboardContent({
    data: overview,
    loading: overviewLoading,
    error: overviewError,
    params,
    groups,
    modules,
    icon,
    esc,
    number,
    moduleHref,
  });
  mountShell(app, content, null, [{ label: 'แดชบอร์ดฝ่ายบริการ', current: true }], true);
  initCustomSelects();
}

async function loadReports(parts, params, ctx = null) {
  const module = parts[1] ? modules.find((m) => m.id === parts[1]) : null;
  const requestId = ++reportRequest;
  const expectedHash = route().hash;
  const isCurrent = () => (ctx ? ctx.isCurrent() : route().hash === expectedHash);
  reportLoading = true;
  reportError = '';
  if (isCurrent()) await renderReports(parts, params);

  try {
    const template = window.serviceHubUrls?.apiReportDetail || '/api/reports/__MODULE__';
    const base = window.serviceHubUrls?.apiReports || '/api/reports';
    const url = (module ? template.replace('__MODULE__', encodeURIComponent(module.id)) : base) + (params.size ? `?${params}` : '');
    const result = await apiRequest(url);
    if (requestId !== reportRequest || !isCurrent()) return;
    reportMeta = result.meta;
    if (module) reportDetail = result.data;
    else reportData = result.data;
  } catch (error) {
    if (requestId !== reportRequest || !isCurrent()) return;
    reportError = error.fields?.to?.[0] || error.fields?.from?.[0] || error.fields?.month?.[0] || error.message || 'โหลดรายงานไม่สำเร็จ';
  } finally {
    if (requestId === reportRequest && isCurrent()) {
      reportLoading = false;
      await renderReports(parts, params);
    }
  }
}

async function renderReports(parts, params) {
  if (route().parts[0] !== 'reports' || route().parts[1] !== parts[1]) return;
  const module = parts[1] ? modules.find((m) => m.id === parts[1]) : null;
  const content = reportBody({
    module,
    params,
    data: module ? reportDetail : reportData,
    meta: reportMeta,
    loading: reportLoading,
    error: reportError,
    modules,
    groups,
    can,
    esc,
    number,
    thaiDate,
    moduleHref,
  });
  const crumbs = module ? [{ label: 'รายงาน', href: '#/reports' }, { label: module.short, current: true }] : [{ label: 'รายงาน', current: true }];
  mountShell(app, content, 'reports', crumbs);
  initCustomSelects();
}

/**
 * Route Dispatch Table
 */
const routes = {
  dashboard: async (ctx) => {
    expandActiveSidebarGroup('dashboard');
    await loadDashboard(ctx);
  },
  users: async (ctx) => {
    if (!canManageUsers()) {
      navigate('#/dashboard');
      showToast('คุณไม่มีสิทธิ์เข้าถึงหน้านี้', 'error');
      return;
    }
    expandActiveSidebarGroup('users');
    mountShell(app, renderUsersView(ctx), 'users', [{ label: 'จัดการผู้ใช้งาน', current: true }]);
    initCustomSelects();
  },
  module: async (ctx) => {
    const moduleId = ctx.parts[1];
    if (moduleId && !can(`${moduleId}.view`)) {
      navigate('#/dashboard');
      showToast('คุณไม่มีสิทธิ์เข้าถึงหมวดงานบริการนี้', 'error');
      return;
    }
    expandActiveSidebarGroup(moduleId);
    const mod = modules.find((m) => m.id === moduleId);
    const crumbs = mod ? [{ label: mod.short, current: true, code: stopCode(mod.id) }] : [];
    if (document.querySelector('#filter-form')?.dataset.module !== moduleId || ctx.parts.length > 2) {
      mountShell(app, '<section class="panel-shadow rounded-2xl border border-line bg-white p-6" role="status">กำลังโหลดข้อมูล...</section>', moduleId, crumbs);
    }
    const content = await renderActivitiesView(ctx);
    if (!ctx.isCurrent()) return;
    mountShell(app, content, moduleId, crumbs);
    initCustomSelects();
  },
  'cleaning-zones': async (ctx) => {
    if (!can('cleaning-zones.view')) {
      navigate('#/dashboard');
      return;
    }
    expandActiveSidebarGroup('cleaning-zones');
    const content = await renderReferencesView('cleaning-zones', ctx);
    if (!ctx.isCurrent()) return;
    mountShell(app, content, 'cleaning-zones', [{ label: 'เขตรักษาความสะอาด', current: true }]);
    initCustomSelects();
  },
  'drain-work-types': async (ctx) => {
    if (!can('drain-work-types.view')) { mountShell(app, '<p role="alert">คุณไม่มีสิทธิ์ดูประเภทงานลอกท่อ</p>', 'drain-work-types'); return; }
    expandActiveSidebarGroup('drain-work-types');
    const content = await renderReferencesView('drain-work-types', ctx);
    if (!ctx.isCurrent()) return;
    mountShell(app, content, 'drain-work-types', [{label:'ประเภทงานลอกท่อ',current:true}]);
  },
  'waste-types': async (ctx) => {
    if (!can('waste-types.view')) {
      navigate('#/dashboard');
      return;
    }
    expandActiveSidebarGroup('waste-types');
    const content = await renderReferencesView('waste-types', ctx);
    if (!ctx.isCurrent()) return;
    mountShell(app, content, 'waste-types', [{ label: 'ประเภทขยะมูลฝอย', current: true }]);
    initCustomSelects();
  },
  ponds: async (ctx) => {
    if (!can('fermentation-ponds.view')) {
      navigate('#/dashboard');
      return;
    }
    disposePondScene();
    expandActiveSidebarGroup('fermentation-ponds');
    const crumbs = [{ label: 'งานสูบสิ่งปฏิกูล', href: '#/module/septic-pumpings', code: stopCode('septic-pumpings') }, { label: 'แผนผังบ่อหมัก', current: true }];
    mountShell(app, '<section class="rounded-md border border-line bg-white p-6" role="status">กำลังโหลดสถานะบ่อหมัก…</section>', 'fermentation-ponds', crumbs);
    try {
      await loadPonds();
    } catch (error) {
      if (!ctx.isCurrent()) return;
      mountShell(app, `<section role="alert" class="rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700"><p class="font-semibold">โหลดสถานะบ่อหมักไม่สำเร็จ</p><p class="mt-1">${esc(error.message || '')}</p></section>`, 'fermentation-ponds', crumbs);
      return;
    }
    if (!ctx.isCurrent()) return;
    mountShell(app, pondsPage(), 'fermentation-ponds', crumbs);
    bindPondsPage(document.getElementById('main-content'));
  },
  profile: async (ctx) => {
    expandActiveSidebarGroup('profile');
    mountShell(app, renderProfileView(ctx), 'profile', [{ label: 'โปรไฟล์ของฉัน', current: true }]);
  },
  'audit-logs': async (ctx) => {
    if (!can('audit-logs.view')) {
      navigate('#/dashboard');
      return;
    }
    expandActiveSidebarGroup('audit-logs');
    const content = await renderAuditLogsView(ctx);
    if (!ctx.isCurrent()) return;
    mountShell(app, content, 'audit-logs', [{ label: 'ประวัติการแก้ไข', current: true }]);
  },
  reports: async (ctx) => {
    expandActiveSidebarGroup('reports');
    await loadReports(ctx.parts, ctx.params, ctx);
  },
  '*': () => {
    navigate('#/dashboard');
  },
};

/**
 * Global Keyboard & Interaction Shortcuts
 */
function bindGlobalEvents() {
  document.addEventListener('click', async (e) => {
    const trigger = e.target.closest('[data-action]');

    if (!e.target.closest('#user-menu-container')) {
      closeUserMenu();
    }
    if (!e.target.closest('.relative')) {
      document.querySelectorAll('.custom-select-menu').forEach((m) => m.classList.add('hidden'));
    }

    if (!trigger) return;
    const action = trigger.dataset.action;

    if (action === 'open-menu') {
      toggleMobileMenu(true);
      document.querySelector('#sidebar [data-action="close-menu"]')?.focus();
      return;
    }
    if (action === 'close-menu') {
      toggleMobileMenu(false);
      document.querySelector('[data-action="open-menu"]')?.focus();
      return;
    }
    if (action === 'toggle-user-menu') {
      toggleUserMenu();
      return;
    }
    if (action === 'close-user-menu') {
      closeUserMenu();
      return;
    }
    if (action === 'delete-activity') {
      const moduleId = trigger.dataset.module;
      const recordId = trigger.dataset.id;
      await deleteActivity(moduleId, recordId, {
        navigate,
        showToast,
      });
      return;
    }
    if (action === 'delete-reference') {
      const type = trigger.dataset.type;
      const id = trigger.dataset.id;
      const name = trigger.dataset.name;
      const usage = Number(trigger.dataset.usage) || 0;
      await deleteReference(type, id, name, usage, {
        navigate,
        showToast,
        refreshData: refreshReferenceData,
      });
      return;
    }
    if (action === 'print-report') {
      window.print();
      return;
    }
    if (action === 'download-report') {
      e.preventDefault();
      if (trigger.dataset.downloading) return;
      trigger.dataset.downloading = 'true';
      trigger.setAttribute('aria-busy', 'true');
      try {
        const response = await fetch(trigger.href, { credentials: 'same-origin', headers: { Accept: 'application/json' } });
        if (!response.ok) {
          const body = await response.json().catch(() => ({}));
          const validation = Object.values(body.errors || {}).flat()[0];
          throw new Error(response.status === 422 ? validation || 'กรุณาตรวจช่วงวันที่' : response.status === 429 ? `คำขอมากเกินไป กรุณารอ ${response.headers.get('Retry-After') || 60} วินาทีแล้วลองใหม่` : response.status === 403 ? 'คุณไม่มีสิทธิ์ส่งออกรายงานนี้' : 'ดาวน์โหลดรายงานไม่สำเร็จ กรุณาลองอีกครั้ง');
        }
        const url = URL.createObjectURL(await response.blob());
        const link = document.createElement('a');
        link.href = url;
        link.download = 'รายงานงานบริการ.xlsx';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (error) {
        showToast(error.message || 'ดาวน์โหลดรายงานไม่สำเร็จ', 'error');
      } finally {
        delete trigger.dataset.downloading;
        trigger.removeAttribute('aria-busy');
      }
      return;
    }
    if (action === 'retry-dashboard') {
      loadDashboard();
      return;
    }
    if (action === 'retry-report') {
      const { parts, params } = route();
      loadReports(parts, params);
      return;
    }
    if (action === 'retry-route') {
      if (Date.now() < routeRetryAt) {
        showToast(`กรุณารออีก ${Math.ceil((routeRetryAt - Date.now()) / 1000)} วินาทีก่อนลองใหม่`, 'error');
        return;
      }
      navigate(route().hash);
      return;
    }
    if (action === 'toggle-mobile-filters') {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      trigger.setAttribute('aria-expanded', String(!expanded));
      trigger.querySelector('svg')?.classList.toggle('rotate-180', !expanded);
      panel?.classList.toggle('hidden', expanded);
      panel?.classList.toggle('flex', !expanded);
      return;
    }
    if (action === 'set-date-preset') {
      const from = trigger.dataset.from;
      const to = trigger.dataset.to;
      const formId = trigger.dataset.form;
      const form = formId ? document.getElementById(formId) : trigger.closest('form');
      if (form) {
        if (form.elements.period_mode) {
          const customRadio = form.querySelector('input[name="period_mode"][value="custom"]');
          if (customRadio) {
            customRadio.checked = true;
            customRadio.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
        if (form.elements.from) form.elements.from.value = from;
        if (form.elements.to) form.elements.to.value = to;
        syncThaiDateInputs(form);
        form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      }
      return;
    }
  });

  document.addEventListener('submit', async (e) => {
    if (e.target.id === 'record-form') {
      e.preventDefault();
      submitActivity(e.target);
      return;
    }
    if (e.target.id === 'drainType-form') { e.preventDefault(); submitReference(e.target, 'drain-work-types'); return; }
    if (e.target.id === 'drainType-filter') {
      e.preventDefault(); const q = new FormData(e.target).get('q')?.trim();
      navigate('/drain-work-types' + (q ? '?' + new URLSearchParams({q}) : '')); return;
    }
    if (e.target.id === 'zone-form') {
      e.preventDefault();
      submitReference(e.target, 'cleaning-zones');
      return;
    }
    if (e.target.id === 'wasteType-form') {
      e.preventDefault();
      submitReference(e.target, 'waste-types');
      return;
    }
    if (e.target.id === 'dashboard-filter') {
      e.preventDefault();
      const form = e.target;
      const from = form.elements.from.value;
      const to = form.elements.to.value;
      const error = form.parentElement.querySelector('#dashboard-filter-error');
      if (!from && !to) {
        if (error) error.classList.add('hidden');
        navigate('/dashboard');
        return;
      }
      if (!from || !to || from > to) {
        if (error) {
          error.textContent = !from || !to ? 'กรุณาระบุวันที่เริ่มต้นและสิ้นสุด' : 'วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น';
          error.classList.remove('hidden');
        }
        return;
      }
      if (error) error.classList.add('hidden');
      navigate(`/dashboard?${new URLSearchParams({ from, to })}`);
      return;
    }
    if (e.target.id === 'report-filter') {
      e.preventDefault();
      const form = e.target;
      const mode = form.elements.period_mode?.value;
      const params = new URLSearchParams();
      if (mode === 'month') {
        if (!form.elements.month?.value) return;
        params.set('month', form.elements.month.value);
      } else {
        const from = form.elements.from?.value;
        const to = form.elements.to?.value;
        const error = form.querySelector('#report-filter-error');
        if (!from || !to || from > to) {
          if (error) error.textContent = !from || !to ? 'กรุณาระบุวันที่เริ่มต้นและสิ้นสุด' : 'วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น';
          return;
        }
        if (error) error.textContent = '';
        params.set('from', from);
        params.set('to', to);
      }
      const target = `#/reports${form.dataset.reportModule ? `/${form.dataset.reportModule}` : ''}?${params}`;
      navigate(target.replace('#', ''));
      return;
    }
    if (e.target.id === 'filter-form') {
      e.preventDefault();
      const form = e.target;
      const params = new URLSearchParams();
      new FormData(form).forEach((value, key) => {
        const cleanValue = String(value).trim();
        if (cleanValue && !(key === 'sort' && cleanValue === 'newest')) params.set(key, cleanValue);
      });
      const target = `#/module/${form.dataset.module}${params.size ? `?${params}` : ''}`;
      if (target !== route().hash) navigate(target);
      return;
    }
    if (e.target.id === 'zone-filter') {
      e.preventDefault();
      const data = new FormData(e.target);
      const params = new URLSearchParams();
      if (String(data.get('q') || '').trim()) params.set('q', String(data.get('q')).trim());
      if (data.get('status') && data.get('status') !== 'all') params.set('status', data.get('status'));
      if (data.get('sort') === 'name') params.set('sort', 'name');
      navigate(`/cleaning-zones${params.size ? `?${params}` : ''}`);
      return;
    }
    if (e.target.id === 'wasteType-filter') {
      e.preventDefault();
      const data = new FormData(e.target);
      const params = new URLSearchParams();
      if (String(data.get('q') || '').trim()) params.set('q', String(data.get('q')).trim());
      navigate(`/waste-types${params.size ? `?${params}` : ''}`);
      return;
    }
    if (e.target.id === 'audit-filter') {
      e.preventDefault();
      const data = new FormData(e.target);
      const params = new URLSearchParams();
      if (String(data.get('q') || '').trim()) params.set('q', String(data.get('q')).trim());
      if (data.get('action') && data.get('action') !== 'all') params.set('action', data.get('action'));
      if (data.get('from')) params.set('from', data.get('from'));
      if (data.get('to')) params.set('to', data.get('to'));
      navigate(`/audit-logs${params.size ? `?${params}` : ''}`);
      return;
    }
  });

  const debouncedFormSubmit = debounce((form) => {
    if (form && form.isConnected) {
      form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }
  }, 500);

  document.addEventListener('input', (e) => {
    if (e.target.dataset.action === 'live-filter' && e.target.type !== 'date') {
      const form = e.target.form;
      if (form) debouncedFormSubmit(form);
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.name === 'waste_type_id' && e.target.closest('#record-form')) {
      syncHazardousWasteInput(e.target.form);
    }
    if (e.target.dataset.action === 'live-filter') {
      const form = e.target.form;
      if (form) {
        form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      }
    }
    if (e.target.name === 'period_mode' && e.target.closest('#report-filter')) {
      const form = e.target.form;
      const custom = e.target.value === 'custom';
      const m = form.querySelector('[data-report-month]');
      const c = form.querySelector('[data-report-custom]');
      if (m) m.hidden = custom;
      if (c) c.hidden = !custom;
      if (form.elements.month) form.elements.month.disabled = custom;
      if (form.elements.from) form.elements.from.disabled = !custom;
      if (form.elements.to) form.elements.to.disabled = !custom;
      syncThaiDateInputs(form);
    }
  });
}

/**
 * Application Bootstrap
 */
function bootstrap() {
  initToastContainer();
  initShell();
  initThaiDatePickers(app);
  bindGlobalEvents();

  initRouter(routes, {
    onDenied: (ctx) => {
      if (!ctx.isCurrent()) return;
      const content = `<section class="panel-shadow mx-auto max-w-lg rounded-2xl border border-line bg-white p-6 text-center" role="alert"><h1 class="text-xl font-bold">ไม่มีสิทธิ์เข้าถึงหน้านี้</h1><p class="mt-2 text-sm text-muted">บัญชีนี้ยังไม่ได้รับสิทธิ์ดูข้อมูลในหมวดที่เลือก</p><a href="#/dashboard" class="mt-5 inline-flex min-h-11 items-center font-bold text-primary underline">กลับแดชบอร์ด</a></section>`;
      mountShell(app, content, null, [{ label: 'ไม่มีสิทธิ์เข้าถึง', current: true }]);
    },
    onError: (error, ctx) => {
      if (!ctx.isCurrent()) return;
      const rateLimited = error.status === 429;
      const retryAfter = Number(error.retryAfterSeconds) || 0;
      routeRetryAt = rateLimited && retryAfter > 0 ? Date.now() + retryAfter * 1000 : 0;
      const title = rateLimited ? 'คำขอถี่เกินกำหนด' : error.status === 403 ? 'ไม่มีสิทธิ์เข้าถึงข้อมูล' : 'โหลดหน้าไม่สำเร็จ';
      const description = rateLimited
        ? `กรุณารอ${retryAfter > 0 ? ` ${retryAfter} วินาที` : 'สักครู่'}ก่อนลองใหม่`
        : error.status === 403 ? 'บัญชีนี้ยังไม่ได้รับสิทธิ์ดูข้อมูลในส่วนที่เลือก' : 'กรุณาลองใหม่อีกครั้ง หากยังพบปัญหาให้ติดต่อผู้ดูแลระบบ';
      const content = `<section class="panel-shadow mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-6 text-center" role="alert"><h1 class="text-xl font-bold">${title}</h1><p class="mt-2 text-sm text-muted">${description}</p><button type="button" data-action="retry-route" class="mt-5 min-h-11 rounded-xl border border-line px-4 font-bold text-primary">ลองอีกครั้ง</button></section>`;
      mountShell(app, content, null, [{ label: 'โหลดหน้าไม่สำเร็จ', current: true }]);
    },
    afterRender: () => {
      initCustomSelects();
      bindPitPicker(document.getElementById('record-form'));
    },
  });
}

bootstrap();
