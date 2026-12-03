/**
 * src/components/pond3d/layout.js
 * Site plan of the fermentation-pit yard, in scene units (roughly metres; schematic,
 * not to scale). Pure data and arithmetic with no three.js, so it can be unit-tested.
 *
 *            north service road ── drain ── sand beds (row 1)
 *   gate ─ apron   ┌ row 1: pits 1–16, inspection catwalk on the corridor side ┐   east road
 *   office         │ corridor: main inlet header on concrete saddles           │
 *   receiving bay  └ row 2: pits 17–31, catwalk on the corridor side          ┘
 *                  south service road ── drain ── sand beds (row 2)
 */
export const Y0 = 0.2;                // top of the concrete yard slab (lawn is y = 0)
export const PIT = 3.6;               // outer footprint of a pit
export const WALL = 0.24;             // wall thickness
export const INNER = PIT - WALL * 2;  // clear inside width
export const COPING = 0.08;           // precast coping on top of the walls
export const RIM_Y = Y0 + 1.5;        // top of the coping
export const FLOOR_Y = Y0 + 0.16;     // top of the pit floor slab
export const DECK_Y = Y0 + 1.0;       // inspection catwalk deck
export const PITCH = 4.4;             // centre-to-centre spacing along a row
export const ROW_Z = { 1: -5.6, 2: 5.6 };
export const HEADER = { y: Y0 + 0.45, z: 0, r: 0.2, from: -37.4, to: 34.6 };
export const BED = { gap: 0.5, depth: 2.8, width: PIT + 0.3, kerb: 0.15, kerbHeight: 0.34 };
export const DRAIN = { inner: 11.0, outer: 11.45 };     // |z| of the trench drains along the roads
export const CORE = { left: -36, right: 36.5, half: 11.7 }; // concrete core inside the service roads
export const YARD = { left: -48, right: 40, half: 15.2 };   // whole paved yard (fence just outside)
export const GATE = { half: 4 };
export const BASE = { left: -60, right: 50, half: 23, thickness: 2.4 }; // landscaped site base
/** Recorded volume (m³) that fills a pit to its working level; the liquid height scales with it. */
export const FULL_VOLUME = 15;

/** Pit centres: each row centred on the yard, in position order. */
export function pitPositions(ponds) {
  const positions = new Map();
  for (const row of [1, 2]) {
    const rowPonds = ponds.filter(pond => pond.row === row).sort((a, b) => a.position - b.position);
    const span = (rowPonds.length - 1) * PITCH;
    rowPonds.forEach((pond, index) => positions.set(pond.id, { x: -span / 2 + index * PITCH, z: ROW_Z[row], row }));
  }
  return positions;
}

/** Direction from a pit toward the central corridor (+1 for row 1 on the north, -1 for row 2). */
export const corridorSide = z => (z < 0 ? 1 : -1);

/**
 * Height of a pit's liquid surface, from its recorded volume (FULL_VOLUME fills it to the
 * working level, a thin layer always shows); null for an empty pit.
 */
export function liquidLevel(pond) {
  if (!pond || pond.status === 'empty') return null;
  const low = FLOOR_Y + 0.14;
  const high = RIM_Y - 0.32;
  const fill = Math.min(1, Math.max(0, Number(pond.volume) || 0) / FULL_VOLUME);
  return low + (high - low) * Math.max(0.2, fill);
}
