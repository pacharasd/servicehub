/**
 * src/components/pondScene.js
 * The 31 septic fermentation pits as a realistic site model: weathered concrete pits with
 * stained inner walls and a tide mark, liquid with a mottled surface and a ripple sheen,
 * raked sand drying beds inside low kerbs, outlet risers with red-handwheel gate valves
 * feeding a header pipe on concrete saddles, a pump house, and a lawn with trees behind
 * the yard. Surfaces are small procedural canvas textures (no image files).
 *
 * An orthographic camera (every pit the same size on screen) with three fixed views
 * (oblique, top, front) chosen by buttons only. A status plate above each pit reads
 * without clicking (pit number + days left). Plates, row labels and drying-bed labels
 * are HTML (CSS2DRenderer) so the text stays crisp.
 *
 * Liquid colour follows days fermented (utils/pondColors.js); a bed holding released
 * sludge is tinted wet and carries a "ตาก N วัน" chip. Static geometry is baked
 * into one merged mesh per material, the shadow map is drawn once, rendering happens
 * on demand, and every GPU resource is freed on dispose or when the container leaves
 * the document.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { pondWaterColor } from '../utils/pondColors.js';

// ----- Procedural surface textures (drawn once on a small canvas, no image files) -----
// Seeded so the yard looks the same on every visit.
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function paintCanvas(size, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) paint(ctx, size);
  return canvas;
}

/** Soft blotches plus fine speckle: the base of concrete, sand, grass and sludge. */
function speckle(ctx, size, { base, blotches = [], dots = [], seed = 1, density = 0.3 }) {
  const rand = seeded(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  for (const [color, count, radius] of blotches) {
    for (let i = 0; i < count; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = radius * (0.5 + rand());
      // Draw wrapped copies so the texture tiles without seams.
      for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
        const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        g.addColorStop(0, color);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
      }
    }
  }
  const total = Math.round(size * size * density);
  for (let i = 0; i < total; i++) {
    ctx.fillStyle = dots[Math.floor(rand() * dots.length)];
    ctx.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 1, 1);
  }
}

const concreteCanvas = () => paintCanvas(256, (ctx, size) => speckle(ctx, size, {
  base: '#f1f1ee', seed: 7, density: 0.35,
  blotches: [['rgba(120,118,108,0.10)', 14, 40], ['rgba(255,255,255,0.18)', 10, 34], ['rgba(90,88,78,0.07)', 6, 70]],
  dots: ['rgba(80,80,74,0.22)', 'rgba(255,255,255,0.5)', 'rgba(110,108,100,0.14)'],
}));

const sandCanvas = () => paintCanvas(256, (ctx, size) => {
  speckle(ctx, size, {
    base: '#f7ecd6', seed: 21, density: 0.5,
    blotches: [['rgba(160,118,62,0.14)', 18, 26], ['rgba(255,250,236,0.3)', 12, 22]],
    dots: ['rgba(130,92,44,0.28)', 'rgba(255,255,255,0.55)', 'rgba(170,128,76,0.2)'],
  });
  // Shovel and rake marks: short wavy furrows, each with a light ridge beside it.
  const rand = seeded(77);
  for (let i = 0; i < 26; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const length = 30 + rand() * 50;
    const angle = (rand() - 0.5) * 0.8;
    const amp = 2 + rand() * 3;
    for (const [color, offset] of [['rgba(120,84,40,0.22)', 0], ['rgba(255,248,230,0.35)', 2.5]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let t = 0; t <= length; t += 3) {
        const wave = Math.sin(t / 6) * amp + offset;
        const px = x + Math.cos(angle) * t - Math.sin(angle) * wave;
        const py = y + Math.sin(angle) * t + Math.cos(angle) * wave;
        if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }
});

const hedgeCanvas = () => paintCanvas(128, (ctx, size) => speckle(ctx, size, {
  base: '#3f6a34', seed: 5, density: 0.9,
  blotches: [['rgba(20,45,18,0.45)', 14, 14], ['rgba(120,160,80,0.35)', 12, 10]],
  dots: ['#2f5527', '#4d7c3f', '#5f8f4a', '#28481f', '#6e9a55'],
}));

/** Dark edges inside a pit (transparent centre) so the pit reads as deep from above. */
const depthCanvas = () => paintCanvas(128, (ctx, size) => {
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const edge = Math.min(x, y, size - 1 - x, size - 1 - y) / size;
      const alpha = Math.pow(Math.max(0, 1 - edge / 0.24), 1.7) * 0.7;
      const i = (y * size + x) * 4;
      image.data[i] = 22; image.data[i + 1] = 17; image.data[i + 2] = 10;
      image.data[i + 3] = alpha * 255;
    }
  }
  ctx.putImageData(image, 0, 0);
});

