/**
 * src/components/pond3d/landscape.js
 * Planting on the lawn outside the fence: a belt of tall shade trees behind the yard,
 * clusters at both ends, low shrubs and a few small trees along the front so the pits
 * stay in view. Canopies are smooth, slightly lumpy blobs (not faceted); every tree and
 * shrub is one instance of a shared geometry with its own size and leaf colour.
 */
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { YARD, GATE, BASE } from './layout.js';
import { seeded } from './textures.js';

/** A smooth canopy: three overlapping lumpy spheres. */
function canopyGeometry() {
  const rand = seeded(5);
  const blobs = [[0, 0, 0, 1], [0.55, -0.15, 0.25, 0.72], [-0.45, -0.1, -0.3, 0.68]].map(([x, y, z, r]) => {
    let geometry = new THREE.IcosahedronGeometry(1, 3);
    geometry.deleteAttribute('normal');
    geometry.deleteAttribute('uv');
    geometry = mergeVertices(geometry);
    const position = geometry.attributes.position;
    const phase = rand() * 10;
    for (let i = 0; i < position.count; i++) {
      const vx = position.getX(i);
      const vy = position.getY(i);
      const vz = position.getZ(i);
      const lump = 1 + 0.09 * Math.sin(vx * 5 + phase) * Math.sin(vy * 4.3 + phase) + 0.06 * Math.sin(vz * 6.1 - phase);
      position.setXYZ(i, x + vx * r * lump, y + vy * r * lump * 0.9, z + vz * r * lump);
    }
    geometry.computeVertexNormals();
    return geometry;
  });
  const merged = mergeGeometries(blobs);
  blobs.forEach(blob => blob.dispose());
  return merged;
}

const LEAVES = ['#5b7a45', '#6b8a4e', '#4f6e3d', '#76925a', '#5f7f49'];
const SHRUBS = ['#4d6b3b', '#5a7a44', '#647f4a'];

export function buildLandscape(kit) {
  const { mats, place, instanced, track } = kit;
  const rand = seeded(42);
  const trees = [];
  const plant = (x, z, size) => trees.push({ x, z, size });

  const fenceZ = YARD.half + 0.4;
  // Back belt: two staggered lines of tall trees.
  for (let x = BASE.left + 2.5; x < BASE.right - 2; x += 3.6 + rand() * 1.6) plant(x, -fenceZ - 2.6 - rand() * 1.2, 1.5 + rand() * 0.5);
  for (let x = BASE.left + 4.5; x < BASE.right - 3; x += 5 + rand() * 2) plant(x, -BASE.half + 2.2 + rand() * 0.8, 1.3 + rand() * 0.4);
  // East end cluster.
  for (let z = -fenceZ + 2; z < fenceZ; z += 3.4 + rand() * 1.4) plant(YARD.right + 4.2 + rand() * 3.5, z, 1.2 + rand() * 0.45);
  // West end, clear of the access road and the sign.
  for (let z = -BASE.half + 3; z < -GATE.half - 2; z += 3.6 + rand() * 1.2) plant(BASE.left + 2.5 + rand() * 6, z, 1.15 + rand() * 0.4);
  for (let z = GATE.half + 7; z < BASE.half - 2; z += 3.8) plant(BASE.left + 2.6 + rand() * 4, z, 1.0 + rand() * 0.3);
  // Front: a few small trees only.
  for (let x = BASE.left + 14; x < BASE.right - 4; x += 13 + rand() * 6) plant(x, fenceZ + 4.6 + rand() * 1.6, 0.85 + rand() * 0.2);

  const trunk = track(new THREE.CylinderGeometry(0.11, 0.17, 1, 8));
  trunk.translate(0, 0.5, 0);
  const canopy = track(canopyGeometry());
  instanced(trunk, mats.trunk, trees.map(({ x, z, size }) => place(x, 0, z, { sx: size, sy: 1.6 * size, sz: size })));
  instanced(canopy, mats.leaves, trees.map(({ x, z, size }) => place(x, 1.6 * size + 1.05 * size, z, { ry: rand() * Math.PI * 2, s: 1.15 * size })), {
    colors: trees.map((_, index) => new THREE.Color(LEAVES[index % LEAVES.length])),
  });

  // Shrubs along the fence (both long sides) and around the control building.
  const shrubs = [];
  for (const side of [-1, 1]) {
    for (let x = YARD.left + 2; x < YARD.right; x += 1.5 + rand() * 1.8) {
      if (rand() < 0.22) continue;
      shrubs.push({ x, z: side * (fenceZ + 0.9 + rand() * 0.5), size: 0.45 + rand() * 0.35 });
    }
  }
  for (let x = YARD.right + 1.2; x < YARD.right + 2.4; x += 1) for (let z = -fenceZ; z < fenceZ; z += 1.8 + rand()) shrubs.push({ x: x + rand() * 0.4, z, size: 0.5 + rand() * 0.3 });
  instanced(canopy, mats.leaves, shrubs.map(({ x, z, size }) => place(x, size * 0.45, z, { ry: rand() * 6, sx: size, sy: size * 0.62, sz: size })), {
    colors: shrubs.map((_, index) => new THREE.Color(SHRUBS[index % SHRUBS.length])),
  });
}
