/**
 * src/components/pondScene.js
 * 3D site model of the septic fermentation-pit yard (31 pits), presented like an
 * architectural visualisation: a landscaped site base, reinforced-concrete pits with
 * real depth, pipework, catwalks, service roads, fence and planting
 * (see ./pond3d/site.js, pits.js, landscape.js; layout in ./pond3d/layout.js).
 *
 * Rendering: PBR materials with procedural textures, a warm sun with soft shadows
 * (shadow map drawn once, the site never moves), sky light plus an environment map, and
 * screen-space ambient occlusion (GTAO) for contact shading. Frames are drawn on demand.
 *
 * Camera: locked to a view from straight above (no orbit, pan or zoom). Clicking a pit flies
 * the camera down to it, framed beside the detail card; closing the card (or Escape, or a
 * click on empty ground) flies back up to the whole yard.
 *
 * Data: the pits come from the municipality's records (the ponds API); liquid colour and
 * height, sand-bed tint and the number plates all follow each pit's real status.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { pondWaterColor, plateLine, textOn, EMPTY_COLOR } from '../utils/pondColors.js';
import * as tex from './pond3d/textures.js';
import { BASE, YARD, CORE, PIT, BED, PITCH, RIM_Y, pitPositions } from './pond3d/layout.js';
import { buildSite } from './pond3d/site.js';
import { buildPits } from './pond3d/pits.js';
import { buildLandscape } from './pond3d/landscape.js';

const deg = THREE.MathUtils.degToRad;
/**
 * Camera angles: azimuth from the front (+z), elevation above the ground. Always from above;
 * a tall (portrait) panel turns the yard a quarter turn so the rows run down the screen.
 */
const VIEWS = {
  top: { az: 0, el: deg(89.6) },
  portrait: { az: deg(90), el: deg(89.6) },
};

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

/** Builder toolkit shared by the site, pit and landscape modules. */
function createKit(scene, renderer) {
  const disposables = [];
  const track = item => { disposables.push(item); return item; };
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const texture = (canvas, { repeat = 1, color = true } = {}) => {
    const map = track(new THREE.CanvasTexture(canvas));
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(...(Array.isArray(repeat) ? repeat : [repeat, repeat]));
    map.anisotropy = anisotropy;
    if (color) map.colorSpace = THREE.SRGBColorSpace;
    return map;
  };
  const material = options => track(new THREE.MeshStandardMaterial(options));
  const place = (x, y, z, { rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, s = 1 } = {}) => new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx * s, sy * s, sz * s),
  );
  /** Non-indexed copy with only position / normal / uv, so any parts can be merged. */
  const flatten = geometry => {
    const flat = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    for (const name of Object.keys(flat.attributes)) if (!['position', 'normal', 'uv'].includes(name)) flat.deleteAttribute(name);
    if (!flat.attributes.normal) flat.computeVertexNormals();
    if (!flat.attributes.uv) flat.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(flat.attributes.position.count * 2), 2));
    return flat;
  };
  const merge = parts => {
    const flat = parts.map(flatten);
    parts.forEach(part => part.dispose());
    const merged = track(mergeGeometries(flat));
    flat.forEach(part => part.dispose());
    return merged;
  };
  /** A cylinder between two points. */
  const rod = (a, b, r, segments = 10) => {
    const direction = b.clone().sub(a);
    const geometry = new THREE.CylinderGeometry(r, r, direction.length(), segments);
    geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize()));
    geometry.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    return geometry;
  };
  // One-off parts are baked into one merged mesh per material (the input geometry is consumed).
  const buckets = new Map();
  const bake = (geometry, bucketMaterial, matrix = null, { cast = true, receive = true, uv = 0 } = {}) => {
    const part = flatten(geometry);
    geometry.dispose();
    if (matrix) part.applyMatrix4(matrix);
    if (uv) {
      // World-space planar UVs: tiles line up across separate pieces of road, deck or lawn.
      const position = part.attributes.position;
      const uvs = part.attributes.uv;
      for (let i = 0; i < position.count; i++) uvs.setXY(i, position.getX(i) / uv, -position.getZ(i) / uv);
    }
    const key = `${bucketMaterial.uuid}:${cast}:${receive}`;
    if (!buckets.has(key)) buckets.set(key, { material: bucketMaterial, cast, receive, parts: [] });
    buckets.get(key).parts.push(part);
  };
  const WHITE = new THREE.Color(1, 1, 1);
  const instanced = (geometry, instanceMaterial, matrices, { colors = null, tint = false, cast = true, receive = true } = {}) => {
    const mesh = new THREE.InstancedMesh(geometry, instanceMaterial, Math.max(1, matrices.length));
    matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
    mesh.count = matrices.length;
    if (colors || tint) matrices.forEach((_, index) => mesh.setColorAt(index, colors?.[index] ?? WHITE));
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    mesh.computeBoundingSphere();
    track(mesh);
    scene.add(mesh);
    return mesh;
  };
  const flush = () => {
    for (const { material: bucketMaterial, cast, receive, parts } of buckets.values()) {
      const mesh = new THREE.Mesh(track(mergeGeometries(parts)), bucketMaterial);
      parts.forEach(part => part.dispose());
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      mesh.matrixAutoUpdate = false;
      scene.add(mesh);
    }
    buckets.clear();
  };
  return { scene, track, texture, material, place, flatten, merge, rod, bake, instanced, flush, dispose: () => disposables.forEach(item => item.dispose?.()) };
}

