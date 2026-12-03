/**
 * src/components/pond3d/site.js
 * The site around the pits, laid out as a working facility:
 * a landscaped base with cut earth sides (architectural-model style), a raised concrete
 * yard with saw-cut bays, asphalt service roads with lane markings and kerbs, grated
 * trench drains, a chain-link perimeter fence with a sliding entrance gate and guard
 * booth, the control building, the receiving bay (canopy, screen chamber, a septic truck
 * discharging into the header), street lights and the project sign at the gate.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Y0, HEADER, DRAIN, CORE, YARD, GATE, BASE } from './layout.js';
import { signCanvas } from './textures.js';

export function buildSite(kit) {
  const { mats, place, bake, instanced, rod, track, texture } = kit;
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
  const road = (x0, x1, z0, z1, top = Y0 + 0.03, bottom = Y0) => {
    bake(at(new THREE.BoxGeometry(x1 - x0, top - bottom, z1 - z0), (x0 + x1) / 2, (top + bottom) / 2, (z0 + z1) / 2), mats.asphalt, null, { cast: false, uv: 6 });
  };
  road(CORE.left, YARD.right, -YARD.half, -CORE.half);           // north service road
  road(CORE.left, YARD.right, CORE.half, YARD.half);             // south service road
  road(YARD.left, CORE.left, -YARD.half, YARD.half);             // west apron
  road(CORE.right, YARD.right, -CORE.half, CORE.half);           // east loop
  road(BASE.left, YARD.left, -GATE.half + 0.4, GATE.half - 0.4, Y0 + 0.03, -0.02); // access road through the gate

  const dashes = [];
  const roadMid = (YARD.half + CORE.half) / 2;
  for (let x = CORE.left + 1.5; x < CORE.right - 1; x += 3) for (const z of [-roadMid, roadMid]) dashes.push(place(x, Y0 + 0.034, z));
  for (let x = BASE.left + 1.5; x < YARD.left - 0.5; x += 3) dashes.push(place(x, Y0 + 0.034, 0));
  instanced(track(new THREE.BoxGeometry(1.4, 0.006, 0.12)), mats.paint, dashes, { cast: false });
  bake(at(new THREE.BoxGeometry(0.3, 0.006, GATE.half * 2 - 1), YARD.left + 1.2, Y0 + 0.034, 0), mats.paint, null, { cast: false });

  for (const s of [-1, 1]) {
    bake(at(rbox(CORE.right - CORE.left, 0.14, 0.18, 0.04), (CORE.left + CORE.right) / 2, Y0 + 0.07, s * (CORE.half - 0.09)), mats.concrete);
    // Trench drain: concrete channel edges and a bar-grating cover.
    const length = CORE.right - CORE.left - 1;
    const cx = (CORE.left + CORE.right) / 2;
    const mid = s * (DRAIN.inner + DRAIN.outer) / 2;
    bake(at(new THREE.BoxGeometry(length, 0.012, DRAIN.outer - DRAIN.inner), cx, Y0 + 0.006, mid), mats.grating, null, { cast: false, uv: 0.7 });
    for (const edge of [DRAIN.inner - 0.05, DRAIN.outer + 0.05]) bake(at(new THREE.BoxGeometry(length, 0.03, 0.1), cx, Y0 + 0.015, s * edge), mats.concreteDark, null, { cast: false });
  }
  bake(at(rbox(0.18, 0.14, CORE.half * 2, 0.04), CORE.right + 0.09, Y0 + 0.07, 0), mats.concrete);

  // ----- Perimeter fence and entrance gate ---------------------------------------------
  const fx0 = YARD.left - 0.4;
  const fx1 = YARD.right + 0.4;
  const fz = YARD.half + 0.4;
  const runs = [
    [V(fx0, 0, -fz), V(fx1, 0, -fz)],
    [V(fx1, 0, -fz), V(fx1, 0, fz)],
    [V(fx1, 0, fz), V(fx0, 0, fz)],
    [V(fx0, 0, fz), V(fx0, 0, GATE.half + 0.4)],
    [V(fx0, 0, -GATE.half - 0.4), V(fx0, 0, -fz)],
  ];
  const fenceBottom = 0.12;
  const fenceTop = 2.1;
  const posts = [];
  const mesh = [];
  for (const [a, b] of runs) {
    const length = a.distanceTo(b);
    const dir = b.clone().sub(a).normalize();
    const count = Math.max(1, Math.round(length / 2.5));
    for (let i = 0; i <= count; i++) posts.push(place(a.x + dir.x * (length * i) / count, fenceTop / 2, a.z + dir.z * (length * i) / count));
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

  for (const s of [-1, 1]) {
    bake(at(rbox(0.75, 2.5, 0.75, 0.06), fx0, 1.25, s * (GATE.half + 0.4)), mats.render);
    bake(at(rbox(0.9, 0.14, 0.9, 0.04), fx0, 2.57, s * (GATE.half + 0.4)), mats.concreteDark);
  }
  // Sliding gate, rolled open along the fence line north of the opening.
  const leaf0 = -GATE.half - 0.9;
  const leaf1 = leaf0 - GATE.half * 2;
  const gateX = fx0 - 0.25;
  for (const y of [0.25, 1.95]) bake(at(new THREE.BoxGeometry(0.08, 0.1, GATE.half * 2), gateX, y, (leaf0 + leaf1) / 2), mats.graphite);
  const bars = [];
  for (let z = leaf1; z <= leaf0 + 0.01; z += 0.16) bars.push(place(gateX, 1.1, z));
  instanced(track(new THREE.BoxGeometry(0.04, 1.7, 0.04)), mats.graphite, bars);
  bake(at(new THREE.BoxGeometry(0.1, 0.04, GATE.half * 4.4), gateX, 0.02, leaf0 - GATE.half * 1.2), mats.steel, null, { cast: false });
  // Guard booth inside the gate.
  bake(at(rbox(1.9, 2.4, 1.9, 0.06), YARD.left + 1.6, Y0 + 1.2, GATE.half + 2.2), mats.render);
  bake(at(rbox(2.4, 0.16, 2.4, 0.05), YARD.left + 1.6, Y0 + 2.48, GATE.half + 2.2), mats.roof);
  bake(at(new THREE.BoxGeometry(1.92, 0.7, 1.4), YARD.left + 1.6, Y0 + 1.55, GATE.half + 2.2), mats.glass);

  // ----- Control building (office, lab and records) --------------------------------------
  const ox = -42.2;
  const oz = -8.2;
  bake(at(rbox(7.4, 0.3, 5.4, 0.06), ox, Y0 + 0.15, oz), mats.concreteDark);
  bake(at(rbox(7, 3.2, 5, 0.08), ox, Y0 + 0.3 + 1.6, oz), mats.render);
  bake(at(rbox(7.8, 0.28, 5.8, 0.06), ox, Y0 + 3.64, oz), mats.roof);
  bake(at(rbox(7.8, 0.35, 0.16, 0.04), ox, Y0 + 3.92, oz + 2.82), mats.render);
  for (const wx of [-2.4, -0.6, 2.4]) bake(at(new THREE.BoxGeometry(1.3, 1.25, 0.08), ox + wx, Y0 + 2.0, oz + 2.51), mats.glass);
  for (const wz of [-1.2, 1.0]) bake(at(new THREE.BoxGeometry(0.08, 1.25, 1.4), ox + 3.51, Y0 + 2.0, oz + wz), mats.glass);
  bake(at(new THREE.BoxGeometry(1.1, 2.1, 0.08), ox + 1.0, Y0 + 1.35, oz + 2.51), mats.graphite);
  bake(at(rbox(2.2, 0.12, 1.3, 0.04), ox + 1.0, Y0 + 2.7, oz + 3.1), mats.roof);
  for (const [dx, dz] of [[-1.8, -0.8], [0.2, -1.2]]) bake(at(rbox(1.1, 0.6, 0.8, 0.05), ox + dx, Y0 + 4.08, oz + dz), mats.steel);

  // ----- Receiving bay: screen chamber under a canopy, feeding the header ----------------
  const rx = -38.6;
  bake(at(rbox(5.2, 0.12, 5.4, 0.04), rx - 0.6, Y0 + 0.06, 0), mats.concrete, null, { cast: false });
  bake(at(rbox(2.0, 1.0, 2.2, 0.06), rx + 0.4, Y0 + 0.5, 0), mats.concrete);
  bake(at(new THREE.BoxGeometry(1.7, 0.03, 1.9), rx + 0.4, Y0 + 1.01, 0), mats.grating, null, { uv: 0.7 });
  bake(rod(V(rx + 1.4, HEADER.y, 0), V(HEADER.from, HEADER.y, 0), HEADER.r, 20), mats.steel);
  bake(rod(V(rx - 0.7, Y0 + 0.2, -0.6), V(rx - 0.7, Y0 + 1.0, -0.6), 0.1, 12), mats.steel);
  bake(at(new THREE.TorusGeometry(0.15, 0.03, 8, 20), rx - 0.7, Y0 + 0.75, -0.42), mats.red);
  for (const [cx, cz] of [[-2.9, -2.4], [-2.9, 2.4], [1.6, -2.4], [1.6, 2.4]]) bake(rod(V(rx + cx, Y0, cz), V(rx + cx, Y0 + 4.2, cz), 0.09, 10), mats.graphite);
  bake(at(rbox(5.4, 0.16, 5.8, 0.04), rx - 0.65, Y0 + 4.3, 0, { rz: 0.04 }), mats.roof);

  // A septic truck at the bay, its hose on the chamber inlet.
  const tx = -43.2;
  const tz = 1.3;
  bake(at(new THREE.BoxGeometry(6.2, 0.32, 1.5), tx, Y0 + 0.85, tz), mats.graphite);
  bake(at(rbox(1.7, 1.9, 2.3, 0.18), tx - 2.4, Y0 + 1.85, tz), mats.white);
  bake(at(new THREE.BoxGeometry(0.06, 0.75, 2.0), tx - 3.26, Y0 + 2.2, tz), mats.glass);
  for (const s of [-1, 1]) bake(at(new THREE.BoxGeometry(0.9, 0.6, 0.06), tx - 2.35, Y0 + 2.25, tz + s * 1.16), mats.glass);
  const tank = new THREE.CylinderGeometry(0.95, 0.95, 4.1, 28);
  tank.rotateZ(Math.PI / 2);
  bake(at(tank, tx + 0.75, Y0 + 2.0, tz), mats.tank);
  for (const s of [-1, 1]) {
    const end = new THREE.SphereGeometry(0.95, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    end.scale(0.25, 1, 1);
    end.rotateZ(-s * Math.PI / 2);
    bake(at(end, tx + 0.75 + s * 2.05, Y0 + 2.0, tz), mats.tank);
  }
  bake(at(rbox(3.6, 0.1, 0.5, 0.03), tx + 0.75, Y0 + 2.98, tz), mats.steel);
  const wheels = [];
  for (const wx of [-2.3, 1.0, 2.2]) for (const s of [-1, 1]) wheels.push(place(tx + wx, Y0 + 0.5, tz + s * 0.85, { rx: Math.PI / 2 }));
  instanced(track(new THREE.CylinderGeometry(0.5, 0.5, 0.34, 20)), mats.rubber, wheels);
  const hose = new THREE.CatmullRomCurve3([V(tx + 2.9, Y0 + 1.3, tz - 0.3), V(tx + 3.6, Y0 + 0.25, tz - 0.5), V(rx - 1.4, Y0 + 0.2, -0.7), V(rx - 0.7, Y0 + 0.9, -0.6)]);
  bake(new THREE.TubeGeometry(hose, 40, 0.07, 8), mats.rubber);

  // ----- Street lights along the service roads ------------------------------------------
  const lamps = [];
  for (let x = CORE.left + 2; x < YARD.right - 2; x += 9.5) {
    lamps.push(place(x, 0, -YARD.half + 0.25), place(x, 0, YARD.half - 0.25, { ry: Math.PI }));
  }
  lamps.push(place(YARD.left + 0.6, 0, -GATE.half - 6), place(YARD.left + 0.6, 0, GATE.half + 6, { ry: Math.PI }));
  const pole = new THREE.CylinderGeometry(0.06, 0.08, 5.2, 10);
  pole.translate(0, Y0 + 2.6, 0);
  const arm = rod(V(0, Y0 + 5.1, 0), V(0, Y0 + 5.25, 1.1), 0.045, 8);
  const head = new RoundedBoxGeometry(0.32, 0.12, 0.7, 2, 0.04);
  head.translate(0, Y0 + 5.22, 1.3);
  const poles = kit.merge([pole, arm]);
  instanced(poles, mats.graphite, lamps);
  instanced(track(kit.merge([head])), mats.lamp, lamps);

  // ----- Project sign at the gate --------------------------------------------------------
  const sx = BASE.left + 6.5;
  const sz = GATE.half + 3.2;
  const ry = -0.45;
  bake(at(rbox(5.6, 0.5, 1.2, 0.08), sx, 0.25, sz, { ry }), mats.concreteDark);
  bake(at(rbox(5.2, 1.6, 0.3, 0.06), sx, 1.3, sz, { ry }), mats.signPanel);
  const signMaterial = kit.material({ map: texture(signCanvas('ลานบ่อหมักสิ่งปฏิกูล', 'เทศบาลนครนนทบุรี · 31 บ่อหมัก')), roughness: 0.6 });
  const face = new THREE.Mesh(track(new THREE.PlaneGeometry(4.9, 1.38)), signMaterial);
  face.position.set(sx + Math.sin(ry) * 0.16, 1.3, sz + Math.cos(ry) * 0.16);
  face.rotation.y = ry;
  kit.scene.add(face);

  return [
    { text: 'อาคารควบคุม', position: V(ox, Y0 + 4.4, oz) },
    { text: 'จุดรับสิ่งปฏิกูล', position: V(rx - 0.6, Y0 + 4.6, 0) },
    { text: 'ทางเข้า', position: V(YARD.left - 1, 2.9, 0) },
  ];
}
