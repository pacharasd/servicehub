/**
 * src/components/navigation.js
 * Application Navigation, Responsive Sidebar, Topbar, and Shell Component
 * Conforms to ADR 0007, ADR 0009 & WCAG 2.2 Level AA (Landmarks & Touch Targets)
 */

const fallbackLogoUrl = new URL('../assets/nonthaburi-logo.png', import.meta.url).href;
import { can, canManageUsers } from '../api.js';
import { esc, moduleHref, roleBadgeMap, roleNameMap } from '../utils/format.js';
import { icon } from '../utils/icons.js';
import { modules as serviceModules, lineNumber } from '../data.js';

const lineTag = (groupId, fallbackIcon) => { const n = lineNumber(groupId); return n ? `<span class="line-tag" aria-hidden="true">${n}</span>` : icon(fallbackIcon, 18, 'shrink-0'); };
const moduleGroup = moduleId => serviceModules.find(item => item.id === moduleId)?.group;

const ZONE_HREF = '#/cleaning-zones';
const WASTE_TYPE_HREF = '#/waste-types';

export const sidebarItems = [
  {
    type: 'group',
    id: 'cleaning',
    label: 'งานบริการรักษาความสะอาด',
    icon: 'sparkles',
    children: [
      { module: 'road-washings', label: 'การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด', children: [{ module: 'cleaning-zones', href: ZONE_HREF, label: 'เขตรักษาความสะอาด' }] },
      { module: 'waterway-cleanings', label: 'การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ' },
      { module: 'road-sweepings', label: 'การกวาดทำความสะอาดฝุ่นถนนสาธารณะ' },
      { module: 'outsourced-cleanings', label: 'กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม' },
    ],
  },
  { type: 'link', module: 'waste-collections', label: 'งานบริหารจัดการมูลฝอย', icon: 'recycle', children: [{ module: 'waste-types', href: WASTE_TYPE_HREF, label: 'ประเภทขยะมูลฝอย' }] },
  {
    type: 'group',
    id: 'sanitation',
    label: 'งานบริหารจัดการสิ่งปฏิกูล',
    icon: 'droplet',
    children: [
      { module: 'drain-cleanings', label: 'งานลอกท่อระบายน้ำ', children: [{module:'drain-work-types',href:'#/drain-work-types',label:'ประเภทงานลอกท่อ'}] },
      { module: 'septic-pumpings', label: 'งานสูบสิ่งปฏิกูล', children: [{ module: 'fermentation-ponds', href: '#/ponds', label: 'แผนผังบ่อหมัก' }] },
      { module: 'septic-treatments', label: 'การบำบัดสิ่งปฏิกูล' },
    ],
  },
  { type: 'link', module: 'waste-management-projects', label: 'โครงการต่าง ๆ', icon: 'chart' },
];

let mobileOpen = false;
let userMenuOpen = false;
let desktopCollapsed = false;
let shellInitialized = false;
try { desktopCollapsed = localStorage.getItem('servicehub.sidebar-collapsed') === 'true'; } catch { /* Storage may be disabled. */ }
const expandedSidebarGroups = new Set();

export function toggleDesktopSidebar(collapsed = !desktopCollapsed) {
  desktopCollapsed = collapsed;
  try { localStorage.setItem('servicehub.sidebar-collapsed', String(collapsed)); } catch { /* Preference is optional. */ }
  syncMobileNavigation();
}

export function openSidebarGroup(groupId) {
  toggleDesktopSidebar(false);
  expandedSidebarGroups.add(groupId);
  const panel = document.getElementById(`sidebar-group-${groupId}`) || document.getElementById(`sidebar-subgroup-${groupId}`);
  if (panel) panel.hidden = false;
  document.querySelectorAll(`[data-group="${groupId}"][aria-expanded]`).forEach(button => button.setAttribute('aria-expanded', 'true'));
  document.querySelector(`[data-group="${groupId}"][aria-expanded] svg:last-child`)?.classList.add('rotate-180');
  document.querySelector(`[data-group="${groupId}"][aria-expanded]`)?.focus();
}

export function toggleMobileMenu(open) {
  const wasOpen = mobileOpen;
  mobileOpen = typeof open === 'boolean' ? open : !mobileOpen;
  syncMobileNavigation();
  if (!wasOpen && mobileOpen) document.querySelector('#sidebar [data-action="close-menu"]')?.focus();
  if (wasOpen && !mobileOpen && window.innerWidth < 1024) document.querySelector('[data-action="open-menu"]')?.focus();
}