/** Ripples and foam where the inflow spout pours into the liquid. */
const splashCanvas = () => paintCanvas(128, (ctx, size) => {
  const c = size / 2;
  const foam = ctx.createRadialGradient(c, c, 0, c, c, size * 0.2);
  foam.addColorStop(0, 'rgba(255,255,255,0.75)');
  foam.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = foam;
  ctx.fillRect(0, 0, size, size);
  for (let ring = 1; ring <= 5; ring++) {
    ctx.strokeStyle = `rgba(255,255,255,${0.6 - ring * 0.08})`;
    ctx.lineWidth = 2.2 - ring * 0.25;
    ctx.beginPath();
    ctx.ellipse(c, c, ring * size * 0.09, ring * size * 0.08, 0.3, 0, Math.PI * 2);
    ctx.stroke();
  }
  const rand = seeded(9);
  for (let i = 0; i < 40; i++) {
    const a = rand() * Math.PI * 2;
    const d = rand() * size * 0.3;
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.arc(c + Math.cos(a) * d, c + Math.sin(a) * d, 0.6 + rand() * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
});

const grassCanvas = () => paintCanvas(256, (ctx, size) => speckle(ctx, size, {
  base: '#8aa565', seed: 3, density: 0.7,
  blotches: [['rgba(70,100,45,0.35)', 18, 36], ['rgba(170,180,105,0.30)', 12, 30], ['rgba(60,85,40,0.25)', 8, 60]],
  dots: ['#6f8f4c', '#9fb874', '#5f7f42', '#a9bd7c', '#7c9a57'],
}));

const sludgeCanvas = () => paintCanvas(128, (ctx, size) => speckle(ctx, size, {
  base: '#ffffff', seed: 11, density: 0.25,
  blotches: [['rgba(60,45,25,0.14)', 10, 20], ['rgba(255,255,255,0.10)', 6, 16]],
  dots: ['rgba(70,55,35,0.14)', 'rgba(40,30,20,0.08)'],
}));

/** Tileable ripple normal map for the liquid surface (sum of whole-period sine waves). */
const rippleCanvas = () => paintCanvas(128, (ctx, size) => {
  const waves = [[3, 1, 0.9, 0.3], [-2, 3, 0.6, 1.7], [5, -2, 0.35, 2.4], [1, 6, 0.25, 0.8]];
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let dx = 0;
      let dy = 0;
      for (const [kx, ky, amp, phase] of waves) {
        const angle = (2 * Math.PI * (kx * x + ky * y)) / size + phase;
        const slope = amp * Math.cos(angle) * 0.18;
        dx += slope * kx;
        dy += slope * ky;
      }
      const length = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      image.data[i] = ((-dx / length) * 0.5 + 0.5) * 255;
      image.data[i + 1] = ((-dy / length) * 0.5 + 0.5) * 255;
      image.data[i + 2] = ((1 / length) * 0.5 + 0.5) * 255;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
});

const PIT = 3.7;          // pit outer footprint (schematic units)
const WALL = 0.34;        // wall thickness
const WALL_HEIGHT = 1.1;  // wall height above the yard
const RIM = 0.08;         // rim cap height
const PITCH = 4.3;        // centre-to-centre spacing along a row
// Rows sit apart so the label lane between them (along the header pipe) holds both rows' plates.
const ROW_Z = { 1: -6.3, 2: 6.3 };
const SAND_DEPTH = 2.4;
const SAND_GAP = 0.35;
const HEADER_Z = 0;
const LEFT_MARGIN = 4.6;  // room on the yard for the row labels
const LAWN = 2.8;         // lawn shown around the yard (hedges sit on it)
const LIQUID_Y = WALL_HEIGHT * 0.5; // liquid sits low: the pits read as deep

const COLORS = {
  background: 0xe4eadf,
  ground: 0xffffff,     // grass texture carries the colour
  yard: 0xdcddd7,
  seam: 0xa9aca5,
  wall: 0xdedfd8,
  rim: 0xf0f0eb,
  lining: 0x8f8a7c,     // weathered, stained inside of the pit walls
  waterline: 0x5d5546,
  floor: 0x8e8a7f,
  sand: 0xdcb47c,
  kerb: 0xd2d3cc,
  pipe: 0x7f8b90,
  valve: 0x3f4950,
  wheel: 0xb8382c,      // red handwheels, as on real gate valves
  support: 0xb5b7b0,
  pumpWall: 0xdedcd3,
  pumpRoof: 0x2f5d52,
  door: 0x4a5a5e,
  trunk: 0x6b5236,
  road: 0xd3d4ce,
  headerWheel: 0x8b969b,
  hover: 0xffffff,
  selected: 0xc9a54a,
};
const CANOPY = [0x4f7a3c, 0x5c8a45, 0x456e36, 0x6b9450];

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function pitPositions(ponds) {
  const positions = new Map();
  for (const row of [1, 2]) {
    const rowPonds = ponds.filter(pond => pond.row === row).sort((a, b) => a.position - b.position);
    const span = (rowPonds.length - 1) * PITCH;
    rowPonds.forEach((pond, index) => positions.set(pond.id, new THREE.Vector3(-span / 2 + index * PITCH, 0, ROW_Z[row])));
  }
  return positions;
}

const plateLine = pond => pond.status === 'fermenting' ? `${pond.days_left} วัน` : pond.status === 'ready' ? 'ครบ' : 'ว่าง';

export function createPondScene(container, ponds, { selected = null, onSelect = () => {}, tooltip = null, describe = pond => pond.name } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  if (!renderer.getContext()) throw new Error('WebGL unavailable');
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // The yard never moves: draw the shadow map once, not every frame.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping;
  renderer.domElement.classList.add('pond-canvas');
  container.prepend(renderer.domElement);
  const labels = new CSS2DRenderer();
  labels.domElement.className = 'pond-labels';
  container.prepend(labels.domElement);
  const label = (className, html, position) => {
    const element = document.createElement('div');
    element.className = className;
    element.innerHTML = html;
    const object = new CSS2DObject(element);
    object.position.copy(position);
    scene.add(object);
    return { element, object };
  };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.background);

  // Orthographic: a pit at the far end is drawn exactly as large as one at the front.
  const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 500);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.14;
  controls.minZoom = 0.8;
  controls.maxZoom = 7;
  controls.minPolarAngle = 0.02;
  controls.maxPolarAngle = THREE.MathUtils.degToRad(72);
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  // The view is locked: visitors switch between the fixed views with the buttons only;
  // dragging, panning and wheel-zoom never move the camera.
  controls.enableRotate = false;
  controls.enablePan = false;
  controls.enableZoom = false;

  const disposables = [];
  const track = item => { disposables.push(item); return item; };

  // Daylight: a soft environment for reflections on the liquid and pipes, open sky,
  // and a warm high sun; shadows present but never black.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = track(pmrem.fromScene(room, 0.04).texture);
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.45;
  room.dispose?.();
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xf4f8ff, 0x9aa48c, 0.95));
  const sun = new THREE.DirectionalLight(0xfff4e2, 1.9);
  sun.position.set(-18, 40, 26);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 20, bottom: -20, near: 1, far: 120 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  if ('intensity' in sun.shadow) sun.shadow.intensity = 0.55;
  scene.add(sun);

  const material = options => track(new THREE.MeshStandardMaterial(options));
  const box = (w, h, d) => track(new THREE.BoxGeometry(w, h, d));
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const texture = (canvas, { repeat = 1, color = true } = {}) => {
    const map = track(new THREE.CanvasTexture(canvas));
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(...(Array.isArray(repeat) ? repeat : [repeat, repeat]));
    map.anisotropy = anisotropy;
    if (color) map.colorSpace = THREE.SRGBColorSpace;
    return map;
  };
  const concrete = concreteCanvas();
  const concreteMap = texture(concrete);
  const sandMap = texture(sandCanvas());
  const sludgeMap = texture(sludgeCanvas());
  const rippleMap = texture(rippleCanvas(), { repeat: 2, color: false });
  const hedgeMap = texture(hedgeCanvas());
  const overlay = map => material({ map, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 });
  const depthMaterial = overlay(texture(depthCanvas()));
  const splashMaterial = overlay(texture(splashCanvas()));

  const positions = pitPositions(ponds);
  const xs = [...positions.values()].map(p => p.x);
  const halfWidth = Math.max(...xs.map(Math.abs)) + PIT / 2;
  const yardDepth = ROW_Z[2] - ROW_Z[1] + PIT + (SAND_GAP + SAND_DEPTH) * 2 + 2.4;
  const yardLeft = -halfWidth - LEFT_MARGIN;
  const yardRight = halfWidth + 1.6;
  const yardCenterX = (yardLeft + yardRight) / 2;
  const yardWidth = yardRight - yardLeft;

  // Lawn around a poured-concrete yard.
  const ground = new THREE.Mesh(track(new THREE.PlaneGeometry(600, 600)), material({ color: COLORS.ground, roughness: 1, map: texture(grassCanvas(), { repeat: 110 }) }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.08;
  ground.receiveShadow = true;
  scene.add(ground);

  const yard = new THREE.Mesh(box(yardWidth, 0.16, yardDepth), material({ color: COLORS.yard, roughness: 0.95, map: texture(concrete, { repeat: [yardWidth / 6, yardDepth / 6] }) }));
  yard.position.set(yardCenterX, 0, 0);
  const ROAD_W = 5;
  const roadLength = 40;
  const road = new THREE.Mesh(box(roadLength, 0.14, ROAD_W), material({ color: COLORS.road, roughness: 0.95, map: texture(concrete, { repeat: [roadLength / 6, 1] }) }));
  road.position.set(yardLeft - roadLength / 2 + 0.01, -0.01, 0);
  road.receiveShadow = true;
  scene.add(road);
  yard.receiveShadow = true;
  scene.add(yard);

  // Bay seams on the yard: one hairline between neighbouring pits, plus the yard edge.
  const seamPoints = [];
  const seamY = 0.085;
  for (const row of [1, 2]) {
    const rowXs = [...positions.entries()].filter(([id]) => ponds.find(p => p.id === id)?.row === row).map(([, v]) => v.x).sort((a, b) => a - b);
    const zNear = ROW_Z[row] + Math.sign(ROW_Z[row] - HEADER_Z) * (PIT / 2 + SAND_GAP + SAND_DEPTH + 0.3);
    const zFar = ROW_Z[row] - Math.sign(ROW_Z[row] - HEADER_Z) * (PIT / 2 + 0.3);
    for (let i = 0; i <= rowXs.length; i++) {
      const x = i === 0 ? rowXs[0] - PITCH / 2 : i === rowXs.length ? rowXs[rowXs.length - 1] + PITCH / 2 : (rowXs[i - 1] + rowXs[i]) / 2;
      seamPoints.push(x, seamY, zNear, x, seamY, zFar);
    }
  }
  const edge = [[yardLeft, -yardDepth / 2], [yardRight, -yardDepth / 2], [yardRight, yardDepth / 2], [yardLeft, yardDepth / 2]];
  edge.forEach(([x1, z1], i) => { const [x2, z2] = edge[(i + 1) % edge.length]; seamPoints.push(x1, seamY, z1, x2, seamY, z2); });
  const seamGeometry = track(new THREE.BufferGeometry());
  seamGeometry.setAttribute('position', new THREE.Float32BufferAttribute(seamPoints, 3));
  scene.add(new THREE.LineSegments(seamGeometry, track(new THREE.LineBasicMaterial({ color: COLORS.seam }))));

  // Shared header pipe between the rows, with the pump house in the middle.
  const pipeMaterial = material({ color: COLORS.pipe, roughness: 0.35, metalness: 0.6 });
  const header = new THREE.Mesh(track(new THREE.CylinderGeometry(0.2, 0.2, halfWidth * 2 + 1.2, 20)), pipeMaterial);
  header.rotation.z = Math.PI / 2;
  header.position.set(0, 0.36, HEADER_Z);
  header.castShadow = true;
  scene.add(header);

  // Pump house: rendered block walls, a low hipped green roof and a steel door facing the camera.
  const pumpHouse = new THREE.Group();
  const pumpWalls = new THREE.Mesh(box(1.5, 1.0, 1.3), material({ color: COLORS.pumpWall, roughness: 0.9, map: concreteMap }));
  pumpWalls.position.y = 0.58;
  const roofGeometry = track(new THREE.ConeGeometry(1, 0.42, 4, 1));
  roofGeometry.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(roofGeometry, material({ color: COLORS.pumpRoof, roughness: 0.55, metalness: 0.3, flatShading: true }));
  roof.scale.set(1.2, 1, 1.05);
  roof.position.y = 1.29;
  const door = new THREE.Mesh(box(0.46, 0.74, 0.04), material({ color: COLORS.door, roughness: 0.5, metalness: 0.4 }));
  door.position.set(0.3, 0.45, 0.66);
  pumpHouse.add(pumpWalls, roof, door);
  pumpHouse.traverse(part => { part.castShadow = true; part.receiveShadow = true; });
  pumpHouse.position.set(0, 0, HEADER_Z);
  scene.add(pumpHouse);

  // Shared materials and part geometries.
  const wallMaterial = material({ color: COLORS.wall, roughness: 0.88, map: concreteMap });
  const rimMaterial = material({ color: COLORS.rim, roughness: 0.75, map: concreteMap });
  const liningMaterial = material({ color: COLORS.lining, roughness: 0.95, map: concreteMap });
  const waterlineMaterial = material({ color: COLORS.waterline, roughness: 0.9 });
  const floorMaterial = material({ color: COLORS.floor, roughness: 1, map: concreteMap });
  const kerbMaterial = material({ color: COLORS.kerb, roughness: 0.85, map: concreteMap });
  const supportMaterial = material({ color: COLORS.support, roughness: 0.9, map: concreteMap });
  const valveMaterial = material({ color: COLORS.valve, roughness: 0.4, metalness: 0.6 });
  const wheelMaterial = material({ color: COLORS.wheel, roughness: 0.45, metalness: 0.2 });
  // Liquid: graded colour per pit (vertex colours), mottled scum and a gentle ripple sheen.
  const waterMaterial = material({ color: 0xffffff, vertexColors: true, roughness: 0.3, metalness: 0, map: sludgeMap, normalMap: rippleMap, normalScale: new THREE.Vector2(0.22, 0.22) });
  // A bed holding released sludge is tinted wet and lightens over its first two weeks;
  // the tint is only a cue, the flat label carries the real day count.
  const sandMaterial = material({ color: COLORS.sand, roughness: 1, vertexColors: true, map: sandMap });
  const trunkMaterial = material({ color: COLORS.trunk, roughness: 1 });
  const hedgeMaterial = material({ color: 0xffffff, roughness: 1, map: hedgeMap });
  const canopyMaterial = material({ color: 0xffffff, vertexColors: true, roughness: 0.95, flatShading: true });
  const WET = new THREE.Color(0.5, 0.39, 0.27);
  const DRYING = new THREE.Color(0.86, 0.8, 0.72);
  const bedTint = pond => pond.bed?.status !== 'drying'
    ? new THREE.Color(1, 1, 1)
    : WET.clone().lerp(DRYING, Math.min(1, Math.max(0, (pond.bed.drying_days || 0) / 14)));
  const withColor = (geometry, color) => {
    const tinted = geometry.clone();
    const colors = new Float32Array(tinted.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) { colors[i] = color.r; colors[i + 1] = color.g; colors[i + 2] = color.b; }
    tinted.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return tinted;
  };

  const sideWall = box(WALL, WALL_HEIGHT, PIT);
  const endWall = box(PIT - WALL * 2, WALL_HEIGHT, WALL);
  const rimSide = box(WALL + 0.08, RIM, PIT + 0.08);
  const rimEnd = box(PIT - WALL * 2, RIM, WALL + 0.08);
  const floor = box(PIT - WALL * 2, 0.08, PIT - WALL * 2);
  const water = track(new THREE.PlaneGeometry(PIT - WALL * 2, PIT - WALL * 2));
  // Inside faces of the walls: stained up to the liquid line, with a dark tide mark.
  const INNER = PIT - WALL * 2;
  const LINING_TOP = LIQUID_Y + 0.06;
  const liningSide = box(0.02, LINING_TOP, INNER);
  const liningEnd = box(INNER, LINING_TOP, 0.02);
  const tideSide = box(0.025, 0.05, INNER);
  const tideEnd = box(INNER, 0.05, 0.025);
  // Sand bed: sand laid slightly below a low concrete kerb.
  const BED_W = PIT - 0.2;
  const KERB = 0.13;
  const KERB_H = 0.26;
  const sand = box(BED_W, 0.14, SAND_DEPTH);
  const kerbLong = box(BED_W + KERB * 2, KERB_H, KERB);
  const kerbShort = box(KERB, KERB_H, SAND_DEPTH);
  const branch = track(new THREE.CylinderGeometry(0.11, 0.11, 1, 14));
  const elbow = track(new THREE.SphereGeometry(0.14, 14, 10));
  const flange = track(new THREE.CylinderGeometry(0.27, 0.27, 0.07, 20));
  const valveBody = track(new THREE.CylinderGeometry(0.17, 0.17, 0.3, 16));
  const valveStem = track(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 8));
  const handwheel = track(new THREE.TorusGeometry(0.17, 0.035, 8, 22));
  const support = box(0.38, 0.22, 0.56);
  const depthShade = track(new THREE.PlaneGeometry(INNER, INNER));
  const splash = track(new THREE.PlaneGeometry(1.5, 1.5));
  const spoutRun = track(new THREE.CylinderGeometry(0.09, 0.09, 1, 12));
  const spoutJoint = track(new THREE.SphereGeometry(0.11, 12, 8));
  const hedgeBlock = box(1, 1, 1);
  const headerWheelMaterial = material({ color: COLORS.headerWheel, roughness: 0.4, metalness: 0.5 });
  const trunk = track(new THREE.CylinderGeometry(0.12, 0.16, 1, 8));
  const canopy = track(new THREE.IcosahedronGeometry(1, 1));
  const outlineGeometry = track(new THREE.EdgesGeometry(new THREE.BoxGeometry(PIT + 0.26, WALL_HEIGHT + RIM + 0.06, PIT + 0.26)));
  const outlineHover = track(new THREE.LineBasicMaterial({ color: COLORS.hover }));
  const outlineSelected = track(new THREE.LineBasicMaterial({ color: COLORS.selected }));
  const pickBox = track(new THREE.BoxGeometry(PIT, WALL_HEIGHT + 0.5, PIT));
  const pickMaterial = track(new THREE.MeshBasicMaterial({ visible: false }));

  // Bake every pit's static parts into one geometry per material.
  const buckets = new Map();
  const bake = (geometry, bucketMaterial, matrix, { cast = true } = {}) => {
    const key = `${bucketMaterial.uuid}:${cast}`;
    if (!buckets.has(key)) buckets.set(key, { material: bucketMaterial, cast, parts: [] });
    buckets.get(key).parts.push(geometry.clone().applyMatrix4(matrix));
  };
  const place = (x, y, z, { rotateX = 0, rotateZ = 0, scaleY = 1, scale = 1 } = {}) => new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rotateX, 0, rotateZ)),
    new THREE.Vector3(scale, scaleY * scale, scale),
  );

  const pickables = [];
  const pits = new Map();
  for (const pond of ponds) {
    const { x, z } = positions.get(pond.id);
    const half = PIT / 2 - WALL / 2;
    const outward = Math.sign(z - HEADER_Z);

    bake(sideWall, wallMaterial, place(x - half, WALL_HEIGHT / 2 + 0.08, z));
    bake(sideWall, wallMaterial, place(x + half, WALL_HEIGHT / 2 + 0.08, z));
    bake(endWall, wallMaterial, place(x, WALL_HEIGHT / 2 + 0.08, z - half));
    bake(endWall, wallMaterial, place(x, WALL_HEIGHT / 2 + 0.08, z + half));
    bake(rimSide, rimMaterial, place(x - half, WALL_HEIGHT + 0.08 + RIM / 2, z));
    bake(rimSide, rimMaterial, place(x + half, WALL_HEIGHT + 0.08 + RIM / 2, z));
    bake(rimEnd, rimMaterial, place(x, WALL_HEIGHT + 0.08 + RIM / 2, z - half));
    bake(rimEnd, rimMaterial, place(x, WALL_HEIGHT + 0.08 + RIM / 2, z + half));
    bake(floor, floorMaterial, place(x, 0.12, z), { cast: false });
    const inner = INNER / 2 - 0.01;
    const liningY = 0.16 + LINING_TOP / 2;
    const tideY = 0.16 + LINING_TOP;
    bake(liningSide, liningMaterial, place(x - inner, liningY, z), { cast: false });
    bake(liningSide, liningMaterial, place(x + inner, liningY, z), { cast: false });
    bake(liningEnd, liningMaterial, place(x, liningY, z - inner), { cast: false });
    bake(liningEnd, liningMaterial, place(x, liningY, z + inner), { cast: false });
    bake(tideSide, waterlineMaterial, place(x - inner, tideY, z), { cast: false });
    bake(tideSide, waterlineMaterial, place(x + inner, tideY, z), { cast: false });
    bake(tideEnd, waterlineMaterial, place(x, tideY, z - inner), { cast: false });
    bake(tideEnd, waterlineMaterial, place(x, tideY, z + inner), { cast: false });
    const waterColor = pondWaterColor(pond);
    // Depth shading over the liquid (or the floor of an empty pit).
    bake(depthShade, depthMaterial, place(x, (waterColor ? LIQUID_Y : 0.17) + 0.01, z, { rotateX: -Math.PI / 2 }), { cast: false });
    // Inflow spout over the outer wall, pouring into the pit.
    const spoutX = x + PIT / 2 - 0.85;
    const spoutY = WALL_HEIGHT + 0.08 + RIM + 0.12;
    const spoutOut = z + outward * (PIT / 2 + 0.25);
    const spoutIn = z + outward * (PIT / 2 - 0.8);
    bake(spoutRun, pipeMaterial, place(spoutX, spoutY, (spoutOut + spoutIn) / 2, { rotateX: Math.PI / 2, scaleY: Math.abs(spoutOut - spoutIn) }));
    bake(spoutJoint, pipeMaterial, place(spoutX, spoutY, spoutIn));
    bake(spoutRun, pipeMaterial, place(spoutX, spoutY - 0.18, spoutIn, { scaleY: 0.36 }));
    bake(spoutJoint, pipeMaterial, place(spoutX, spoutY, spoutOut));
    bake(spoutRun, pipeMaterial, place(spoutX, spoutY / 2, spoutOut, { scaleY: spoutY }));
    if (waterColor) bake(splash, splashMaterial, place(spoutX - 0.25, LIQUID_Y + 0.02, spoutIn - outward * 0.1, { rotateX: -Math.PI / 2 }), { cast: false });
    if (waterColor) {
      const tinted = withColor(water, new THREE.Color(waterColor));
      bake(tinted, waterMaterial, place(x, LIQUID_Y, z, { rotateX: -Math.PI / 2 }), { cast: false });
      tinted.dispose();
    }

    // Sand drying bed on the outer side of the row, away from the header pipe.
    const bedZ = z + outward * (PIT / 2 + SAND_GAP + SAND_DEPTH / 2);
    if (pond.bed?.status === 'drying') {
      label('pond-bed-chip', `ตาก ${escapeHtml(pond.bed.drying_days)} วัน`, new THREE.Vector3(x, 0.2, bedZ));
    }
    const tintedSand = withColor(sand, bedTint(pond));
    bake(tintedSand, sandMaterial, place(x, 0.12, bedZ), { cast: false });
    tintedSand.dispose();
    const kerbY = 0.08 + KERB_H / 2;
    bake(kerbLong, kerbMaterial, place(x, kerbY, bedZ - SAND_DEPTH / 2 - KERB / 2));
    bake(kerbLong, kerbMaterial, place(x, kerbY, bedZ + SAND_DEPTH / 2 + KERB / 2));
    bake(kerbShort, kerbMaterial, place(x - BED_W / 2 - KERB / 2, kerbY, bedZ));
    bake(kerbShort, kerbMaterial, place(x + BED_W / 2 + KERB / 2, kerbY, bedZ));

    // Outlet: a riser up the pit's end wall to a gate valve with a red handwheel,
    // an elbow at the yard, and a branch running to a flange on the header.
    const PIPE_Y = 0.36;
    const towardHeader = -outward;
    const px = x + 0.95; // off-centre so the status plate never hides the valve
    const edgeZ = z + towardHeader * (PIT / 2 + 0.16);
    const length = Math.abs(HEADER_Z - edgeZ);
    const valveY = WALL_HEIGHT + 0.08 + 0.12;
    bake(branch, pipeMaterial, place(px, PIPE_Y, edgeZ + towardHeader * length / 2, { rotateX: Math.PI / 2, scaleY: length }));
    bake(branch, pipeMaterial, place(px, (PIPE_Y + valveY) / 2, edgeZ, { scaleY: valveY - PIPE_Y }));
    bake(elbow, pipeMaterial, place(px, PIPE_Y, edgeZ));
    bake(flange, pipeMaterial, place(px, PIPE_Y, HEADER_Z + towardHeader * 0.2, { rotateX: Math.PI / 2 }));
    const lineValveZ = HEADER_Z - towardHeader * 0.75;
    bake(flange, pipeMaterial, place(px, PIPE_Y, lineValveZ, { rotateX: Math.PI / 2 }));
    bake(valveStem, valveMaterial, place(px, PIPE_Y + 0.2, lineValveZ));
    bake(handwheel, headerWheelMaterial, place(px, PIPE_Y + 0.31, lineValveZ, { rotateX: -Math.PI / 2, scale: 0.8 }));
    bake(valveBody, valveMaterial, place(px, valveY + 0.15, edgeZ));
    bake(valveStem, valveMaterial, place(px, valveY + 0.4, edgeZ));
    bake(handwheel, wheelMaterial, place(px, valveY + 0.5, edgeZ, { rotateX: -Math.PI / 2 }));

    const hit = new THREE.Mesh(pickBox, pickMaterial);
    hit.position.set(x, (WALL_HEIGHT + 0.5) / 2, z);
    hit.userData.pondId = pond.id;
    scene.add(hit);
    pickables.push(hit);

    const outline = new THREE.LineSegments(outlineGeometry, outlineHover);
    outline.position.set(x, (WALL_HEIGHT + RIM) / 2 + 0.08, z);
    outline.visible = false;
    scene.add(outline);

    const plate = label(`pond-plate pond-plate-${escapeHtml(pond.status)}`, `<b>${escapeHtml(pond.number)}</b><span>${escapeHtml(plateLine(pond))}</span>`, new THREE.Vector3(x, WALL_HEIGHT + 0.2, z - Math.sign(z - HEADER_Z) * (PIT / 2 + 0.15)));
    // Plates live in the lane between the rows, never over the water or the sand beds:
    // row 1's hang below its pits (pointer up), row 2's stand above its pits (pointer down).
    const hangs = z < HEADER_Z;
    plate.object.center.set(0.5, hangs ? 0 : 1);
    plate.element.classList.add(hangs ? 'pond-plate-down' : 'pond-plate-up');
    plate.element.dataset.pondId = String(pond.id);
    plate.element.addEventListener('pointerenter', event => setHover(pond.id, event));
    plate.element.addEventListener('pointerleave', () => setHover(null));
    plate.element.addEventListener('click', () => { api.select(pond.id, { focus: true }); onSelect(pond.id); });

    pits.set(pond.id, { pond, outline, plate });
  }

  // Concrete saddles carry the header pipe.
  for (let sx = -halfWidth + 1; sx <= halfWidth - 1; sx += PITCH * 2) {
    if (Math.abs(sx) < 1.4) continue; // the pump house stands here
    bake(support, supportMaterial, place(sx, 0.08 + 0.11, HEADER_Z));
  }

  // Clipped hedges ring the lawn (open on the left for the access road).
  const hedgeRand = seeded(17);
  const hedgeOffset = 1.7;
  const hedgeRun = (x1, z1, x2, z2) => {
    const length = Math.hypot(x2 - x1, z2 - z1);
    const count = Math.max(1, Math.round(length / 1.6));
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const height = 0.6 + hedgeRand() * 0.22;
      const along = length / count + 0.05;
      const horizontal = Math.abs(x2 - x1) > Math.abs(z2 - z1);
      bake(hedgeBlock, hedgeMaterial, new THREE.Matrix4().compose(
        new THREE.Vector3(x1 + (x2 - x1) * t, height / 2 - 0.05, z1 + (z2 - z1) * t),
        new THREE.Quaternion(),
        new THREE.Vector3(horizontal ? along : 0.9, height, horizontal ? 0.9 : along),
      ));
    }
  };
  const hx1 = yardLeft - hedgeOffset;
  const hx2 = yardRight + hedgeOffset;
  const hz = yardDepth / 2 + hedgeOffset;
  hedgeRun(hx1, -hz, hx2, -hz);
  hedgeRun(hx1, hz, hx2, hz);
  hedgeRun(hx2, -hz, hx2, hz);
  hedgeRun(hx1, -hz, hx1, -ROAD_W / 2 - 0.6);
  hedgeRun(hx1, ROAD_W / 2 + 0.6, hx1, hz);

  // Trees outside the hedges: along the back, down the right side, and at the front corners
  // (never in front of the pits, so the front view stays clear).
  const treeRand = seeded(42);
  const backZ = -hz - 1.6;
  const trees = [];
  for (let tx = yardLeft - 2; tx < yardRight + 3; tx += 3.2 + treeRand() * 1.8) trees.push([tx, backZ - treeRand() * 1.2]);
  for (let tz = backZ + 3.5; tz < hz + 2; tz += 3.4 + treeRand() * 1.5) trees.push([hx2 + 1.8 + treeRand() * 1.2, tz]);
  trees.push([hx1 - 1.6, hz + 1.4], [hx1 - 1.2, -hz + 3.2], [hx1 - 2.4, hz - 3]);
  trees.forEach(([tx, tz], index) => {
    const size = 1.1 + treeRand() * 0.7;
    const trunkHeight = 0.9 + treeRand() * 0.5;
    bake(trunk, trunkMaterial, place(tx, trunkHeight / 2, tz, { scaleY: trunkHeight }));
    const leaves = withColor(canopy, new THREE.Color(CANOPY[index % CANOPY.length]));
    bake(leaves, canopyMaterial, place(tx, trunkHeight + size * 0.75, tz, { scale: size }));
    leaves.dispose();
  });

  for (const { material: bucketMaterial, cast, parts } of buckets.values()) {
    const merged = track(mergeGeometries(parts, false));
    parts.forEach(part => part.dispose());
    const mesh = new THREE.Mesh(merged, bucketMaterial);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
  }

  // Row labels on the yard's left margin.
  for (const row of [1, 2]) {
    const rowPonds = ponds.filter(pond => pond.row === row).sort((a, b) => a.position - b.position);
    if (!rowPonds.length) continue;
    const text = `แถว ${row}<small>บ่อ ${rowPonds[0].number}–${rowPonds[rowPonds.length - 1].number}</small>`;
    label('pond-row-label', text, new THREE.Vector3(yardLeft + LEFT_MARGIN / 2 + 0.2, 0.2, ROW_Z[row]));
  }

  // ----- Views ----------------------------------------------------------------------
  const center = new THREE.Vector3(yardCenterX, 0, 0);
  const yardCorners = [];
  for (const x of [yardLeft - LAWN, yardRight + LAWN]) for (const y of [0, WALL_HEIGHT + 0.6]) for (const zz of [-yardDepth / 2 - LAWN, yardDepth / 2 + LAWN]) yardCorners.push(new THREE.Vector3(x, y, zz));
  const DIRECTIONS = {
    oblique: new THREE.Vector3(0, 1, 0.24).normalize(),
    top: new THREE.Vector3(0, 1, 0.0001).normalize(),
    front: new THREE.Vector3(0, 0.62, 1).normalize(),
    portrait: new THREE.Vector3(0.75, 1, 0).normalize(),
  };
  let viewName = 'oblique';
  let aspect = 1;
  let halfHeight = 10;

  /** Frustum half-height that fits the whole yard for a camera looking along `dir`. */
  const fitHalfHeight = dir => {
    const probe = camera.clone();
    probe.position.copy(center).addScaledVector(dir, 150);
    probe.lookAt(center);
    probe.updateMatrixWorld();
    const inverse = probe.matrixWorldInverse;
    let maxX = 0;
    let maxY = 0;
    for (const corner of yardCorners) {
      const p = corner.clone().applyMatrix4(inverse);
      maxX = Math.max(maxX, Math.abs(p.x));
      maxY = Math.max(maxY, Math.abs(p.y));
    }
    return Math.max(maxY, maxX / aspect) * 1.0;
  };
  const applyFrustum = () => {
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
  };
  const viewFor = name => {
    const resolved = name === 'oblique' && aspect < 0.9 ? 'portrait' : name;
    const dir = DIRECTIONS[resolved];
    return { name, dir, target: center.clone(), position: center.clone().addScaledVector(dir, 150), halfHeight: fitHalfHeight(dir), zoom: 1 };
  };
  // Rotation stays within ±35° of the chosen view, so the plan never ends up upside down.
  const limitRotation = dir => {
    const azimuth = Math.atan2(dir.x, dir.z);
    controls.minAzimuthAngle = azimuth - THREE.MathUtils.degToRad(35);
    controls.maxAzimuthAngle = azimuth + THREE.MathUtils.degToRad(35);
  };

  // ----- On-demand render loop ---------------------------------------------------
  let frame = 0;
  let userMoved = false;
  let disposed = false;
  let keepAliveUntil = 0;
  let tween = null;
  const easeOutExpo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

  const tick = now => {
    frame = 0;
    if (disposed) return;
    if (!container.isConnected) { dispose(); return; }
    if (tween) {
      const t = Math.min(1, (now - tween.start) / tween.duration);
      const k = easeOutExpo(t);
      camera.position.lerpVectors(tween.fromPosition, tween.toPosition, k);
      controls.target.lerpVectors(tween.fromTarget, tween.toTarget, k);
      camera.zoom = THREE.MathUtils.lerp(tween.fromZoom, tween.toZoom, k);
      halfHeight = THREE.MathUtils.lerp(tween.fromHalf, tween.toHalf, k);
      applyFrustum();
      if (t >= 1) tween = null;
    }
    const moving = controls.update();
    renderer.render(scene, camera);
    labels.render(scene, camera);
    if (tween || moving || now < keepAliveUntil) frame = requestAnimationFrame(tick);
  };
  const requestRender = (keepAlive = 0) => {
    keepAliveUntil = Math.max(keepAliveUntil, performance.now() + keepAlive);
    if (!frame && !disposed) frame = requestAnimationFrame(tick);
  };

  const flyTo = (view, duration = 600) => {
    if (!view) return;
    viewName = view.name ?? viewName;
    if (view.dir) limitRotation(view.dir);
    if (prefersReducedMotion() || duration === 0) {
      camera.position.copy(view.position);
      controls.target.copy(view.target);
      camera.zoom = view.zoom;
      halfHeight = view.halfHeight;
      applyFrustum();
      tween = null;
    } else {
      tween = {
        start: performance.now(), duration,
        fromPosition: camera.position.clone(), toPosition: view.position,
        fromTarget: controls.target.clone(), toTarget: view.target,
        fromZoom: camera.zoom, toZoom: view.zoom,
        fromHalf: halfHeight, toHalf: view.halfHeight,
      };
    }
    requestRender(300);
  };

  const resize = () => {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    renderer.setSize(width, height, false);
    labels.setSize(width, height);
    aspect = width / height;
    // Until the visitor moves the camera, keep the yard framed to the panel's current size.
    if (!userMoved && selectedId === null) {
      const view = viewFor(viewName);
      camera.position.copy(view.position);
      controls.target.copy(view.target);
      camera.zoom = 1;
      halfHeight = view.halfHeight;
      limitRotation(view.dir);
    }
    applyFrustum();
    requestRender();
  };

  // ----- Picking and hover --------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hoveredId = null;
  let downAt = null;
  let selectedId = null;
  const pick = event => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(pickables, false)[0]?.object.userData.pondId ?? null;
  };
  const paintOutline = id => {
    const pit = pits.get(id);
    if (!pit) return;
    pit.outline.visible = id === selectedId || id === hoveredId;
    pit.outline.material = id === selectedId ? outlineSelected : outlineHover;
  };
  const setHover = (id, event) => {
    if (id !== hoveredId) {
      const previous = hoveredId;
      hoveredId = id;
      if (previous !== null) { paintOutline(previous); pits.get(previous)?.plate.element.classList.remove('is-hover'); }
      if (id !== null) { paintOutline(id); pits.get(id)?.plate.element.classList.add('is-hover'); }
      renderer.domElement.style.cursor = id === null ? 'default' : 'pointer';
      requestRender();
    }
    if (!tooltip) return;
    if (id === null) { tooltip.hidden = true; return; }
    const rect = container.getBoundingClientRect();
    tooltip.textContent = describe(pits.get(id).pond);
    tooltip.hidden = false;
    tooltip.style.left = `${Math.min(rect.width - 12, event.clientX - rect.left + 14)}px`;
    tooltip.style.top = `${Math.max(8, event.clientY - rect.top - 36)}px`;
  };

  // Hover picking runs at most once per frame, and not at all while the view is being dragged.
  let pendingMove = null;
  let hoverFrame = 0;
  const onPointerMove = event => {
    if (downAt) return;
    pendingMove = event;
    if (hoverFrame) return;
    hoverFrame = requestAnimationFrame(() => {
      hoverFrame = 0;
      if (!disposed && pendingMove) setHover(pick(pendingMove), pendingMove);
    });
  };
  const onPointerLeave = () => setHover(null);
  const onPointerDown = event => { downAt = { x: event.clientX, y: event.clientY }; };
  const onPointerUp = event => {
    if (!downAt || Math.hypot(event.clientX - downAt.x, event.clientY - downAt.y) > 5) { downAt = null; return; }
    downAt = null;
    const id = pick(event);
    if (id !== null) { api.select(id, { focus: true }); onSelect(id); }
  };
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerleave', onPointerLeave);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  controls.addEventListener('start', () => { userMoved = true; requestRender(1500); });
  controls.addEventListener('change', () => requestRender(200));

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const detachWatcher = new MutationObserver(() => { if (!container.isConnected) dispose(); });
  detachWatcher.observe(document.body, { childList: true, subtree: true });

  // ----- Public API ----------------------------------------------------------------
  const api = {
    select(id, { focus = false } = {}) {
      if (tooltip) tooltip.hidden = true;
      const previous = selectedId;
      selectedId = pits.has(id) ? id : null;
      if (previous !== null) {
        pits.get(previous)?.plate.element.classList.remove('is-selected');
        paintOutline(previous);
      }
      const current = pits.get(selectedId);
      if (current) {
        current.plate.element.classList.add('is-selected');
        paintOutline(selectedId);
        // Locked view: selecting a pit highlights it in place; the camera stays put.
      }
      requestRender();
    },
    resetView() { userMoved = false; flyTo(viewFor('oblique')); },
    topView() { userMoved = false; flyTo(viewFor('top')); },
    frontView() { userMoved = false; flyTo(viewFor('front')); },
    stats() { return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, pickables: pickables.length }; },
    dispose,
  };

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    if (hoverFrame) cancelAnimationFrame(hoverFrame);
    resizeObserver.disconnect();
    detachWatcher.disconnect();
    renderer.domElement.removeEventListener('pointermove', onPointerMove);
    renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    renderer.domElement.removeEventListener('pointerup', onPointerUp);
    controls.dispose();
    disposables.forEach(item => item.dispose?.());
    renderer.dispose();
    renderer.forceContextLoss?.();
    renderer.domElement.remove();
    labels.domElement.remove();
  }

  resize();
  flyTo(viewFor('oblique'), 0);
  if (selected !== null) api.select(selected);
  requestRender();
  return api;
}
