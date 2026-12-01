/**
 * src/components/pondScene.js
 * 3D model of the 31 septic fermentation pits: two rows of concrete pits on a concrete
 * yard, a sand drying bed on the outer side of every pit (tinted wet and labelled with its
 * drying days while it holds released sludge), a shared header pipe between the rows,
 * and a numbered marker above every pit. Water colour follows the pit's status.
 *
 * Renders on demand (no idle loop), loads only on the pond map route, and frees every
 * GPU resource when disposed or when its container leaves the document.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { pondWaterColor } from '../utils/pondColors.js';

const PIT = 3.2;          // pit outer footprint (m, schematic)
const WALL = 0.22;        // wall thickness
const WALL_HEIGHT = 1.15; // wall height above the yard
const PITCH = 4.3;        // centre-to-centre spacing along a row
const ROW_Z = { 1: -3.9, 2: 3.9 };
const SAND_DEPTH = 2.1;
const HEADER_Z = 0;
const MARKER = 2.1;       // marker sprite size (world units)

const COLORS = {
  grass: 0x7d9c68,
  yard: 0xd6d8d2,
  wall: 0xc9ccc6,
  wallTop: 0xe1e3de,
  floor: 0xaeb3ad,
  sand: 0xd9c08c,
  pipe: 0x9aa3a6,
  valve: 0x5e676b,
  marker: '#0B4D45',
  markerSelected: '#A8873A',
  outline: 0xc9a54a,
};

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function noiseTexture(base, spread, size = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(size, size);
  const c = new THREE.Color(base);
  for (let i = 0; i < size * size; i++) {
    const n = (Math.random() - 0.5) * spread;
    image.data[i * 4] = Math.max(0, Math.min(255, c.r * 255 + n));
    image.data[i * 4 + 1] = Math.max(0, Math.min(255, c.g * 255 + n));
    image.data[i * 4 + 2] = Math.max(0, Math.min(255, c.b * 255 + n * 0.8));
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function markerTexture(label, fill) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.beginPath();
  ctx.arc(64, 60, 50, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 ${label.length > 1 ? 50 : 58}px "IBM Plex Sans Thai", "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function bedLabelTexture(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(10, 42, 37, 0.92)';
  ctx.beginPath();
  ctx.roundRect(6, 10, 244, 76, 14);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 42px "IBM Plex Sans Thai", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 50);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function pitPositions(ponds) {
  const positions = new Map();
  for (const row of [1, 2]) {
    const rowPonds = ponds.filter(pond => pond.row === row).sort((a, b) => a.position - b.position);
    const span = (rowPonds.length - 1) * PITCH;
    rowPonds.forEach((pond, index) => positions.set(pond.id, new THREE.Vector3(-span / 2 + index * PITCH, 0, ROW_Z[row])));
  }
  return positions;
}

export function createPondScene(container, ponds, { selected = null, onSelect = () => {}, tooltip = null, describe = pond => pond.name } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  if (!renderer.getContext()) throw new Error('WebGL unavailable');
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // The yard never moves: draw the shadow map once (and again on resize), not every frame.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.classList.add('pond-canvas');
  container.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdfe7e2);
  scene.fog = new THREE.Fog(0xdfe7e2, 140, 320);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.5, 400);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.minDistance = 8;
  controls.maxDistance = 110;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.screenSpacePanning = false;

  // Light: open sky plus a low afternoon sun that rakes across the pit walls.
  scene.add(new THREE.HemisphereLight(0xf4f8ff, 0x6f7a5c, 0.95));
  const sun = new THREE.DirectionalLight(0xfff3df, 2.1);
  sun.position.set(-26, 38, 22);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 22, bottom: -22, near: 1, far: 120 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  const disposables = [];
  const track = item => { disposables.push(item); return item; };
  const material = options => track(new THREE.MeshStandardMaterial(options));
  const box = (w, h, d) => track(new THREE.BoxGeometry(w, h, d));

  const positions = pitPositions(ponds);
  const xs = [...positions.values()].map(p => p.x);
  const halfWidth = Math.max(...xs.map(Math.abs)) + PIT;

  // Grass, then the concrete yard the pits stand on.
  const grassTexture = track(noiseTexture(COLORS.grass, 26));
  grassTexture.repeat.set(30, 30);
  const grass = new THREE.Mesh(track(new THREE.PlaneGeometry(400, 400)), material({ map: grassTexture, roughness: 1 }));
  grass.rotation.x = -Math.PI / 2;
  grass.position.y = -0.06;
  grass.receiveShadow = true;
  scene.add(grass);

  const yardTexture = track(noiseTexture(COLORS.yard, 14));
  yardTexture.repeat.set(12, 4);
  const yardDepth = ROW_Z[2] - ROW_Z[1] + PIT + (SAND_DEPTH + 0.35) * 2 + 3;
  const yard = new THREE.Mesh(box(halfWidth * 2 + 4, 0.12, yardDepth), material({ map: yardTexture, roughness: 0.95 }));
  yard.position.set(0, 0, (ROW_Z[1] + ROW_Z[2]) / 2);
  yard.receiveShadow = true;
  scene.add(yard);

  // Shared header pipe between the rows.
  const pipeMaterial = material({ color: COLORS.pipe, roughness: 0.35, metalness: 0.55 });
  const header = new THREE.Mesh(track(new THREE.CylinderGeometry(0.2, 0.2, halfWidth * 2, 20)), pipeMaterial);
  header.rotation.z = Math.PI / 2;
  header.position.set(0, 0.32, HEADER_Z);
  header.castShadow = true;
  scene.add(header);
  const pump = new THREE.Mesh(box(1.4, 1.1, 1.2), material({ color: 0x6f797c, roughness: 0.5, metalness: 0.3 }));
  pump.position.set(0, 0.6, HEADER_Z);
  pump.castShadow = true;
  scene.add(pump);

  const wallMaterial = material({ color: COLORS.wall, roughness: 0.9 });
  const wallTopMaterial = material({ color: COLORS.wallTop, roughness: 0.8 });
  const floorMaterial = material({ color: COLORS.floor, roughness: 1 });
  const sandTexture = track(noiseTexture(COLORS.sand, 34));
  sandTexture.repeat.set(2, 2);
  // Sand beds share one material; a bed holding released sludge is tinted wet (dark) and
  // lightens over its first two weeks of drying. The tint is a visual cue only: there is no
  // fixed drying target, the label above the bed carries the actual day count.
  const sandMaterial = material({ map: sandTexture, roughness: 1, vertexColors: true });
  const WET = new THREE.Color(0.42, 0.32, 0.22);
  const DRYING = new THREE.Color(0.82, 0.76, 0.68);
  const bedTint = pond => {
    if (pond.bed?.status !== 'drying') return new THREE.Color(1, 1, 1);
    return WET.clone().lerp(DRYING, Math.min(1, Math.max(0, (pond.bed.drying_days || 0) / 14)));
  };
  const withColor = (geometry, color) => {
    const tinted = geometry.clone();
    const colors = new Float32Array(tinted.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) { colors[i] = color.r; colors[i + 1] = color.g; colors[i + 2] = color.b; }
    tinted.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return tinted;
  };
  const valveMaterial = material({ color: COLORS.valve, roughness: 0.4, metalness: 0.6 });
  // One water material; each pit's colour (graded by days fermented) rides in vertex colours.
  const waterMaterial = material({ color: 0xffffff, vertexColors: true, roughness: 0.22, metalness: 0.04 });
  const tintedWater = hex => withColor(water, new THREE.Color(hex));
  const sideWall = box(WALL, WALL_HEIGHT, PIT);
  const endWall = box(PIT - WALL * 2, WALL_HEIGHT, WALL);
  const capSide = box(WALL + 0.06, 0.06, PIT + 0.06);
  const capEnd = box(PIT - WALL * 2, 0.06, WALL + 0.06);
  const floor = box(PIT - WALL * 2, 0.08, PIT - WALL * 2);
  const water = track(new THREE.PlaneGeometry(PIT - WALL * 2, PIT - WALL * 2));
  const sand = box(PIT, 0.1, SAND_DEPTH);
  const bedLabelGeometry = track(new THREE.PlaneGeometry(PIT - 0.3, (PIT - 0.3) * 96 / 256));
  const branch = track(new THREE.CylinderGeometry(0.11, 0.11, 1, 14));
  const valveBody = track(new THREE.CylinderGeometry(0.2, 0.2, 0.36, 16));
  const outlineGeometry = track(new THREE.EdgesGeometry(new THREE.BoxGeometry(PIT + 0.32, WALL_HEIGHT + 0.12, PIT + 0.32)));
  const outlineMaterial = track(new THREE.LineBasicMaterial({ color: COLORS.outline }));

  // Every pit is built from the same parts. Instead of ~14 meshes per pit (≈450 draw calls,
  // doubled again for shadows), parts are baked into one merged geometry per material.
  const buckets = new Map();
  const bake = (geometry, material, matrix, { cast = true } = {}) => {
    const key = `${material.uuid}:${cast}`;
    if (!buckets.has(key)) buckets.set(key, { material, cast, parts: [] });
    buckets.get(key).parts.push(geometry.clone().applyMatrix4(matrix));
  };
  const place = (x, y, z, { rotateX = 0, scaleY = 1 } = {}) => new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rotateX, 0, 0)),
    new THREE.Vector3(1, scaleY, 1),
  );

  const pickBox = track(new THREE.BoxGeometry(PIT, WALL_HEIGHT + 0.4, PIT));
  const pickMaterial = track(new THREE.MeshBasicMaterial({ visible: false }));
  const pickables = [];
  const pits = new Map();
  for (const pond of ponds) {
    const at = positions.get(pond.id);
    const half = PIT / 2 - WALL / 2;
    const { x, z } = at;

    bake(sideWall, wallMaterial, place(x - half, WALL_HEIGHT / 2, z));
    bake(sideWall, wallMaterial, place(x + half, WALL_HEIGHT / 2, z));
    bake(endWall, wallMaterial, place(x, WALL_HEIGHT / 2, z - half));
    bake(endWall, wallMaterial, place(x, WALL_HEIGHT / 2, z + half));
    bake(capSide, wallTopMaterial, place(x - half, WALL_HEIGHT + 0.03, z));
    bake(capSide, wallTopMaterial, place(x + half, WALL_HEIGHT + 0.03, z));
    bake(capEnd, wallTopMaterial, place(x, WALL_HEIGHT + 0.03, z - half));
    bake(capEnd, wallTopMaterial, place(x, WALL_HEIGHT + 0.03, z + half));
    bake(floor, floorMaterial, place(x, 0.1, z), { cast: false });
    const waterColor = pondWaterColor(pond);
    if (waterColor) {
      const tinted = tintedWater(waterColor);
      bake(tinted, waterMaterial, place(x, WALL_HEIGHT * 0.72, z, { rotateX: -Math.PI / 2 }), { cast: false });
      tinted.dispose();
    }

    // Sand drying bed on the outer side of each row, away from the shared header pipe.
    const bedZ = z + Math.sign(z - HEADER_Z) * (PIT / 2 + 0.35 + SAND_DEPTH / 2);
    const tintedSand = withColor(sand, bedTint(pond));
    bake(tintedSand, sandMaterial, place(x, 0.1, bedZ), { cast: false });
    tintedSand.dispose();
    if (pond.bed?.status === 'drying') {
      // Lies flat on the sand so it never hides behind a pit or its number marker.
      const label = new THREE.Mesh(bedLabelGeometry, track(new THREE.MeshBasicMaterial({ map: track(bedLabelTexture(`ตาก ${pond.bed.drying_days} วัน`)), transparent: true, depthWrite: false })));
      label.rotation.x = -Math.PI / 2;
      label.position.set(x, 0.17, bedZ);
      label.renderOrder = 9;
      scene.add(label);
    }

    // Branch pipe from the pit's header side to the shared header, with a valve on the rim.
    const towardHeader = Math.sign(HEADER_Z - z);
    const edge = towardHeader * (PIT / 2);
    const length = Math.abs(HEADER_Z - z) - PIT / 2;
    bake(branch, pipeMaterial, place(x, 0.32, z + edge + towardHeader * length / 2, { rotateX: Math.PI / 2, scaleY: length }));
    bake(valveBody, valveMaterial, place(x, WALL_HEIGHT + 0.24, z + edge - towardHeader * 0.1));

    // One invisible box per pit is all the pointer ever tests against.
    const hit = new THREE.Mesh(pickBox, pickMaterial);
    hit.position.set(x, (WALL_HEIGHT + 0.4) / 2, z);
    hit.userData.pondId = pond.id;
    scene.add(hit);
    pickables.push(hit);

    const outline = new THREE.LineSegments(outlineGeometry, outlineMaterial);
    outline.position.set(x, WALL_HEIGHT / 2, z);
    outline.visible = false;
    scene.add(outline);

    // Both marker faces are drawn up front so selecting a pit never paints a canvas.
    const textures = {
      idle: track(markerTexture(String(pond.number), COLORS.marker)),
      selected: track(markerTexture(String(pond.number), COLORS.markerSelected)),
    };
    const markerMaterial = track(new THREE.SpriteMaterial({ map: textures.idle, depthTest: false }));
    const marker = new THREE.Sprite(markerMaterial);
    marker.position.set(x, WALL_HEIGHT + 1.9, z);
    marker.scale.set(MARKER, MARKER, 1);
    marker.renderOrder = 10;
    marker.userData.pondId = pond.id;
    scene.add(marker);
    pickables.push(marker);

    pits.set(pond.id, { pond, outline, marker, markerMaterial, textures, at });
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

  // ----- Camera framing ------------------------------------------------------------
  const center = new THREE.Vector3(0, 0, (ROW_Z[1] + ROW_Z[2]) / 2);
  const fitDistance = () => {
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    return Math.max((halfWidth + 2.5) / Math.tan(hFov / 2), (yardDepth / 2 + 2) / Math.tan(vFov / 2)) * 0.93;
  };
  // Portrait screens look down the long axis instead, so the two rows run top to bottom.
  const portraitDistance = () => (halfWidth + 3) / Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * 0.92;
  const views = {
    home: () => camera.aspect < 0.9
      ? { target: center.clone(), position: center.clone().add(new THREE.Vector3(0.42, 1, 0).normalize().multiplyScalar(portraitDistance())) }
      : { target: center.clone(), position: center.clone().add(new THREE.Vector3(0, 0.82, 0.8).normalize().multiplyScalar(fitDistance())) },
    top: () => ({ target: center.clone(), position: center.clone().add(new THREE.Vector3(0, 1, 0.02).normalize().multiplyScalar(fitDistance() * 1.05)) }),
    pit: id => {
      const at = pits.get(id)?.at;
      if (!at) return null;
      const target = at.clone().setY(0.6);
      return { target, position: target.clone().add(new THREE.Vector3(5, 9.5, 12)) };
    },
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
      if (t >= 1) tween = null;
    }
    const moving = controls.update();
    renderer.render(scene, camera);
    if (tween || moving || now < keepAliveUntil) frame = requestAnimationFrame(tick);
  };
  const requestRender = (keepAlive = 0) => {
    keepAliveUntil = Math.max(keepAliveUntil, performance.now() + keepAlive);
    if (!frame && !disposed) frame = requestAnimationFrame(tick);
  };

  const flyTo = (view, duration = 650) => {
    if (!view) return;
    if (prefersReducedMotion() || duration === 0) {
      camera.position.copy(view.position);
      controls.target.copy(view.target);
      tween = null;
    } else {
      tween = { start: performance.now(), duration, fromPosition: camera.position.clone(), toPosition: view.position, fromTarget: controls.target.clone(), toTarget: view.target };
    }
    requestRender(300);
  };

  const resize = () => {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Until the visitor moves the camera, keep the yard framed to the panel's current size.
    if (!userMoved && selectedId === null && views) {
      const home = views.home();
      camera.position.copy(home.position);
      controls.target.copy(home.target);
    }
    requestRender();
  };

  // ----- Picking and hover --------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hoveredId = null;
  let downAt = null;
  const pick = event => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(pickables, false)[0]?.object.userData.pondId ?? null;
  };
  const setHover = (id, event) => {
    if (id !== hoveredId) {
      if (hoveredId !== null) pits.get(hoveredId)?.marker.scale.set(MARKER, MARKER, 1);
      hoveredId = id;
      if (id !== null) pits.get(id)?.marker.scale.set(MARKER * 1.25, MARKER * 1.25, 1);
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
  let selectedId = null;
  const api = {
    select(id, { focus = false } = {}) {
      if (tooltip) tooltip.hidden = true;
      if (selectedId !== null) {
        const previous = pits.get(selectedId);
        if (previous) {
          previous.outline.visible = false;
          previous.markerMaterial.map = previous.textures.idle;
        }
      }
      selectedId = pits.has(id) ? id : null;
      const current = pits.get(selectedId);
      if (current) {
        current.outline.visible = true;
        current.markerMaterial.map = current.textures.selected;
        if (focus) flyTo(views.pit(selectedId));
      }
      requestRender();
    },
    resetView() { userMoved = false; flyTo(views.home()); },
    topView() { flyTo(views.top()); },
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
  }

  resize();
  flyTo(views.home(), 0);
  if (selected !== null) api.select(selected);
  requestRender();
  return api;
}