export function closeUserMenu() {
  userMenuOpen = false;
  const menu = document.getElementById('user-menu-dropdown');
  const btn = document.getElementById('user-menu-button');
  if (menu) {
    menu.classList.add('opacity-0', 'invisible', '-translate-y-1', 'pointer-events-none');
    menu.classList.remove('opacity-100', 'visible', 'translate-y-0', 'pointer-events-auto');
    menu.hidden = true;
  }
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
    btn.classList.remove('border-primary', 'bg-[#EEF2EF]');
    btn.querySelector('svg:last-child')?.classList.remove('rotate-180');
  }
}

export function toggleUserMenu() {
  userMenuOpen = !userMenuOpen;
  const menu = document.getElementById('user-menu-dropdown');
  const btn = document.getElementById('user-menu-button');
  if (menu) {
    if (userMenuOpen) {
      menu.classList.remove('opacity-0', 'invisible', '-translate-y-1', 'pointer-events-none');
      menu.classList.add('opacity-100', 'visible', 'translate-y-0', 'pointer-events-auto');
      menu.hidden = false;
      menu.querySelector('a, button')?.focus();
    } else {
      menu.classList.add('opacity-0', 'invisible', '-translate-y-1', 'pointer-events-none');
      menu.classList.remove('opacity-100', 'visible', 'translate-y-0', 'pointer-events-auto');
      menu.hidden = true;
      btn?.focus();
    }
  }
  if (btn) {
    btn.setAttribute('aria-expanded', String(userMenuOpen));
    btn.classList.toggle('border-primary', userMenuOpen);
    btn.classList.toggle('bg-[#EEF2EF]', userMenuOpen);
    btn.querySelector('svg:last-child')?.classList.toggle('rotate-180', userMenuOpen);
  }
}

export function expandActiveSidebarGroup(currentModule) {
  const activeGroup = sidebarItems.find((item) =>
    item.type === 'group' &&
    item.children.some((child) => child.module === currentModule || child.children?.some((nested) => nested.module === currentModule))
  );
  if (currentModule === 'waste-collections' || currentModule === 'waste-types') {
    expandedSidebarGroups.add('waste-collections');
  }
  if (activeGroup) {
    expandedSidebarGroups.add(activeGroup.id);
    const activeSubgroup = activeGroup.children.find(
      (child) => child.children?.some((nested) => nested.module === currentModule) || (child.module === currentModule && child.children)
    );
    if (activeSubgroup) expandedSidebarGroups.add(activeSubgroup.module);
  }
}

export function toggleSidebarGroup(groupId) {
  if (expandedSidebarGroups.has(groupId)) {
    expandedSidebarGroups.delete(groupId);
  } else {
    expandedSidebarGroups.add(groupId);
  }
}

export function syncMobileNavigation() {
  const isMobile = window.innerWidth < 1024;
  document.documentElement.classList.toggle('sidebar-collapsed', desktopCollapsed);
  document.querySelectorAll('[data-action="toggle-desktop-sidebar"]').forEach(button => {
    button.setAttribute('aria-expanded', String(!desktopCollapsed));
    button.setAttribute('aria-label', desktopCollapsed ? 'ขยายเมนู' : 'ย่อเมนู');
  });
  document.querySelectorAll('.sidebar-expanded').forEach(element => { element.inert = !isMobile && desktopCollapsed; });
  document.querySelectorAll('.sidebar-rail').forEach(element => { element.inert = isMobile || !desktopCollapsed; });
  document.body.style.overflow = isMobile && mobileOpen ? 'hidden' : '';
  document.querySelectorAll('.app-shell').forEach(element => { element.inert = isMobile && mobileOpen; });
  const sidebarElement = document.getElementById('sidebar');
  const backdrop = document.getElementById('mobile-backdrop');

  if (backdrop) {
    backdrop.classList.toggle('opacity-100', isMobile && mobileOpen);
    backdrop.classList.toggle('pointer-events-auto', isMobile && mobileOpen);
    backdrop.classList.toggle('visible', isMobile && mobileOpen);
    backdrop.classList.toggle('opacity-0', !isMobile || !mobileOpen);
    backdrop.classList.toggle('pointer-events-none', !isMobile || !mobileOpen);
    backdrop.classList.toggle('invisible', !isMobile || !mobileOpen);
  }

  if (sidebarElement) {
    sidebarElement.inert = isMobile && !mobileOpen;
    sidebarElement.setAttribute('aria-hidden', String(!mobileOpen && isMobile));
    if (isMobile) {
      sidebarElement.classList.toggle('-translate-x-full', !mobileOpen);
      sidebarElement.classList.toggle('translate-x-0', mobileOpen);
      sidebarElement.classList.toggle('invisible', !mobileOpen);
      sidebarElement.classList.toggle('pointer-events-none', !mobileOpen);
      sidebarElement.classList.toggle('visible', mobileOpen);
      sidebarElement.classList.toggle('pointer-events-auto', mobileOpen);
    } else {
      sidebarElement.classList.remove('-translate-x-full', 'invisible', 'pointer-events-none');
      sidebarElement.classList.add('translate-x-0', 'visible', 'pointer-events-auto');
    }
  }

  const openBtn = document.querySelector('[data-action="open-menu"]');
  if (openBtn) {
    openBtn.setAttribute('aria-expanded', String(mobileOpen));
  }
}

