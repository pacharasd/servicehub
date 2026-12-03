/**
 * src/components/pond3d/site.js
 * The yard around the pits: a landscaped base with cut earth sides (architectural-model
 * style), a raised concrete yard with saw-cut bays, asphalt service roads with lane
 * markings and kerbs on all four sides, grated trench drains, a closed chain-link
 * perimeter fence and street lights. Only the pits and what serves them; no buildings.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Y0, DRAIN, CORE, YARD, BASE } from './layout.js';

export function buildSite(kit) {
  const { mats, place, bake, instanced, rod, track } = kit;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const rbox = (w, h, d, r = 0.05) => new RoundedBoxGeometry(w, h, d, 2, r);
  const at = (geometry, x, y, z, rotation) => geometry.applyMatrix4(place(x, y, z, rotation));

  // ----- Base, lawn and yard slab -----------------------------------------------------
  const baseWidth = BASE.right - BASE.left;
  const baseCenter = (BASE.left + BASE.right) / 2;
  bake(at(rbox(baseWidth, BASE.thickness, BASE.half * 2, 0.4), baseCenter, -0.16 - BASE.thickness / 2, 0), mats.soil, null, { cast: false });
  bake(at(rbox(baseWidth + 0.02, 0.24, BASE.half * 2 + 0.02, 0.1), baseCenter, -0.12, 0), mats.grass, null, { cast: false, uv: 7 });
  const drop = new THREE.PlaneGeometry(baseWidth * 1.3, BASE.half * 2 * 1.6);
  drop.rotateX(-Math.PI / 2);
  bake(at(drop, baseCenter + 3, -BASE.thickness - 0.3, 4), mats.dropShadow, null, { cast: false, receive: false });

  const yardWidth = YARD.right - YARD.left;
  bake(at(rbox(yardWidth, Y0, YARD.half * 2, 0.06), (YARD.left + YARD.right) / 2, Y0 / 2, 0), mats.slab, null, { cast: false, uv: 4 });

  // ----- Roads, markings, kerbs, drains ----------------------------------------------
  const road = (x0, x1, z0, z1) => {
    bake(at(new THREE.BoxGeometry(x1 - x0, 0.03, z1 - z0), (x0 + x1) / 2, Y0 + 0.015, (z0 + z1) / 2), mats.asphalt, null, { cast: false, uv: 6 });
  };
  road(YARD.left, YARD.right, -YARD.half, -CORE.half);   // north service road
  road(YARD.left, YARD.right, CORE.half, YARD.half);     // south service road
  road(YARD.left, CORE.left, -CORE.half, CORE.half);     // west loop
  road(CORE.right, YARD.right, -CORE.half, CORE.half);   // east loop

  const dashes = [];
  const roadMid = (YARD.half + CORE.half) / 2;
  for (let x = CORE.left + 1.5; x < CORE.right - 1; x += 3) for (const z of [-roadMid, roadMid]) dashes.push(place(x, Y0 + 0.034, z));
  instanced(track(new THREE.BoxGeometry(1.4, 0.006, 0.12)), mats.paint, dashes, { cast: false });

  for (const s of [-1, 1]) {
    bake(at(rbox(CORE.right - CORE.left, 0.14, 0.18, 0.04), (CORE.left + CORE.right) / 2, Y0 + 0.07, s * (CORE.half - 0.09)), mats.concrete);
    bake(at(rbox(0.18, 0.14, CORE.half * 2, 0.04), s > 0 ? CORE.right + 0.09 : CORE.left - 0.09, Y0 + 0.07, 0), mats.concrete);
    // Trench drain: concrete channel edges and a bar-grating cover.
    const length = CORE.right - CORE.left - 1;
    const mid = s * (DRAIN.inner + DRAIN.outer) / 2;
    bake(at(new THREE.BoxGeometry(length, 0.012, DRAIN.outer - DRAIN.inner), 0, Y0 + 0.006, mid), mats.grating, null, { cast: false, uv: 0.7 });
    for (const edge of [DRAIN.inner - 0.05, DRAIN.outer + 0.05]) bake(at(new THREE.BoxGeometry(length, 0.03, 0.1), 0, Y0 + 0.015, s * edge), mats.concreteDark, null, { cast: false });
  }

  // ----- Perimeter fence ----------------------------------------------------------------
  const fx0 = YARD.left - 0.4;
  const fx1 = YARD.right + 0.4;
  const fz = YARD.half + 0.4;
  const runs = [
    [V(fx0, 0, -fz), V(fx1, 0, -fz)],
    [V(fx1, 0, -fz), V(fx1, 0, fz)],
    [V(fx1, 0, fz), V(fx0, 0, fz)],
    [V(fx0, 0, fz), V(fx0, 0, -fz)],
  ];
  const fenceBottom = 0.12;
  const fenceTop = 2.1;
  const posts = [];
  const mesh = [];
  for (const [a, b] of runs) {
    const length = a.distanceTo(b);
    const dir = b.clone().sub(a).normalize();
    const count = Math.max(1, Math.round(length / 2.5));
    for (let i = 0; i < count; i++) posts.push(place(a.x + dir.x * (length * i) / count, fenceTop / 2, a.z + dir.z * (length * i) / count));
    for (const y of [fenceTop - 0.04, fenceBottom + 0.05]) bake(rod(V(a.x, y, a.z), V(b.x, y, b.z), 0.03, 6), mats.graphite);
    // Chain-link diamonds as thin lines (cheap, and they never darken the ambient-occlusion pass).
    const h = fenceTop - fenceBottom - 0.1;
    const spacing = 0.42;
    const point = (t, y) => [a.x + dir.x * t, fenceBottom + 0.05 + y, a.z + dir.z * t];
    for (let k = -h; k < length; k += spacing) {
      const t0 = Math.max(0, k);
      const t1 = Math.min(length, k + h);
      if (t1 > t0) {
        mesh.push(...point(t0, t0 - k), ...point(t1, t1 - k));
        mesh.push(...point(t0, h - (t0 - k)), ...point(t1, h - (t1 - k)));
      }
    }
  }
  instanced(track(new THREE.CylinderGeometry(0.05, 0.05, fenceTop, 8)), mats.graphite, posts);
  const meshGeometry = track(new THREE.BufferGeometry());
  meshGeometry.setAttribute('position', new THREE.Float32BufferAttribute(mesh, 3));
  kit.scene.add(new THREE.LineSegments(meshGeometry, mats.fenceLine));

  // ----- Street lights along the service roads ------------------------------------------
  const lamps = [];
  for (let x = CORE.left + 2; x < YARD.right - 2; x += 9.5) {
    lamps.push(place(x, 0, -YARD.half + 0.25), place(x, 0, YARD.half - 0.25, { ry: Math.PI }));
  }
  const pole = new THREE.CylinderGeometry(0.06, 0.08, 5.2, 10);
  pole.translate(0, Y0 + 2.6, 0);
  const arm = rod(V(0, Y0 + 5.1, 0), V(0, Y0 + 5.25, 1.1), 0.045, 8);
  const head = new RoundedBoxGeometry(0.32, 0.12, 0.7, 2, 0.04);
  head.translate(0, Y0 + 5.22, 1.3);
  instanced(kit.merge([pole, arm]), mats.graphite, lamps);
  instanced(kit.merge([head]), mats.lamp, lamps);
}
