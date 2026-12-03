/**
 * src/components/pond3d/pits.js
 * The 31 reinforced-concrete fermentation pits and everything that serves them:
 *
 * - each pit: a footing step, four board-formed walls with bevelled edges, a precast
 *   coping, a floor slab, stained inside faces with a tide mark, and the liquid at a
 *   height that follows the recorded volume, coloured by days fermented (legend colours);
 * - inlet: a branch off the main header, a riser with a red-handwheel gate valve at
 *   catwalk height, and a gooseneck over the coping that discharges into the pit;
 * - release: a gate valve low on the outer wall that drains into the pit's sand drying bed;
 * - an inspection catwalk (bar grating, ochre handrails, stair) along each row's corridor side;
 * - the main inlet header on concrete saddles with steel straps, and the sand beds with
 *   kerbs and underdrain stubs into the trench drain.
 *
 * Repeated parts are InstancedMesh (one draw call per part type for all 31 pits);
 * one-off parts are baked into merged meshes by the kit.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { pondWaterColor } from '../../utils/pondColors.js';
import { Y0, PIT, WALL, INNER, COPING, RIM_Y, FLOOR_Y, DECK_Y, PITCH, HEADER, BED, DRAIN, corridorSide, liquidLevel } from './layout.js';

const WHITE = new THREE.Color(1, 1, 1);
const WET = new THREE.Color(0.5, 0.38, 0.26);
const DRY = new THREE.Color(0.9, 0.84, 0.76);
const HOVER_TINT = new THREE.Color(1.14, 1.12, 1.04);
const SELECTED_TINT = new THREE.Color(1.16, 1.07, 0.84);

/** A rounded-rectangle frame (flat, in the XZ plane) for the hover and selection outlines. */
function frameGeometry(outer, inner, radius) {
  const rect = (size, r) => {
    const h = size / 2;
    const shape = new THREE.Shape();
    shape.moveTo(-h + r, -h);
    shape.lineTo(h - r, -h); shape.quadraticCurveTo(h, -h, h, -h + r);
    shape.lineTo(h, h - r); shape.quadraticCurveTo(h, h, h - r, h);
    shape.lineTo(-h + r, h); shape.quadraticCurveTo(-h, h, -h, h - r);
    shape.lineTo(-h, -h + r); shape.quadraticCurveTo(-h, -h, -h + r, -h);
    return shape;
  };
  const shape = rect(outer, radius);
  shape.holes.push(rect(inner, Math.max(0.01, radius - (outer - inner) / 2)));
  const geometry = new THREE.ShapeGeometry(shape, 6);
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export function buildPits(kit, ponds, positions) {
  const { mats, track, instanced, place, bake, rod, flatten } = kit;
  const pits = ponds.filter(pond => positions.has(pond.id)).map(pond => {
    const { x, z, row } = positions.get(pond.id);
    return { pond, x, z, row, side: corridorSide(z) };
  });
  const turn = ({ x, z, side }) => place(x, 0, z, { ry: side > 0 ? 0 : Math.PI });

  // ----- Concrete shell -------------------------------------------------------------
  const wallHeight = RIM_Y - COPING - Y0;
  const half = PIT / 2 - WALL / 2;
  const sideWall = track(new RoundedBoxGeometry(WALL, wallHeight, PIT, 2, 0.035));
  const endWall = track(new RoundedBoxGeometry(INNER + 0.02, wallHeight, WALL, 2, 0.035));
  const copingSide = track(new RoundedBoxGeometry(WALL + 0.08, COPING, PIT + 0.08, 2, 0.025));
  const copingEnd = track(new RoundedBoxGeometry(INNER - 0.004, COPING, WALL + 0.08, 2, 0.025));
  const footing = track(new RoundedBoxGeometry(PIT + 0.3, 0.14, PIT + 0.3, 2, 0.04));
  const floor = track(new THREE.BoxGeometry(INNER, 0.05, INNER));
  const wallY = Y0 + wallHeight / 2;
  const copingY = RIM_Y - COPING / 2;
  const sides = [];
  const ends = [];
  const copingSides = [];
  const copingEnds = [];
  for (const { x, z } of pits) {
    sides.push(place(x - half, wallY, z), place(x + half, wallY, z));
    ends.push(place(x, wallY, z - half), place(x, wallY, z + half));
    copingSides.push(place(x - half, copingY, z), place(x + half, copingY, z));
    copingEnds.push(place(x, copingY, z - half), place(x, copingY, z + half));
  }
  const tinted = [
    instanced(sideWall, mats.pitWall, sides, { tint: true }),
    instanced(endWall, mats.pitWall, ends, { tint: true }),
    instanced(copingSide, mats.coping, copingSides, { tint: true }),
    instanced(copingEnd, mats.coping, copingEnds, { tint: true }),
  ];
  instanced(footing, mats.concreteDark, pits.map(({ x, z }) => place(x, Y0 + 0.07, z)));
  instanced(floor, mats.pitFloor, pits.map(({ x, z }) => place(x, FLOOR_Y - 0.025, z)), { cast: false });

  // Inside faces: stained below the tide mark (texture top = top of the wall).
  const skinHeight = RIM_Y - COPING - FLOOR_Y;
  const inset = INNER / 2 - 0.004;
  const skinParts = [[0, 0, -inset], [Math.PI, 0, inset], [Math.PI / 2, -inset, 0], [-Math.PI / 2, inset, 0]].map(([ry, x, z]) => {
    const plane = new THREE.PlaneGeometry(INNER, skinHeight);
    plane.rotateY(ry);
    plane.translate(x, FLOOR_Y + skinHeight / 2, z);
    return plane;
  });
  const skin = track(mergeGeometries(skinParts));
  skinParts.forEach(part => part.dispose());
  instanced(skin, mats.stain, pits.map(({ x, z }) => place(x, 0, z)), { cast: false });

  // Liquid: one surface per pit at its level, tinted by the legend colour.
  const liquid = track(new THREE.PlaneGeometry(INNER - 0.006, INNER - 0.006));
  liquid.rotateX(-Math.PI / 2);
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0);
  instanced(liquid, mats.liquid, pits.map(({ pond, x, z }) => {
    const level = liquidLevel(pond);
    return level === null ? hidden : place(x, level, z);
  }), { colors: pits.map(({ pond }) => new THREE.Color(pondWaterColor(pond) || '#ffffff')), cast: false });

  // ----- Inlet and release pipework (built once in pit-local space, then instanced) ----
  const parts = { pipe: [], valve: [], wheel: [] };
  const add = (list, geometry, x, y, z, rotation = {}) => list.push(geometry.applyMatrix4(place(x, y, z, rotation)));
  const cylinder = (r, length, segments = 14) => new THREE.CylinderGeometry(r, r, length, segments);
  const riserX = 0.95;
  const riserZ = PIT / 2 + 0.16;          // just outside the corridor-side wall
  const tapZ = Math.abs(pits[0]?.z ?? 5.6) - HEADER.r + 0.02; // where the branch meets the header
  const topY = RIM_Y + 0.22;
  const spoutZ = INNER / 2 - 0.5;
  // Branch from the header, elbow, riser, gooseneck over the coping, downturn into the pit.
  add(parts.pipe, cylinder(0.085, tapZ - riserZ), riserX, HEADER.y, (tapZ + riserZ) / 2, { rx: Math.PI / 2 });
  add(parts.pipe, new THREE.SphereGeometry(0.11, 14, 10), riserX, HEADER.y, riserZ);
  add(parts.pipe, cylinder(0.085, topY - HEADER.y), riserX, (topY + HEADER.y) / 2, riserZ);
  add(parts.pipe, new THREE.SphereGeometry(0.11, 14, 10), riserX, topY, riserZ);
  add(parts.pipe, cylinder(0.085, riserZ - spoutZ), riserX, topY, (riserZ + spoutZ) / 2, { rx: Math.PI / 2 });
  add(parts.pipe, new THREE.SphereGeometry(0.11, 14, 10), riserX, topY, spoutZ);
  add(parts.pipe, cylinder(0.085, 0.34), riserX, topY - 0.17, spoutZ);
  add(parts.pipe, cylinder(0.12, 0.05, 16), riserX, topY - 0.34, spoutZ);
  add(parts.pipe, cylinder(0.14, 0.06, 18), riserX, HEADER.y, tapZ - 0.03, { rx: Math.PI / 2 });
  // Gate valve on the riser, worked from the catwalk: flanges, body, stem, red handwheel.
  const valveY = DECK_Y + 0.42;
  add(parts.pipe, cylinder(0.16, 0.045, 18), riserX, valveY + 0.19, riserZ);
  add(parts.pipe, cylinder(0.16, 0.045, 18), riserX, valveY - 0.19, riserZ);
  add(parts.valve, cylinder(0.14, 0.34, 16), riserX, valveY, riserZ);
  add(parts.valve, cylinder(0.065, 0.22, 10), riserX, valveY, riserZ + 0.2, { rx: Math.PI / 2 });
  add(parts.valve, cylinder(0.026, 0.2, 8), riserX, valveY, riserZ + 0.38, { rx: Math.PI / 2 });
  add(parts.wheel, new THREE.TorusGeometry(0.16, 0.026, 8, 24), riserX, valveY, riserZ + 0.46);
  add(parts.wheel, new THREE.BoxGeometry(0.3, 0.025, 0.02), riserX, valveY, riserZ + 0.46);
  add(parts.wheel, new THREE.BoxGeometry(0.025, 0.3, 0.02), riserX, valveY, riserZ + 0.46);
  // Wall brackets holding the riser.
  for (const y of [Y0 + 0.75, RIM_Y - 0.15]) add(parts.valve, new THREE.BoxGeometry(0.12, 0.07, 0.18), riserX, y, PIT / 2 + 0.08);
  // Release: low on the outer wall, a gate valve and a spout over the bed kerb.
  const outY = Y0 + 0.52;
  const outEnd = -(PIT / 2 + BED.gap + BED.kerb + 0.15);
  add(parts.pipe, cylinder(0.1, -outEnd - PIT / 2), -0.6, outY, (outEnd - PIT / 2) / 2, { rx: Math.PI / 2 });
  add(parts.pipe, new THREE.SphereGeometry(0.12, 12, 8), -0.6, outY, outEnd);
  add(parts.pipe, cylinder(0.1, 0.22), -0.6, outY - 0.11, outEnd);
  add(parts.valve, cylinder(0.15, 0.28, 16), -0.6, outY, -(PIT / 2 + 0.26), { rx: Math.PI / 2 });
  add(parts.valve, cylinder(0.07, 0.2, 10), -0.6, outY + 0.18, -(PIT / 2 + 0.26));
  add(parts.valve, cylinder(0.024, 0.18, 8), -0.6, outY + 0.34, -(PIT / 2 + 0.26));
  add(parts.wheel, new THREE.TorusGeometry(0.14, 0.024, 8, 22), -0.6, outY + 0.42, -(PIT / 2 + 0.26), { rx: Math.PI / 2 });
  for (const [list, material] of [[parts.pipe, mats.steel], [parts.valve, mats.graphite], [parts.wheel, mats.red]]) {
    const geometry = track(mergeGeometries(list.map(flatten)));
    list.forEach(part => part.dispose());
    instanced(geometry, material, pits.map(turn));
  }

  // ----- Main inlet header on concrete saddles -----------------------------------------
  const header = new THREE.CylinderGeometry(HEADER.r, HEADER.r, HEADER.to - HEADER.from, 24);
  header.rotateZ(Math.PI / 2);
  header.translate((HEADER.from + HEADER.to) / 2, HEADER.y, HEADER.z);
  bake(header, mats.steel);
  for (const end of [HEADER.from, HEADER.to]) {
    const cap = new THREE.CylinderGeometry(HEADER.r + 0.05, HEADER.r + 0.05, 0.1, 24);
    cap.rotateZ(Math.PI / 2);
    cap.translate(end, HEADER.y, HEADER.z);
    bake(cap, mats.graphite);
  }
  const tee = track(new THREE.SphereGeometry(HEADER.r + 0.06, 16, 12));
  instanced(tee, mats.steel, pits.map(({ x, side }) => place(x + side * riserX, HEADER.y, HEADER.z)));
  const row1 = pits.filter(pit => pit.row === 1).map(pit => pit.x);
  const saddleXs = row1.slice(0, -1).map(x => x + PITCH / 2);
  const saddleHeight = HEADER.y - HEADER.r - Y0 + 0.04;
  const saddle = track(new RoundedBoxGeometry(0.5, saddleHeight, 0.8, 2, 0.04));
  instanced(saddle, mats.concrete, saddleXs.map(x => place(x, Y0 + saddleHeight / 2, HEADER.z)));
  const strap = track(new THREE.TorusGeometry(HEADER.r + 0.02, 0.022, 6, 18, Math.PI));
  strap.rotateY(Math.PI / 2);
  instanced(strap, mats.graphite, saddleXs.map(x => place(x, HEADER.y, HEADER.z)));
  const collar = track(new THREE.CylinderGeometry(HEADER.r + 0.06, HEADER.r + 0.06, 0.06, 24));
  collar.rotateZ(Math.PI / 2);
  instanced(collar, mats.steel, saddleXs.flatMap(x => [place(x - 0.5, HEADER.y, HEADER.z), place(x + 0.5, HEADER.y, HEADER.z)]));

  // ----- Inspection catwalks -----------------------------------------------------------
  const postMatrices = [];
  const legMatrices = [];
  const beamMatrices = [];
  for (const row of [1, 2]) {
    const rowPits = pits.filter(pit => pit.row === row);
    if (!rowPits.length) continue;
    const side = rowPits[0].side;
    const face = rowPits[0].z + side * PIT / 2;
    const deckZ = face + side * 0.48;
    const outerZ = face + side * 0.94;
    const x0 = rowPits[0].x - PIT / 2;
    const x1 = rowPits[rowPits.length - 1].x + PIT / 2;
    const length = x1 - x0;
    bake(new THREE.BoxGeometry(length, 0.05, 0.9), mats.grating, place((x0 + x1) / 2, DECK_Y - 0.025, deckZ), { uv: 0.7 });
    for (const z of [face + side * 0.05, outerZ]) bake(new THREE.BoxGeometry(length, 0.12, 0.035), mats.steel, place((x0 + x1) / 2, DECK_Y + 0.04, z));
    for (const y of [DECK_Y + 1.0, DECK_Y + 0.52]) bake(rod(new THREE.Vector3(x0, y, outerZ), new THREE.Vector3(x1, y, outerZ), 0.03), mats.rail);
    for (let x = x0; x <= x1 + 0.01; x += PITCH / 4) postMatrices.push(place(x, DECK_Y + 0.5, outerZ));
    for (let x = x0 + 0.2; x <= x1; x += PITCH / 2) {
      for (const z of [face + side * 0.1, outerZ - side * 0.05]) legMatrices.push(place(x, (DECK_Y + Y0) / 2, z));
      beamMatrices.push(place(x, DECK_Y - 0.1, deckZ));
    }
    // Stair down to the yard at the west end.
    const steps = 6;
    const rise = (DECK_Y - Y0) / steps;
    const run = 0.3;
    for (let k = 0; k < steps - 1; k++) {
      bake(new THREE.BoxGeometry(run, 0.04, 0.9), mats.grating, place(x0 - (k + 0.5) * run, DECK_Y - (k + 1) * rise, deckZ), { uv: 0.7 });
    }
    const foot = x0 - (steps - 1) * run - 0.15;
    for (const z of [deckZ - 0.47, deckZ + 0.47]) bake(rod(new THREE.Vector3(x0, DECK_Y - 0.05, z), new THREE.Vector3(foot, Y0, z), 0.04, 6), mats.steel);
    for (const y of [1.0, 0.52]) bake(rod(new THREE.Vector3(x0, DECK_Y + y, outerZ), new THREE.Vector3(foot, Y0 + y, outerZ), 0.03), mats.rail);
    postMatrices.push(place(foot, Y0 + 0.5, outerZ));
  }
  instanced(track(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8)), mats.rail, postMatrices);
  instanced(track(new THREE.BoxGeometry(0.08, DECK_Y - Y0, 0.08)), mats.steel, legMatrices);
  instanced(track(new THREE.BoxGeometry(0.07, 0.12, 0.9)), mats.steel, beamMatrices);

  // ----- Sand drying beds ------------------------------------------------------------
  const bedZ = ({ z, side }) => z - side * (PIT / 2 + BED.gap + BED.depth / 2);
  const sand = track(new THREE.BoxGeometry(BED.width, 0.2, BED.depth));
  instanced(sand, mats.sand, pits.map(pit => place(pit.x, Y0 + 0.08, bedZ(pit))), {
    cast: false,
    colors: pits.map(({ pond }) => (pond.bed?.status === 'drying'
      ? WET.clone().lerp(DRY, Math.min(1, Math.max(0, (pond.bed.drying_days || 0) / 14)))
      : WHITE)),
  });
  const kerbLong = track(new RoundedBoxGeometry(BED.width + BED.kerb * 2, BED.kerbHeight, BED.kerb, 2, 0.03));
  const kerbShort = track(new RoundedBoxGeometry(BED.kerb, BED.kerbHeight, BED.depth, 2, 0.03));
  const kerbY = Y0 + BED.kerbHeight / 2;
  instanced(kerbLong, mats.concrete, pits.flatMap(pit => [-1, 1].map(s => place(pit.x, kerbY, bedZ(pit) + s * (BED.depth / 2 + BED.kerb / 2)))));
  instanced(kerbShort, mats.concrete, pits.flatMap(pit => [-1, 1].map(s => place(pit.x + s * (BED.width / 2 + BED.kerb / 2), kerbY, bedZ(pit)))));
  const stub = track(new THREE.CylinderGeometry(0.07, 0.07, DRAIN.inner - (Math.abs(bedZ(pits[0] || { z: 5.6, side: -1 })) + BED.depth / 2) + 0.05, 10));
  stub.rotateX(Math.PI / 2);
  instanced(stub, mats.pvc, pits.map(pit => {
    const out = -pit.side;
    const start = bedZ(pit) + out * (BED.depth / 2);
    return place(pit.x + 1.2, Y0 + 0.09, (start + out * DRAIN.inner) / 2);
  }));

  // ----- Picking and highlight -------------------------------------------------------
  // Pick boxes are never drawn (kept out of the scene so no pass renders them).
  const pickGeometry = track(new THREE.BoxGeometry(PIT + 0.1, RIM_Y - Y0 + 0.3, PIT + 0.1));
  const pickMesh = new THREE.InstancedMesh(pickGeometry, track(new THREE.MeshBasicMaterial()), pits.length);
  pits.forEach(({ x, z }, index) => pickMesh.setMatrixAt(index, place(x, (RIM_Y + Y0) / 2 + 0.15, z)));
  pickMesh.computeBoundingSphere();
  track(pickMesh);

  const rimFrame = track(frameGeometry(PIT + 0.3, PIT - 0.06, 0.12));
  const groundFrame = track(frameGeometry(PIT + 1.1, PIT + 0.5, 0.35));
  const highlight = color => {
    const material = track(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92, toneMapped: false, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    const group = new THREE.Group();
    const rim = new THREE.Mesh(rimFrame, material);
    rim.position.y = RIM_Y + 0.006;
    const ground = new THREE.Mesh(groundFrame, material);
    ground.position.y = Y0 + 0.012;
    group.add(rim, ground);
    group.visible = false;
    kit.scene.add(group);
    return group;
  };
  const frames = { hover: highlight(0xffffff), selected: highlight(0xd9b45a) };
  const tint = (index, color) => {
    if (index === null || index === undefined) return;
    for (const mesh of tinted) {
      mesh.setColorAt(index * 2, color);
      mesh.setColorAt(index * 2 + 1, color);
      mesh.instanceColor.needsUpdate = true;
    }
  };
  const state = { hover: null, selected: null };
  const paint = () => {
    for (let i = 0; i < pits.length; i++) tint(i, i === state.selected ? SELECTED_TINT : i === state.hover ? HOVER_TINT : WHITE);
    for (const kind of ['hover', 'selected']) {
      const index = state[kind];
      const show = index !== null && !(kind === 'hover' && index === state.selected);
      frames[kind].visible = show;
      if (show) frames[kind].position.set(pits[index].x, 0, pits[index].z);
    }
  };

  return {
    pits,
    pickMesh,
    indexOf: id => pits.findIndex(pit => pit.pond.id === id),
    setHover(index) { state.hover = index; paint(); },
    setSelected(index) { state.selected = index; paint(); },
    /** Where a pit's number plate is pinned: the coping on the corridor side (the sand bed stays clear). */
    plateAnchor: ({ x, z, side }) => new THREE.Vector3(x, RIM_Y, z + side * PIT / 2),
    /** Centre of a pit's sand drying bed, just above the sand. */
    bedAnchor: pit => new THREE.Vector3(pit.x, Y0 + 0.3, bedZ(pit)),
  };
}