const navItemIdle = 'text-[#C9D8D2] hover:bg-[#123A33] hover:text-white';
const navSubItemIdle = 'text-[#AFC4BC] hover:bg-[#123A33] hover:text-white';
const navGroupActive = 'bg-[#123A33] text-white';

function sidebarNavItem(item, currentModule) {
  if (item.type === 'link') {
    if (!can(`${item.module}.view`)) return '';
    const active = currentModule === item.module;
    if (!item.children) {
      return `<a href="${moduleHref(item.module)}" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm leading-5 ${active ? 'nav-active' : navItemIdle}" ${active ? 'aria-current="page"' : ''}>${lineTag(moduleGroup(item.module), item.icon)}<span class="min-w-0 whitespace-normal break-words">${esc(item.label)}</span></a>`;
    }
    const visibleNested = item.children.filter((child) => can(`${child.module}.view`));
    if (!visibleNested.length) {
      return `<a href="${moduleHref(item.module)}" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm leading-5 ${active ? 'nav-active' : navItemIdle}" ${active ? 'aria-current="page"' : ''}>${lineTag(moduleGroup(item.module), item.icon)}<span class="min-w-0 whitespace-normal break-words">${esc(item.label)}</span></a>`;
    }
    const nestedActive = visibleNested.some((child) => child.module === currentModule);
    const expanded = expandedSidebarGroups.has(item.module);
    return `<div class="mb-0.5 min-w-0"><div class="flex min-w-0 items-stretch rounded-md ${active ? 'nav-active' : nestedActive ? navGroupActive : 'text-[#C9D8D2]'}"><a href="${moduleHref(item.module)}" class="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-l-md px-3 py-2 text-sm leading-5 hover:bg-[#123A33] hover:text-white" ${active ? 'aria-current="page"' : ''}>${lineTag(moduleGroup(item.module), item.icon)}<span class="min-w-0 whitespace-normal break-words">${esc(item.label)}</span></a><button type="button" data-action="toggle-sidebar-subgroup" data-group="${item.module}" aria-expanded="${expanded}" aria-controls="sidebar-subgroup-${item.module}" aria-label="${expanded ? 'ปิด' : 'เปิด'}เมนูย่อยของ${esc(item.label)}" class="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-r-md hover:bg-[#123A33] hover:text-white">${icon('chevronDown', 16, `transition-transform ${expanded ? 'rotate-180' : ''}`)}</button></div><div id="sidebar-subgroup-${item.module}" class="route-line" ${expanded ? '' : 'hidden'}>${visibleNested.map((child) => {
      const selected = currentModule === child.module;
      return `<a href="${child.href || moduleHref(child.module)}" class="my-0.5 flex min-h-11 min-w-0 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${selected ? 'nav-active' : navSubItemIdle}" ${selected ? 'aria-current="page"' : ''}><span class="min-w-0 whitespace-normal break-words">${esc(child.label)}</span></a>`;
    }).join('')}</div></div>`;
  }

  const visibleChildren = item.children.filter((child) => can(`${child.module}.view`));
  if (!visibleChildren.length) return '';
  const expanded = expandedSidebarGroups.has(item.id);
  const active = visibleChildren.some((child) => child.module === currentModule || child.children?.some((nested) => nested.module === currentModule && can(`${nested.module}.view`)));
  return `<div class="mb-0.5">
    <button type="button" data-action="toggle-sidebar-group" data-group="${item.id}" aria-expanded="${expanded}" aria-controls="sidebar-group-${item.id}" class="flex min-h-11 w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm leading-5 ${active ? navGroupActive : navItemIdle}">
      ${lineTag(item.id, item.icon)}<span class="min-w-0 flex-1 whitespace-normal break-words">${esc(item.label)}</span>${icon('chevronDown', 16, `shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`)}
    </button>
    <div id="sidebar-group-${item.id}" class="route-line" ${expanded ? '' : 'hidden'}>
      ${visibleChildren.map((child) => {
        const selected = currentModule === child.module;
        const href = child.href || moduleHref(child.module);
        if (!child.children) return `<a href="${href}" class="my-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${selected ? 'nav-active' : navSubItemIdle}" ${selected ? 'aria-current="page"' : ''}><span class="whitespace-normal break-words">${esc(child.label)}</span></a>`;
        const visibleGrandchildren = child.children.filter((nested) => can(`${nested.module}.view`));
        if (!visibleGrandchildren.length) return `<a href="${href}" class="my-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${selected ? 'nav-active' : navSubItemIdle}" ${selected ? 'aria-current="page"' : ''}><span class="whitespace-normal break-words">${esc(child.label)}</span></a>`;
        const subExpanded = expandedSidebarGroups.has(child.module);
        const nestedActive = child.children.some((nested) => nested.module === currentModule);
        return `<div class="my-0.5 min-w-0"><div class="flex min-w-0 items-stretch rounded-md ${selected ? 'nav-active' : nestedActive ? navGroupActive : 'text-[#AFC4BC]'}"><a href="${href}" class="flex min-h-11 min-w-0 flex-1 items-center rounded-l-md px-3 py-2 text-[13px] leading-5 hover:bg-[#123A33] hover:text-white" ${selected ? 'aria-current="page"' : ''}><span class="min-w-0 whitespace-normal break-words">${esc(child.label)}</span></a><button type="button" data-action="toggle-sidebar-subgroup" data-group="${child.module}" aria-expanded="${subExpanded}" aria-controls="sidebar-subgroup-${child.module}" aria-label="${subExpanded ? 'ปิด' : 'เปิด'}เมนูย่อยของ${esc(child.label)}" class="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-r-md hover:bg-[#123A33] hover:text-white">${icon('chevronDown', 16, `transition-transform ${subExpanded ? 'rotate-180' : ''}`)}</button></div><div id="sidebar-subgroup-${child.module}" class="route-line route-line-nested" ${subExpanded ? '' : 'hidden'}>${visibleGrandchildren.map((nested) => {
          const nestedSelected = currentModule === nested.module;
          return `<a href="${nested.href || moduleHref(nested.module)}" class="my-0.5 flex min-h-11 min-w-0 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${nestedSelected ? 'nav-active' : navSubItemIdle}" ${nestedSelected ? 'aria-current="page"' : ''}><span class="min-w-0 whitespace-normal break-words">${esc(nested.label)}</span></a>`;
        }).join('')}</div></div>`;
      }).join('')}
    </div>
  </div>`;
}

