/**
 * src/utils/pondColors.js
 * Water colour of a fermentation pit, graded by days fermented:
 * light green on day 0 → yellow-green → orange → brown by day 28,
 * and dark brown once the 28 days are complete. Shared by the 3D scene and the 2D map.
 */
export const FERMENT_DAYS = 28;

// [progress 0..1, colour]
const STOPS = [
  [0, '#A8E0B8'],
  [0.35, '#B9CF5A'],
  [0.7, '#D99A3A'],
  [1, '#9C5A1E'],
];
export const READY_COLOR = '#5A3A1A';
export const EMPTY_COLOR = '#E4E7E2';

const toRgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const toHex = rgb => `#${rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

/** Days already fermented in the current cycle (0 on the first day). */
export function daysFermented(pond, fermentDays = FERMENT_DAYS) {
  if (!pond || pond.status === 'empty') return 0;
  if (pond.status === 'ready') return fermentDays;
  return Math.min(fermentDays, Math.max(0, fermentDays - Number(pond.days_left ?? fermentDays)));
}

/** Hex colour of a fermenting pit at a given progress (0 = just filled, 1 = day 28). */
export function fermentColor(progress) {
  const t = Math.min(1, Math.max(0, progress));
  for (let i = 1; i < STOPS.length; i++) {
    const [t1, c1] = STOPS[i];
    const [t0, c0] = STOPS[i - 1];
    if (t <= t1) {
      const k = (t - t0) / (t1 - t0);
      const a = toRgb(c0);
      const b = toRgb(c1);
      return toHex(a.map((v, j) => v + (b[j] - v) * k));
    }
  }
  return STOPS[STOPS.length - 1][1];
}

/** Water colour for a pit, or null for an empty pit (no water drawn). */
export function pondWaterColor(pond, fermentDays = FERMENT_DAYS) {
  if (!pond || pond.status === 'empty') return null;
  if (pond.status === 'ready') return READY_COLOR;
  return fermentColor(daysFermented(pond, fermentDays) / fermentDays);
}

const luminance = hex => {
  const [r, g, b] = toRgb(hex).map(v => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** White or black text, whichever reads better on the water colour (WCAG contrast; >= 4.5:1 on every day of the scale). */
export function textOn(hex) {
  return contrast(hex, '#FFFFFF') >= contrast(hex, '#000000') ? '#FFFFFF' : '#000000';
}

/** Running day count of a finished pit ("วันที่ 63 เกินกำหนด 35 วัน"); empty when the server sent none. */
/**
 * Days fermented so far: 0 on the day of the fill, 18 on the 19th day of the cycle, and on
 * past 28 until the sludge is released. Null for an empty pit.
 */
export function daysElapsed(pond, fermentDays = FERMENT_DAYS) {
  if (!pond || pond.status === 'empty') return null;
  if (pond.cycle_day) return Math.max(0, Number(pond.cycle_day) - 1);
  return pond.status === 'ready' ? fermentDays : daysFermented(pond, fermentDays);
}

export const overdueText = pond => pond?.status === 'ready' && pond.cycle_day
  ? `หมักแล้ว ${daysElapsed(pond)} วัน${pond.days_overdue ? ` เกินกำหนด ${pond.days_overdue} วัน` : ''}`
  : '';

/** Second line of a pit's 3D plate: days fermented so far (fermenting or finished), or ว่าง. */
export const plateLine = pond => (pond.status === 'empty' || !pond.status ? 'ว่าง' : `${daysElapsed(pond)} วัน`);

/** CSS gradient of the fermenting scale, for the legend. */
export const FERMENT_GRADIENT = `linear-gradient(90deg, ${STOPS.map(([t, c]) => `${c} ${Math.round(t * 100)}%`).join(', ')})`;
