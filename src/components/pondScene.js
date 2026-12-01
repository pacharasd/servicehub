/**
 * src/components/pondScene.js
 * The 31 septic fermentation pits drawn as a clean engineering site plan:
 * an orthographic camera (every pit the same size on screen), three fixed views
 * (oblique, top, front) with limited rotation, a flat concrete yard with bay
 * seams, two labelled rows of pits with a shared header pipe between them, a sand
 * drying bed on the outer side of every pit, and a status plate above each pit
 * that reads without clicking (pit number + days left). Plates, row labels and drying-bed
 * labels are HTML (CSS2DRenderer) so the text stays crisp at a fixed size at any zoom.
 *
 * Water colour follows days fermented (utils/pondColors.js); a bed holding released
 * sludge is tinted wet and carries a "ตาก N วัน" chip on the bed itself. Static geometry is baked
 * into one merged mesh per material, the shadow map is drawn once, rendering happens
 * on demand, and every GPU resource is freed on dispose or when the container leaves
 * the document. The schematic has no real dimensions or orientation, so it draws no
 * scale bar and no north arrow.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { pondWaterColor } from '../utils/pondColors.js';

const PIT = 3.7;          // pit outer footprint (schematic units)
const WALL = 0.26;        // wall thickness
const WALL_HEIGHT = 1.1;  // wall height above the yard
const RIM = 0.08;         // rim cap height
const PITCH = 4.3;        // centre-to-centre spacing along a row
// Rows sit apart so the label lane between them (along the header pipe) holds both rows' plates.
const ROW_Z = { 1: -6.3, 2: 6.3 };
const SAND_DEPTH = 2.4;
const SAND_GAP = 0.35;
const HEADER_Z = 0;
const LEFT_MARGIN = 4.6;  // room on the yard for the row labels

const COLORS = {
  background: 0xeef2ef,
  ground: 0xe2e7e2,
  yard: 0xd3d7d1,
  seam: 0xbfc4be,
  wall: 0xc8ccc6,
  rim: 0xe9ebe7,
  floor: 0xb2b7b1,
  sand: 0xd9c08c,
  pipe: 0x8f989b,
  valve: 0x55606a,
  pump: 0x6c777b,
  hover: 0xffffff,
  selected: 0xc9a54a,
};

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

  // Soft, even light: open sky plus a high sun; shadows present but never black.
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb9c2b8, 1.35));
  const sun = new THREE.DirectionalLight(0xffffff, 1.7);
  sun.position.set(-18, 40, 26);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 20, bottom: -20, near: 1, far: 120 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  if ('intensity' in sun.shadow) sun.shadow.intensity = 0.55;
  scene.add(sun);

  const disposables = [];
  const track = item => { disposables.push(item); return item; };
  const material = options => track(new THREE.MeshStandardMaterial(options));
  const box = (w, h, d) => track(new THREE.BoxGeometry(w, h, d));

  const positions = pitPositions(ponds);
  const xs = [...positions.values()].map(p => p.x);
  const halfWidth = Math.max(...xs.map(Math.abs)) + PIT / 2;
  const yardDepth = ROW_Z[2] - ROW_Z[1] + PIT + (SAND_GAP + SAND_DEPTH) * 2 + 2.4;
  const yardLeft = -halfWidth - LEFT_MARGIN;
  const yardRight = halfWidth + 1.6;
  const yardCenterX = (yardLeft + yardRight) / 2;
  const yardWidth = yardRight - yardLeft;

  // Ground and yard: flat, quiet colours; no texture noise.
  const ground = new THREE.Mesh(track(new THREE.PlaneGeometry(600, 600)), material({ color: COLORS.ground, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.08;
  ground.receiveShadow = true;
  scene.add(ground);

  const yard = new THREE.Mesh(box(yardWidth, 0.16, yardDepth), material({ color: COLORS.yard, roughness: 0.95 }));
  yard.position.set(yardCenterX, 0, 0);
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
  const pipeMaterial = material({ color: COLORS.pipe, roughness: 0.4, metalness: 0.5 });
  const header = new THREE.Mesh(track(new THREE.CylinderGeometry(0.2, 0.2, halfWidth * 2 + 1.2, 20)), pipeMaterial);
  header.rotation.z = Math.PI / 2;
  header.position.set(0, 0.32, HEADER_Z);
  header.castShadow = true;
  scene.add(header);
  const pump = new THREE.Mesh(box(1.5, 1.05, 1.3), material({ color: COLORS.pump, roughness: 0.55, metalness: 0.25 }));
  pump.position.set(0, 0.6, HEADER_Z);
  pump.castShadow = true;
  scene.add(pump);

  // Shared materials and part geometries.
  const wallMaterial = material({ color: COLORS.wall, roughness: 0.85 });
  const rimMaterial = material({ color: COLORS.rim, roughness: 0.7 });
  const floorMaterial = material({ color: COLORS.floor, roughness: 1 });
  const valveMaterial = material({ color: COLORS.valve, roughness: 0.45, metalness: 0.55 });
  const waterMaterial = material({ color: 0xffffff, vertexColors: true, roughness: 0.28, metalness: 0.05 });
  // A bed holding released sludge is tinted wet and lightens over its first two weeks;
  // the tint is only a cue, the flat label carries the real day count.
  const sandMaterial = material({ color: COLORS.sand, roughness: 1, vertexColors: true });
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
  const sand = box(PIT - 0.2, 0.12, SAND_DEPTH);
  const branch = track(new THREE.CylinderGeometry(0.11, 0.11, 1, 14));
  const valveBody = track(new THREE.CylinderGeometry(0.2, 0.2, 0.34, 16));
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
  const place = (x, y, z, { rotateX = 0, scaleY = 1 } = {}) => new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rotateX, 0, 0)),
    new THREE.Vector3(1, scaleY, 1),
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
    const waterColor = pondWaterColor(pond);
    if (waterColor) {
      const tinted = withColor(water, new THREE.Color(waterColor));
      bake(tinted, waterMaterial, place(x, WALL_HEIGHT * 0.74, z, { rotateX: -Math.PI / 2 }), { cast: false });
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

    // Branch pipe to the header with a valve on the rim.
    const towardHeader = -outward;
    const edgeZ = towardHeader * (PIT / 2);
    const length = Math.abs(HEADER_Z - z) - PIT / 2;
    bake(branch, pipeMaterial, place(x, 0.32, z + edgeZ + towardHeader * length / 2, { rotateX: Math.PI / 2, scaleY: length }));
    bake(valveBody, valveMaterial, place(x, WALL_HEIGHT + 0.08 + RIM + 0.17, z + edgeZ - towardHeader * 0.12));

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
  for (const x of [yardLeft, yardRight]) for (const y of [0, WALL_HEIGHT + 2.4]) for (const zz of [-yardDepth / 2, yardDepth / 2]) yardCorners.push(new THREE.Vector3(x, y, zz));
  const DIRECTIONS = {
    oblique: new THREE.Vector3(0, 1, 0.62).normalize(),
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
    return Math.max(maxY, maxX / aspect) * 1.04;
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

  /** Zoom in on one pit, keeping the current viewing direction. */
  const pitView = id => {
    const pit = pits.get(id);
    if (!pit) return null;
    const { x, z } = positions.get(id);
    const target = new THREE.Vector3(x, 0.6, z);
    const dir = camera.position.clone().sub(controls.target).normalize();
    return { target, position: target.clone().addScaledVector(dir, 150), halfHeight, zoom: Math.min(controls.maxZoom, 3.2) };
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
      renderer.domElement.style.cursor = id === null ? 'grab' : 'pointer';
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
        if (focus) { userMoved = true; flyTo(pitView(selectedId)); }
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