export function sidebar(currentModule, dashboard) {
  const logoUrl = window.serviceHubUrls?.logo || fallbackLogoUrl;
  return `
    <div id="mobile-backdrop" class="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs transition-opacity duration-200 motion-reduce:transition-none lg:hidden ${mobileOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'}" data-action="close-menu" aria-hidden="true"></div>
    <aside id="sidebar" role="complementary" aria-label="แถบเมนูหลัก" class="fixed inset-y-0 left-0 z-50 flex w-[296px] max-w-[calc(100vw-24px)] flex-col border-r border-[#1E463E] bg-[#0A2A25] text-[#E6F0EE] transition-transform duration-200 motion-reduce:transition-none lg:translate-x-0 lg:visible lg:pointer-events-auto ${mobileOpen ? 'translate-x-0 visible pointer-events-auto' : '-translate-x-full invisible pointer-events-none'}" ${mobileOpen ? 'aria-hidden="false"' : 'aria-hidden="true"'}>
      <div class="sidebar-brand flex h-[68px] items-center gap-3 border-b-2 border-[#A8873A] px-4">
        <img src="${logoUrl}" alt="ตราเทศบาลนครนนทบุรี" class="h-10 w-10 shrink-0 rounded-full bg-white p-0.5 object-contain">
        <div class="sidebar-brand-text min-w-0 flex-1"><div class="text-[15px] font-bold text-white leading-snug">เทศบาลนครนนทบุรี</div><div class="text-[12px] leading-snug text-[#C9D8D2]">สำนักสาธารณสุขและสิ่งแวดล้อม</div></div>
        <button type="button" class="ml-auto flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-[#AFC4BC] hover:bg-[#123A33] hover:text-white lg:hidden" data-action="close-menu" aria-label="ปิดเมนู">${icon('close', 20)}</button>
      </div>
      ${sidebarRail(currentModule, dashboard)}
      <nav aria-label="เมนูหลัก" role="navigation" class="sidebar-expanded scrollbar-thin flex-1 overflow-y-auto px-3 pb-6 pt-3">
        <a href="#/dashboard" class="mb-1 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${dashboard ? 'nav-active' : navItemIdle}" ${dashboard ? 'aria-current="page"' : ''}>${icon('grid', 18)}<span>แดชบอร์ดฝ่ายบริการ</span></a>
        ${sidebarItems.map((item) => sidebarNavItem(item, currentModule)).join('')}
        ${!can('road-washings.view') && can('cleaning-zones.view') ? `<a href="${ZONE_HREF}" class="mb-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${currentModule === 'cleaning-zones' ? 'nav-active' : navItemIdle}">เขตรักษาความสะอาด</a>` : ''}
        ${!can('drain-cleanings.view') && can('drain-work-types.view') ? `<a href="#/drain-work-types" class="flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${currentModule === 'drain-work-types' ? 'nav-active' : navItemIdle}">ประเภทงานลอกท่อ</a>` : ''}
        ${!can('waste-collections.view') && can('waste-types.view') ? `<a href="${WASTE_TYPE_HREF}" class="mb-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${currentModule === 'waste-types' ? 'nav-active' : navItemIdle}">ประเภทขยะมูลฝอย</a>` : ''}
        <div class="my-2 border-t border-[#1E463E] pt-2">
          <a href="#/reports" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${currentModule === 'reports' ? 'nav-active' : navItemIdle}" ${currentModule === 'reports' ? 'aria-current="page"' : ''}>${icon('chart', 18)}รายงาน</a>
          ${can('audit-logs.view') ? `<a href="#/audit-logs" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${currentModule === 'audit-logs' ? 'nav-active' : navItemIdle}">${icon('info', 18)}ประวัติการแก้ไข</a>` : ''}
        </div>
        ${canManageUsers() ? `<div class="my-2 border-t border-[#1E463E] pt-2"><a href="#/users" class="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${currentModule === 'users' ? 'nav-active' : navItemIdle}" ${currentModule === 'users' ? 'aria-current="page"' : ''}>${icon('users', 18)}<span>จัดการผู้ใช้งาน</span></a></div>` : ''}
        <div class="mt-2 border-t border-[#1E463E] pt-2">
          <a href="#/profile" class="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${currentModule === 'profile' ? 'nav-active' : navItemIdle}" ${currentModule === 'profile' ? 'aria-current="page"' : ''}>
            ${icon('users', 18)}<span>โปรไฟล์ของฉัน</span>
          </a>
        </div>
      </nav>
    </aside>
  `;
}

export function topbar(breadcrumbs = []) {
  const user = window.serviceHubUser || {};
  const initial = (user.name || user.username || 'U').slice(0, 1).toUpperCase();
  const initials = (user.name || user.username || 'U').slice(0, 2).toUpperCase();
  const primaryRole = (user.roles || [])[0] || 'viewer';

  return `
    <header role="banner" class="app-header sticky top-0 z-30 flex h-14 lg:h-16 w-full max-w-full min-w-0 items-center justify-between border-b border-line bg-[#FFFFFF] px-4 sm:px-6">
      <div class="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <button type="button" data-action="toggle-desktop-sidebar" class="desktop-sidebar-toggle min-h-11 min-w-11 items-center justify-center rounded-md text-muted hover:bg-canvas" aria-label="${desktopCollapsed ? 'ขยายเมนู' : 'ย่อเมนู'}" aria-expanded="${!desktopCollapsed}" aria-controls="sidebar">${icon('menu', 20)}</button>
        <button type="button" class="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md p-2 text-ink hover:bg-canvas lg:hidden" data-action="open-menu" aria-label="เปิดเมนู" aria-expanded="${mobileOpen}" aria-controls="sidebar">${icon('menu', 22)}</button>
        <nav aria-label="เส้นทางหน้า" role="navigation" class="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2 overflow-hidden whitespace-nowrap text-xs text-muted sm:text-sm">
          <a class="shrink-0 hover:text-primary" href="#/dashboard">หน้าหลัก</a>
          ${breadcrumbs.map((crumb) => `${icon('chevron', 14, 'shrink-0 text-[#9ba8a3]')}${crumb.code ? `<span class="stop-tag stop-tag-sm" aria-hidden="true">${esc(crumb.code)}</span>` : ''}<span class="min-w-0 truncate ${crumb.current ? 'font-bold text-ink' : ''}">${crumb.href ? `<a href="${crumb.href}" class="inline-block max-w-[85px] xs:max-w-[120px] sm:max-w-none truncate align-bottom hover:text-primary">${esc(crumb.label)}</a>` : `<span class="inline-block max-w-[85px] xs:max-w-[120px] sm:max-w-none truncate align-bottom">${esc(crumb.label)}</span>`}</span>`).join('')}
        </nav>
      </div>
      <div class="ml-2 flex shrink-0 items-center gap-2 sm:gap-3">
        <div id="user-menu-container" class="relative">
          <button type="button" data-action="toggle-user-menu" id="user-menu-button" aria-haspopup="menu" aria-expanded="${userMenuOpen}" aria-controls="user-menu-dropdown" class="flex min-h-11 items-center gap-2 rounded-md border border-line bg-white px-2.5 py-1.5 text-xs text-ink transition hover:border-[#9eb3ab] hover:bg-canvas focus:outline-none focus:ring-2 focus:ring-primary/20 ${userMenuOpen ? 'border-primary bg-[#EEF2EF]' : ''}" aria-label="เมนูผู้ใช้งาน ${esc(user.name || user.username)}">
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#0A2A25] text-xs font-bold text-white">${esc(initial)}</span>
            <span class="hidden max-w-[130px] truncate sm:inline">${esc(user.name || user.username)}</span>
            ${icon('chevronDown', 14, `shrink-0 text-muted transition-transform duration-150 ${userMenuOpen ? 'rotate-180' : ''}`)}
          </button>
          <div id="user-menu-dropdown" class="absolute right-0 top-full mt-1.5 w-64 max-w-[calc(100vw-24px)] rounded-md border border-line bg-white p-1.5 z-50 transition-all ${userMenuOpen ? 'opacity-100 visible translate-y-0 pointer-events-auto' : 'opacity-0 invisible -translate-y-1 pointer-events-none'}" role="menu" aria-labelledby="user-menu-button" ${userMenuOpen ? '' : 'hidden'}>
            <div class="rounded-sm bg-canvas p-3 border border-line">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#0A2A25] text-sm font-bold text-white">
                  ${esc(initials)}
                </div>
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-bold text-ink truncate">${esc(user.name || user.username)}</div>
                  <div class="text-[11px] text-muted truncate">@${esc(user.username)}</div>
                  <div class="mt-1">
                    <span class="inline-flex items-center rounded-xs border px-1.5 py-0.5 text-[10px] ${roleBadgeMap[primaryRole] || 'border-gray-200 bg-gray-50 text-gray-700'}">
                      ${esc(roleNameMap[primaryRole] || primaryRole)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div class="my-1 border-t border-line"></div>
            <a href="#/profile" data-action="close-user-menu" role="menuitem" class="flex min-h-11 items-center gap-2.5 rounded-sm px-3 py-2 text-xs text-ink transition hover:bg-canvas hover:text-primary-dark">
              ${icon('users', 16, 'text-primary')}
              <span>โปรไฟล์ของฉัน</span>
            </a>
            <div class="my-1 border-t border-line"></div>
            <form method="POST" action="${esc(window.serviceHubUrls?.logout || '/logout')}" class="m-0">
              <input type="hidden" name="_token" value="${esc(document.querySelector('meta[name="csrf-token"]')?.content)}">
              <button type="submit" role="menuitem" class="flex w-full min-h-11 items-center gap-2.5 rounded-sm px-3 py-2 text-left text-xs text-[#991B1B] transition hover:bg-[#FDF3F2]">
                ${icon('logout', 16, 'text-[#B91C1C]')}
                <span>ออกจากระบบ</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  `;
}

export function renderShell(content, currentModule = null, crumbs = [], dashboard = false) {
  document.documentElement.classList.toggle('sidebar-collapsed', desktopCollapsed);
  queueMicrotask(syncMobileNavigation);
  return `
    ${sidebar(currentModule, dashboard)}
    <div class="app-shell min-h-screen w-full max-w-full min-w-0 lg:pl-[296px]">
      ${topbar(crumbs)}
      <main id="main-content" role="main" tabindex="-1" class="app-content mx-auto w-full min-w-0 max-w-[1510px] px-3.5 pb-16 pt-5 sm:px-7 sm:pt-7 lg:px-9">
        ${content}
      </main>
      <footer class="app-footer border-t border-line bg-white px-4 py-4 text-xs text-muted sm:px-7 lg:px-9"><div class="mx-auto flex max-w-[1510px] flex-wrap items-center justify-between gap-x-6 gap-y-1"><span>ระบบฐานข้อมูลงานบริการ สำนักสาธารณสุขและสิ่งแวดล้อม เทศบาลนครนนทบุรี</span><span>© 2569 เทศบาลนครนนทบุรี</span></div></footer>
      <div id="shell-live-status" role="status" aria-live="polite" class="sr-only"></div>
    </div>
  `;
}

// Keep navigation nodes alive while pages render loading and completed states.
export function mountShell(container, content, currentModule = null, crumbs = [], dashboard = false) {
  const navigationKey = JSON.stringify([currentModule, dashboard, window.serviceHubUser?.roles, window.serviceHubUser?.permissions]);
  const headerKey = JSON.stringify([crumbs, window.serviceHubUser]);
  const existingSidebar = container.querySelector('#sidebar');
  const existingMain = container.querySelector('#main-content');
  if (!existingSidebar || !existingMain || !container.querySelector('.app-shell')) {
    container.innerHTML = renderShell(content, currentModule, crumbs, dashboard);
  } else {
    if (container.dataset.navigationKey !== navigationKey || container.dataset.headerKey !== headerKey) {
      const template = document.createElement('template');
      template.innerHTML = renderShell('', currentModule, crumbs, dashboard);
      if (container.dataset.navigationKey !== navigationKey) {
        reconcileNavigation(existingSidebar, template.content.querySelector('#sidebar'), true);
      }
      if (container.dataset.headerKey !== headerKey) {
        container.querySelector('.app-header').replaceWith(template.content.querySelector('.app-header'));
      }
    }
    existingMain.innerHTML = content;
  }
  container.dataset.navigationKey = navigationKey;
  container.dataset.headerKey = headerKey;
  syncMobileNavigation();
}

function reconcileNavigation(current, next, sidebarRoot = false) {
  if (current.isEqualNode(next)) return;
  if (current.nodeType !== 1) {
    if (current.nodeValue !== next.nodeValue) current.nodeValue = next.nodeValue;
    return;
  }
  // Visibility and motion classes on the sidebar are controlled by syncMobileNavigation.
  const transient = name => sidebarRoot && ['class', 'aria-hidden', 'inert'].includes(name);
  for (const attribute of [...current.attributes]) {
    if (!transient(attribute.name) && !next.hasAttribute(attribute.name)) current.removeAttribute(attribute.name);
  }
  for (const attribute of next.attributes) {
    if (!transient(attribute.name) && current.getAttribute(attribute.name) !== attribute.value) current.setAttribute(attribute.name, attribute.value);
  }
  const currentChildren = [...current.childNodes];
  const nextChildren = [...next.childNodes];
  for (let index = 0; index < Math.max(currentChildren.length, nextChildren.length); index++) {
    const child = currentChildren[index], replacement = nextChildren[index];
    if (!replacement) child.remove();
    else if (!child) current.append(replacement.cloneNode(true));
    else if (child.nodeType !== replacement.nodeType || child.nodeName !== replacement.nodeName) child.replaceWith(replacement.cloneNode(true));
    else reconcileNavigation(child, replacement);
  }
}

export function initShell() {
  if (shellInitialized) return;
  shellInitialized = true;
  window.addEventListener('resize', syncMobileNavigation);
  document.addEventListener('keydown', navigationKeydown);
  document.addEventListener('mouseover', showNavTooltip);
  document.addEventListener('focusin', event => {
    showNavTooltip(event);
    if (userMenuOpen && !event.target.closest('#user-menu-container')) closeUserMenu();
  });
  document.addEventListener('mouseout', hideNavTooltip);
  document.addEventListener('focusout', hideNavTooltip);
  document.addEventListener('click', event => {
    if (mobileOpen && event.target.closest('#sidebar a[href]')) toggleMobileMenu(false);
    const trigger = event.target.closest('[data-action]');
    const action = trigger?.dataset.action;
    if (action === 'toggle-desktop-sidebar') { hideNavTooltip(); toggleDesktopSidebar(); }
    if (action === 'expand-sidebar-group') { hideNavTooltip(); openSidebarGroup(trigger.dataset.group); }
    if (action === 'toggle-sidebar-group' || action === 'toggle-sidebar-subgroup') {
      toggleSidebarGroup(trigger.dataset.group);
      const expanded = expandedSidebarGroups.has(trigger.dataset.group);
      trigger.setAttribute('aria-expanded', String(expanded));
      trigger.setAttribute('aria-label', `${expanded ? 'ปิด' : 'เปิด'}เมนูย่อย`);
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      if (panel) panel.hidden = !expanded;
      trigger.querySelector('svg:last-child')?.classList.toggle('rotate-180', expanded);
    }
  });
}

function sidebarRail(currentModule, dashboard) {
  const entries = [{label:'แดชบอร์ดฝ่ายบริการ', icon:'grid', href:'#/dashboard', active:dashboard}];
  for (const item of sidebarItems) {
    if (item.type === 'group' ? !item.children.some(child => can(`${child.module}.view`)) : !can(`${item.module}.view`)) continue;
    entries.push({label:item.label, icon:item.icon, group:item.type === 'group' ? item.id : item.children?.some(child => can(`${child.module}.view`)) ? item.module : null, href:item.module ? moduleHref(item.module) : null, active:currentModule === item.module || item.children?.some(child => child.module === currentModule || child.children?.some(nested => nested.module === currentModule))});
  }
  if (!can('road-washings.view') && can('cleaning-zones.view')) entries.push({label:'เขตรักษาความสะอาด',icon:'road',href:ZONE_HREF,active:currentModule==='cleaning-zones'});
  if (!can('drain-cleanings.view') && can('drain-work-types.view')) entries.push({label:'ประเภทงานลอกท่อ',icon:'droplet',href:'#/drain-work-types',active:currentModule==='drain-work-types'});
  if (!can('waste-collections.view') && can('waste-types.view')) entries.push({label:'ประเภทขยะมูลฝอย',icon:'recycle',href:WASTE_TYPE_HREF,active:currentModule==='waste-types'});
  entries.push({label:'รายงาน',icon:'chart',href:'#/reports',active:currentModule==='reports'});
  if (can('audit-logs.view')) entries.push({label:'ประวัติการแก้ไข',icon:'info',href:'#/audit-logs',active:currentModule==='audit-logs'});
  if (canManageUsers()) entries.push({label:'จัดการผู้ใช้งาน',icon:'users',href:'#/users',active:currentModule==='users'});
  entries.push({label:'โปรไฟล์ของฉัน',icon:'users',href:'#/profile',active:currentModule==='profile'});
  return `<nav class="sidebar-rail" aria-label="เมนูแบบย่อ">${entries.map(entry => {
    const attrs = `data-nav-label="${esc(entry.label)}" aria-label="${esc(entry.label)}" class="rail-item ${entry.active ? 'nav-active' : ''}"`;
    return entry.group ? `<button type="button" data-action="expand-sidebar-group" data-group="${entry.group}" ${attrs}>${icon(entry.icon,20)}</button>` : `<a href="${entry.href}" ${attrs} ${entry.active ? 'aria-current="page"' : ''}>${icon(entry.icon,20)}</a>`;
  }).join('')}</nav>`;
}

function hideNavTooltip() {
  document.getElementById('nav-tooltip')?.remove();
  document.querySelectorAll('[aria-describedby="nav-tooltip"]').forEach(element => element.removeAttribute('aria-describedby'));
}
function showNavTooltip(event) {
  const target = event.target.closest?.('[data-nav-label]');
  if (!target || window.innerWidth < 1024 || !desktopCollapsed) return;
  hideNavTooltip();
  const tooltip = document.createElement('div');
  tooltip.id = 'nav-tooltip';
  tooltip.role = 'tooltip';
  tooltip.textContent = target.dataset.navLabel;
  tooltip.className = 'nav-tooltip';
  const rect = target.getBoundingClientRect();
  tooltip.style.top = `${Math.min(window.innerHeight - 80, Math.max(8,rect.top))}px`;
  target.setAttribute('aria-describedby', 'nav-tooltip');
  document.body.append(tooltip);
}

function navigationKeydown(event) {
  if (event.key === 'Escape') {
    hideNavTooltip();
    if (userMenuOpen) { closeUserMenu(); document.getElementById('user-menu-button')?.focus(); }
    toggleMobileMenu(false);
  }
  const menu = document.getElementById('user-menu-dropdown');
  if (userMenuOpen && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
    const items = [...menu.querySelectorAll('[role="menuitem"]')];
    const current = items.indexOf(document.activeElement);
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? items.length-1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    event.preventDefault(); items[index]?.focus();
  }
  if (event.key === 'Tab' && mobileOpen && window.innerWidth < 1024) {
    const items = [...document.querySelectorAll('#sidebar a[href], #sidebar button')].filter(element => !element.closest('[hidden],.sidebar-rail'));
    if (event.shiftKey && document.activeElement === items[0]) {event.preventDefault();items.at(-1)?.focus();}
    else if (!event.shiftKey && document.activeElement === items.at(-1)) {event.preventDefault();items[0]?.focus();}
  }
}