export function createPondScene(container, ponds, { selected = null, onSelect = () => {}, occluder = () => null, tooltip = null, describe = pond => pond.name } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!renderer.getContext()) throw new Error('WebGL unavailable');
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(pixelRatio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; // nothing moves: draw the shadow map once
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.domElement.classList.add('pond-canvas');
  container.prepend(renderer.domElement);
  const labels = new CSS2DRenderer();
  labels.domElement.className = 'pond-labels';
  container.prepend(labels.domElement);

  const scene = new THREE.Scene();
  const kit = createKit(scene, renderer);
  const { texture, material, track } = kit;
  const label = (className, html, position) => {
    const element = document.createElement('div');
    element.className = className;
    element.innerHTML = html;
    const object = new CSS2DObject(element);
    object.position.copy(position);
    scene.add(object);
    return { element, object };
  };

  // ----- Light: daylight sun, sky and an environment for reflections ----------------
  scene.background = texture(tex.skyCanvas(), { repeat: 1 });
  scene.background.wrapS = scene.background.wrapT = THREE.ClampToEdgeWrapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = track(pmrem.fromScene(room, 0.04).texture);
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.3;
  room.dispose?.();
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xe4ecf4, 0x8a8774, 0.55));
  const center = new THREE.Vector3((BASE.left + BASE.right) / 2, 0, 0);
  const sun = new THREE.DirectionalLight(0xfff0da, 3.0);
  sun.position.set(center.x - 34, 52, 30);
  sun.target.position.copy(center);
  sun.castShadow = true;
  const shadowSize = renderer.capabilities.maxTextureSize >= 8192 ? 4096 : 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(sun.shadow.camera, { left: -66, right: 66, top: 46, bottom: -46, near: 5, far: 180 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.035;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xdfe8f2, 0.35);
  fill.position.set(center.x + 40, 25, -30);
  scene.add(fill);

  // ----- Materials ---------------------------------------------------------------------
  const rough = texture(tex.roughnessCanvas(), { repeat: 3, color: false });
  const concrete = tex.concreteCanvas();
  const mats = {
    concrete: material({ color: 0xebe7de, map: texture(concrete), roughness: 0.9, roughnessMap: rough }),
    concreteDark: material({ color: 0xb9b3a8, map: texture(concrete), roughness: 0.95 }),
    coping: material({ color: 0xf4f1ea, map: texture(concrete, { repeat: 0.5 }), roughness: 0.78 }),
    pitWall: material({ color: 0xf0ece4, map: texture(tex.wallCanvas()), roughness: 0.9, roughnessMap: rough }),
    pitFloor: material({ color: 0x7f7567, map: texture(concrete), roughness: 1 }),
    stain: material({ color: 0xffffff, map: texture(tex.stainCanvas()), roughness: 0.95 }),
    liquid: material({ color: 0xffffff, map: texture(tex.sludgeCanvas()), normalMap: texture(tex.rippleCanvas(), { repeat: 2, color: false }), normalScale: new THREE.Vector2(0.2, 0.2), roughness: 0.22, metalness: 0, envMapIntensity: 1.1 }),
    sand: material({ color: 0xdcbb8a, map: texture(tex.sandCanvas()), roughness: 1 }),
    slab: material({ color: 0xf2eee6, map: texture(tex.slabCanvas()), roughness: 0.92, roughnessMap: rough }),
    asphalt: material({ color: 0xffffff, map: texture(tex.asphaltCanvas()), roughness: 0.88 }),
    grass: material({ color: 0xffffff, map: texture(tex.grassCanvas()), roughness: 1 }),
    soil: material({ color: 0xffffff, map: texture(tex.soilCanvas()), roughness: 1 }),
    grating: material({ color: 0xffffff, map: texture(tex.gratingCanvas()), metalness: 0.55, roughness: 0.5 }),
    steel: material({ color: 0xa4acb0, metalness: 0.75, roughness: 0.36 }),
    graphite: material({ color: 0x3b4144, metalness: 0.55, roughness: 0.45 }),
    rail: material({ color: 0xc1a14e, metalness: 0.3, roughness: 0.5 }),
    red: material({ color: 0xa63a2f, metalness: 0.2, roughness: 0.45 }),
    pvc: material({ color: 0x7f909a, roughness: 0.55 }),
    glass: material({ color: 0x2b3942, metalness: 0.8, roughness: 0.12, envMapIntensity: 1.3 }),
    render: material({ color: 0xeeebe4, map: texture(concrete, { repeat: 0.5 }), roughness: 0.85 }),
    roof: material({ color: 0x5a625f, metalness: 0.2, roughness: 0.65 }),
    white: material({ color: 0xf1f2ef, metalness: 0.1, roughness: 0.4 }),
    tank: material({ color: 0x9fb2a3, metalness: 0.35, roughness: 0.42 }),
    rubber: material({ color: 0x24272a, roughness: 0.85 }),
    paint: material({ color: 0xf1efe6, roughness: 0.7 }),
    lamp: material({ color: 0xd9dcda, metalness: 0.4, roughness: 0.35, emissive: 0xfff3d6, emissiveIntensity: 0.15 }),
    trunk: material({ color: 0x6b5338, roughness: 1 }),
    leaves: material({ color: 0xffffff, roughness: 0.92 }),
    dropShadow: track(new THREE.MeshBasicMaterial({ map: texture(tex.blobCanvas(), { repeat: 1 }), transparent: true, depthWrite: false })),
    fenceLine: track(new THREE.LineBasicMaterial({ color: 0x7d8487, transparent: true, opacity: 0.5 })),
  };
  kit.mats = mats;

  // ----- Model -------------------------------------------------------------------------
  const positions = pitPositions(ponds);
  buildSite(kit);
  const yard = buildPits(kit, ponds, positions);
  buildLandscape(kit);
  kit.flush();

  // Number plates (legend colours) and row labels.
  const plates = new Map();
  yard.pits.forEach((pit, index) => {
    const { pond } = pit;
    const fillColor = pondWaterColor(pond) || EMPTY_COLOR;
    const plate = label(`pond-plate pond-plate-${escapeHtml(pond.status)}`, `<b>${escapeHtml(pond.number)}</b><span>${escapeHtml(plateLine(pond))}</span>`, yard.plateAnchor(pit));
    plate.element.style.backgroundColor = fillColor;
    plate.element.style.color = textOn(fillColor);
    // Plates sit in the corridor between the rows, clear of the sand beds outside:
    // row 1's hang below its pits, row 2's stand above.
    plate.hangs = pit.side > 0;
    plate.element.classList.add(plate.hangs ? 'pond-plate-down' : 'pond-plate-up');
    plate.element.dataset.pondId = String(pond.id);
    plate.element.addEventListener('pointerenter', event => setHover(index, event));
    plate.element.addEventListener('pointerleave', () => setHover(null));
    plate.element.addEventListener('click', () => { api.select(pond.id); onSelect(pond.id); });
    plates.set(index, plate);
    // A bed with sludge drying on it shows how many days it has been drying, on the bed itself.
    if (pond.bed?.status === 'drying') {
      label('pond-bed-chip', `<span class="pond-bed-chip-word">ตาก</span> <b>${escapeHtml(pond.bed.drying_days)}</b> <span class="pond-bed-chip-word">วัน</span>`, yard.bedAnchor(pit));
    }
  });
  for (const row of [1, 2]) {
    const rowPits = yard.pits.filter(pit => pit.row === row);
    if (!rowPits.length) continue;
    const last = rowPits[rowPits.length - 1];
    label('pond-row-label', `แถว ${row}<small>บ่อ ${escapeHtml(rowPits[0].pond.number)}–${escapeHtml(last.pond.number)}</small>`, new THREE.Vector3((CORE.right + YARD.right) / 2, 0.4, last.z));
  }
  // Seen from above, plates point into the corridor; with the yard turned for a portrait
  // panel, the corridor runs down the middle and is narrow on a phone, so each plate
  // straddles its pit's edge (a little over the pit, mostly in the corridor).
  const orientPlates = portrait => plates.forEach(plate => {
    if (portrait) plate.object.center.set(plate.hangs ? 0.6 : 0.4, 0.5);
    else plate.object.center.set(0.5, plate.hangs ? -0.1 : 1.1);
  });


  // ----- Camera: locked overhead, flies down to a pit and back ----------------------------
  const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 900);
  const target = new THREE.Vector3();
  // The whole yard, fence to fence, with a strip of lawn around it.
  const yardBounds = [];
  for (const x of [YARD.left - 1.2, YARD.right + 1.2]) for (const z of [-YARD.half - 1.2, YARD.half + 1.2]) yardBounds.push(new THREE.Vector3(x, 0, z));
  // One pit up close: its neighbours' near halves, its catwalk and its sand bed.
  const focusBounds = pit => {
    const outer = pit.z - pit.side * (PIT / 2 + BED.gap + BED.depth + 0.5);
    const inner = pit.z + pit.side * (PIT / 2 + 2.4); // the plate hangs into the corridor
    const points = [];
    for (const x of [pit.x - PITCH * 1.25, pit.x + PITCH * 1.25]) for (const z of [outer, inner]) points.push(new THREE.Vector3(x, 0, z));
    return points;
  };
  const FULL = { x0: -1, x1: 1, y0: -1, y1: 1 };
  let aspect = 1;
  let portrait = null; // set on the first resize
  let focusIndex = null; // pit the camera is down at; null shows the whole yard

  const directionOf = ({ az, el }) => new THREE.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
  /**
   * Look-at point and distance that fit `points` into `frame` (a rectangle of the screen
   * in normalised device coordinates) for a camera looking along `view`. Iterative, so
   * perspective is accounted for; the look-at point stays on the ground.
   */
  const probe = new THREE.PerspectiveCamera();
  const fitView = (view, points, frame = FULL, margin = 0.96) => {
    const dir = directionOf(view);
    const look = points.reduce((sum, point) => sum.add(point), new THREE.Vector3()).divideScalar(points.length).setY(0);
    let radius = 150;
    Object.assign(probe, { fov: camera.fov, aspect, near: 0.5, far: 4000 });
    probe.updateProjectionMatrix();
    const tanV = Math.tan(deg(probe.fov / 2));
    const right = new THREE.Vector3();
    const up = new THREE.Vector3();
    const point = new THREE.Vector3();
    const frameX = (frame.x0 + frame.x1) / 2;
    const frameY = (frame.y0 + frame.y1) / 2;
    for (let pass = 0; pass < 6; pass++) {
      probe.position.copy(look).addScaledVector(dir, radius);
      probe.lookAt(look);
      probe.updateMatrixWorld();
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const corner of points) {
        point.copy(corner).project(probe);
        minX = Math.min(minX, point.x); maxX = Math.max(maxX, point.x);
        minY = Math.min(minY, point.y); maxY = Math.max(maxY, point.y);
      }
      right.setFromMatrixColumn(probe.matrixWorld, 0);
      up.setFromMatrixColumn(probe.matrixWorld, 1);
      // Move so the points' centre lands on the frame's centre.
      look.addScaledVector(right, ((minX + maxX) / 2 - frameX) * radius * tanV * aspect)
        .addScaledVector(up, ((minY + maxY) / 2 - frameY) * radius * tanV);
      const slide = look.y / dir.y; // back down the view ray to the ground plane
      look.addScaledVector(dir, -slide);
      radius += slide;
      radius *= Math.max((maxX - minX) / (frame.x1 - frame.x0), (maxY - minY) / (frame.y1 - frame.y0)) / margin;
    }
    return { target: look, radius };
  };
  /** The part of the stage the detail card leaves free, in normalised device coordinates. */
  const freeFrame = () => {
    const element = occluder();
    if (!element || element.hidden) return FULL;
    const stage = container.getBoundingClientRect();
    const card = element.getBoundingClientRect();
    if (!card.width || card.right <= stage.left || card.left >= stage.right || card.bottom <= stage.top || card.top >= stage.bottom) return FULL;
    const pad = 12;
    const regions = [
      { left: card.right + pad, right: stage.right - pad, top: stage.top + pad, bottom: stage.bottom - pad },
      { left: stage.left + pad, right: card.left - pad, top: stage.top + pad, bottom: stage.bottom - pad },
      { left: stage.left + pad, right: stage.right - pad, top: stage.top + pad, bottom: card.top - pad },
      { left: stage.left + pad, right: stage.right - pad, top: card.bottom + pad, bottom: stage.bottom - pad },
    ];
    const size = region => Math.min(region.right - region.left, region.bottom - region.top);
    const best = regions.reduce((a, b) => (size(b) > size(a) ? b : a));
    if (size(best) < 120) return FULL; // no useful room beside the card: use the whole stage
    const nx = x => ((x - stage.left) / stage.width) * 2 - 1;
    const ny = y => 1 - ((y - stage.top) / stage.height) * 2;
    return { x0: nx(best.left), x1: nx(best.right), y0: ny(best.bottom), y1: ny(best.top) };
  };
  const viewFor = () => {
    const view = VIEWS[portrait ? 'portrait' : 'top'];
    const pit = focusIndex === null ? null : yard.pits[focusIndex];
    const fit = pit ? fitView(view, focusBounds(pit), freeFrame(), 0.94) : fitView(view, yardBounds);
    return { ...fit, theta: view.az, phi: Math.PI / 2 - view.el };
  };
  const current = () => {
    const spherical = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target));
    return { target: target.clone(), radius: spherical.radius, theta: spherical.theta, phi: spherical.phi };
  };
  const apply = ({ target: look, radius, theta, phi }) => {
    target.copy(look);
    camera.position.copy(look).add(new THREE.Vector3().setFromSpherical(new THREE.Spherical(radius, phi, theta)));
    camera.lookAt(look);
  };

  // ----- Post-processing: ambient occlusion -----------------------------------------------
  let composer = null;
  let aoPass = null;
  try {
    if (renderer.capabilities.isWebGL2) {
      const renderTarget = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
      composer = new EffectComposer(renderer, renderTarget);
      composer.addPass(new RenderPass(scene, camera));
      aoPass = new GTAOPass(scene, camera, 1, 1);
      aoPass.updateGtaoMaterial({ radius: 1.1, distanceExponent: 1.4, thickness: 1.2, scale: 1.0, samples: 16 });
      aoPass.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 16 });
      aoPass.blendIntensity = 0.9;
      composer.addPass(aoPass);
      composer.addPass(new OutputPass());
    }
  } catch {
    composer?.dispose?.();
    composer = null;
    aoPass = null;
  }

  // ----- On-demand render loop ------------------------------------------------------------
  let frame = 0;
  let disposed = false;
  let keepAliveUntil = 0;
  let tween = null;
  let compact = false;
  let tight = false;
  const COMPACT_BELOW = 62; // px between neighbouring pits
  const TIGHT_BELOW = 84; // below this the bed chips drop the word "ตาก" to stay within their beds
  const spacingA = new THREE.Vector3();
  const spacingB = new THREE.Vector3();
  const pitSpacingOnScreen = () => {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    spacingA.copy(target).setY(RIM_Y).project(camera);
    spacingB.copy(target).setY(RIM_Y).add(new THREE.Vector3(PITCH, 0, 0)).project(camera);
    return Math.hypot((spacingB.x - spacingA.x) * width / 2, (spacingB.y - spacingA.y) * height / 2);
  };
  const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const shortestAngle = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from));

  const tick = now => {
    frame = 0;
    if (disposed) return;
    if (!container.isConnected) { dispose(); return; }
    if (tween) {
      const t = Math.min(1, (now - tween.start) / tween.duration);
      const k = easeInOut(t);
      apply({
        target: tween.from.target.clone().lerp(tween.to.target, k),
        radius: Math.exp(THREE.MathUtils.lerp(Math.log(tween.from.radius), Math.log(tween.to.radius), k)),
        theta: THREE.MathUtils.lerp(tween.from.theta, tween.to.theta, k),
        phi: THREE.MathUtils.lerp(tween.from.phi, tween.to.phi, k),
      });
      if (t >= 1) tween = null;
    }
    // Plates shrink to the pit number when pits are small on screen, so neighbours never overlap.
    const spacing = pitSpacingOnScreen();
    if ((spacing < COMPACT_BELOW) !== compact) {
      compact = spacing < COMPACT_BELOW;
      labels.domElement.classList.toggle('is-compact', compact);
    }
    if ((spacing < TIGHT_BELOW) !== tight) {
      tight = spacing < TIGHT_BELOW;
      labels.domElement.classList.toggle('is-tight', tight);
    }
    if (composer) composer.render(); else renderer.render(scene, camera);
    labels.render(scene, camera);
    if (tween || now < keepAliveUntil) frame = requestAnimationFrame(tick);
  };
  const requestRender = (keepAlive = 0) => {
    keepAliveUntil = Math.max(keepAliveUntil, performance.now() + keepAlive);
    if (!frame && !disposed) frame = requestAnimationFrame(tick);
  };

  const flyTo = (to, duration = 900) => {
    if (prefersReducedMotion() || duration === 0) {
      tween = null;
      apply(to);
    } else {
      const from = current();
      tween = { start: performance.now(), duration, from, to: { ...to, theta: shortestAngle(from.theta, to.theta) } };
    }
    requestRender(200);
  };

  const resize = () => {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    renderer.setSize(width, height, false);
    labels.setSize(width, height);
    composer?.setPixelRatio(pixelRatio);
    composer?.setSize(width, height);
    aspect = width / height;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    if ((aspect < 0.9) !== portrait) {
      portrait = aspect < 0.9;
      orientPlates(portrait);
    }
    // Keep whatever is shown (the yard or one pit) framed to the panel's new size.
    const view = viewFor();
    if (tween) tween.to = { ...view, theta: shortestAngle(tween.from.theta, view.theta) };
    else apply(view);
    requestRender();
  };

  // ----- Hover and picking ----------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hovered = null;
  let selectedIndex = null;
  let downAt = null;
  const pick = event => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObject(yard.pickMesh, false)[0];
    return hit ? hit.instanceId : null;
  };
  function setHover(index, event) {
    if (index !== hovered) {
      if (hovered !== null) plates.get(hovered)?.element.classList.remove('is-hover');
      hovered = index;
      if (index !== null) plates.get(index)?.element.classList.add('is-hover');
      yard.setHover(index);
      renderer.domElement.style.cursor = index === null ? '' : 'pointer';
      requestRender();
    }
    if (!tooltip) return;
    if (index === null || !event) { tooltip.hidden = true; return; }
    const rect = container.getBoundingClientRect();
    tooltip.textContent = describe(yard.pits[index].pond);
    tooltip.hidden = false;
    tooltip.style.left = `${Math.min(rect.width - 12, event.clientX - rect.left + 14)}px`;
    tooltip.style.top = `${Math.max(8, event.clientY - rect.top - 36)}px`;
  }
  let pendingMove = null;
  let hoverFrame = 0;
  const onPointerMove = event => {
    pendingMove = event;
    if (hoverFrame) return;
    hoverFrame = requestAnimationFrame(() => {
      hoverFrame = 0;
      if (!disposed && pendingMove) setHover(pick(pendingMove), pendingMove);
    });
  };
  const onPointerLeave = () => setHover(null);
  const onPointerDown = event => { downAt = { x: event.clientX, y: event.clientY }; };
  const back = () => { api.select(null); onSelect(null); };
  const onPointerUp = event => {
    const start = downAt;
    downAt = null;
    if (!start || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8 || event.button !== 0) return;
    const index = pick(event);
    if (index !== null) { api.select(yard.pits[index].pond.id); onSelect(yard.pits[index].pond.id); }
    else if (focusIndex !== null) back(); // a click on open ground goes back up to the yard
  };
  const onKeyDown = event => {
    if (event.key !== 'Escape' || focusIndex === null || event.defaultPrevented) return;
    if (event.target.closest?.('input, textarea, select, [contenteditable="true"], dialog')) return;
    back();
  };
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerleave', onPointerLeave);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  document.addEventListener('keydown', onKeyDown);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const detachWatcher = new MutationObserver(() => { if (!container.isConnected) dispose(); });
  detachWatcher.observe(document.body, { childList: true, subtree: true });

  // ----- Public API ------------------------------------------------------------------------
  let focusFrame = 0;
  const highlight = id => {
    if (tooltip) tooltip.hidden = true;
    if (selectedIndex !== null) plates.get(selectedIndex)?.element.classList.remove('is-selected');
    const index = yard.indexOf(id);
    selectedIndex = index >= 0 ? index : null;
    if (selectedIndex !== null) plates.get(selectedIndex)?.element.classList.add('is-selected');
    yard.setSelected(selectedIndex);
    focusIndex = selectedIndex;
  };
  const api = {
    /** Select a pit and fly down to it; null flies back up to the whole yard. */
    select(id) {
      highlight(id);
      // Wait a frame: the page shows (or hides) the detail card first, and the camera
      // frames the pit in the room the card leaves.
      if (focusFrame) cancelAnimationFrame(focusFrame);
      focusFrame = requestAnimationFrame(() => {
        focusFrame = 0;
        if (!disposed) flyTo(viewFor());
      });
      requestRender();
    },
    stats() { return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, pits: yard.pits.length, ao: Boolean(aoPass), focus: focusIndex }; },
    dispose,
  };

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    if (hoverFrame) cancelAnimationFrame(hoverFrame);
    if (focusFrame) cancelAnimationFrame(focusFrame);
    resizeObserver.disconnect();
    detachWatcher.disconnect();
    renderer.domElement.removeEventListener('pointermove', onPointerMove);
    renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    renderer.domElement.removeEventListener('pointerup', onPointerUp);
    document.removeEventListener('keydown', onKeyDown);
    aoPass?.dispose?.();
    composer?.dispose();
    kit.dispose();
    renderer.dispose();
    renderer.forceContextLoss?.();
    renderer.domElement.remove();
    labels.domElement.remove();
  }

  // Opened with a pit already selected (e.g. after saving from its card): start down at it.
  if (selected !== null) highlight(selected);
  resize();
  requestRender();
  return api;
}
