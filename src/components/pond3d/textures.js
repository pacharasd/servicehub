/**
 * src/components/pond3d/textures.js
 * Procedural surface textures for the pit-yard model, drawn once on small canvases
 * (no image files to download). Every texture is seeded, so the site looks the same
 * on every visit, and tiles without seams where it repeats.
 */
export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas(width, height, paint) {
  const element = document.createElement('canvas');
  element.width = width;
  element.height = height;
  const ctx = element.getContext('2d');
  if (ctx) paint(ctx, width, height);
  return element;
}

/** Base colour, soft blotches and fine grain; blotches wrap so the texture tiles. */
function grain(ctx, w, h, { base, blotches = [], dots = [], seed = 1, density = 0.3 }) {
  const rand = seeded(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  for (const [color, count, radius] of blotches) {
    for (let i = 0; i < count; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = radius * (0.5 + rand());
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        g.addColorStop(0, color);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
      }
    }
  }
  const total = Math.round(w * h * density);
  for (let i = 0; i < total; i++) {
    ctx.fillStyle = dots[Math.floor(rand() * dots.length)];
    ctx.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 1, 1);
  }
}

const CONCRETE = {
  base: '#cdc8be', seed: 7, density: 0.35,
  blotches: [['rgba(98,90,76,0.10)', 16, 40], ['rgba(255,251,242,0.18)', 12, 30], ['rgba(72,66,56,0.08)', 6, 80]],
  dots: ['rgba(70,64,56,0.25)', 'rgba(255,255,255,0.45)', 'rgba(120,112,100,0.18)'],
};

/** Warm grey concrete. */
export const concreteCanvas = () => canvas(256, 256, (ctx, w, h) => grain(ctx, w, h, CONCRETE));

/** Poured yard slab: concrete with a saw-cut joint on two edges, so tiles read as 4 m bays. */
export const slabCanvas = () => canvas(256, 256, (ctx, w, h) => {
  grain(ctx, w, h, { ...CONCRETE, seed: 31 });
  ctx.fillStyle = 'rgba(78,72,62,0.5)';
  ctx.fillRect(0, 0, w, 2);
  ctx.fillRect(0, 0, 2, h);
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.fillRect(0, 2, w, 1);
  ctx.fillRect(2, 0, 1, h);
});

/**
 * One face of a pit wall: board-formed concrete with panel joints and tie holes,
 * rain streaks running down from the coping and grime collecting at the foot.
 */
export const wallCanvas = () => canvas(512, 256, (ctx, w, h) => {
  grain(ctx, w, h, { ...CONCRETE, base: '#d6d1c6', seed: 13, density: 0.3 });
  ctx.strokeStyle = 'rgba(92,86,76,0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const x of [w / 3, (2 * w) / 3]) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
  ctx.stroke();
  for (const cx of [w / 6, w / 2, (5 * w) / 6]) for (const cy of [h / 4, (3 * h) / 4]) {
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath(); ctx.arc(cx + 0.8, cy + 0.8, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(60,56,50,0.55)';
    ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  const rand = seeded(19);
  for (let i = 0; i < 46; i++) {
    const x = rand() * w;
    const length = 20 + rand() * 130;
    const g = ctx.createLinearGradient(0, 0, 0, length);
    g.addColorStop(0, `rgba(84,78,66,${0.08 + rand() * 0.12})`);
    g.addColorStop(1, 'rgba(84,78,66,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 1 + rand() * 2.5, length);
  }
  const grime = ctx.createLinearGradient(0, h * 0.6, 0, h);
  grime.addColorStop(0, 'rgba(84,74,58,0)');
  grime.addColorStop(1, 'rgba(84,74,58,0.34)');
  ctx.fillStyle = grime;
  ctx.fillRect(0, h * 0.6, w, h * 0.4);
  const lip = ctx.createLinearGradient(0, 0, 0, h * 0.06);
  lip.addColorStop(0, 'rgba(255,255,255,0.25)');
  lip.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = lip;
  ctx.fillRect(0, 0, w, h * 0.06);
});

/** Inside face of a pit wall (top of the canvas = top of the wall): clean above a dark tide mark, stained below. */
export const stainCanvas = () => canvas(128, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#cbc4b6');
  g.addColorStop(0.17, '#bcb3a2');
  g.addColorStop(0.235, '#8a7d68');
  g.addColorStop(0.25, '#54483a');
  g.addColorStop(0.27, '#6f624f');
  g.addColorStop(0.5, '#62574a');
  g.addColorStop(1, '#463e34');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const rand = seeded(29);
  for (let i = 0; i < 26; i++) {
    const x = rand() * w;
    const length = 10 + rand() * 50;
    const drip = ctx.createLinearGradient(0, h * 0.25, 0, h * 0.25 + length);
    drip.addColorStop(0, 'rgba(50,42,32,0.35)');
    drip.addColorStop(1, 'rgba(50,42,32,0)');
    ctx.fillStyle = drip;
    ctx.fillRect(x, h * 0.25, 1 + rand() * 2, length);
  }
  for (let i = 0; i < w * h * 0.25; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(30,26,20,0.14)';
    ctx.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 1, 1);
  }
});

export const asphaltCanvas = () => canvas(256, 256, (ctx, w, h) => grain(ctx, w, h, {
  base: '#5b5e60', seed: 41, density: 0.55,
  blotches: [['rgba(30,32,34,0.18)', 14, 40], ['rgba(150,150,146,0.10)', 10, 30]],
  dots: ['#6f7274', '#45484a', '#838688', '#3a3c3e'],
}));

export const grassCanvas = () => canvas(256, 256, (ctx, w, h) => grain(ctx, w, h, {
  base: '#7d985a', seed: 3, density: 0.7,
  blotches: [['rgba(70,98,46,0.35)', 18, 36], ['rgba(168,176,108,0.26)', 12, 30], ['rgba(58,82,40,0.25)', 8, 60]],
  dots: ['#6a8a48', '#93ad6d', '#5a7a3f', '#a3b878', '#7a9655'],
}));

/** Raked sand with shovel furrows. */
export const sandCanvas = () => canvas(256, 256, (ctx, w, h) => {
  grain(ctx, w, h, {
    base: '#f7ecd6', seed: 21, density: 0.5,
    blotches: [['rgba(160,118,62,0.14)', 18, 26], ['rgba(255,250,236,0.3)', 12, 22]],
    dots: ['rgba(130,92,44,0.28)', 'rgba(255,255,255,0.55)', 'rgba(170,128,76,0.2)'],
  });
  const rand = seeded(77);
  for (let i = 0; i < 26; i++) {
    const x = rand() * w;
    const y = rand() * h;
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

/** Mottled scum on the liquid; multiplied by each pit's status colour. */
export const sludgeCanvas = () => canvas(128, 128, (ctx, w, h) => grain(ctx, w, h, {
  base: '#ffffff', seed: 11, density: 0.25,
  blotches: [['rgba(60,45,25,0.16)', 10, 20], ['rgba(255,255,255,0.12)', 6, 16]],
  dots: ['rgba(70,55,35,0.14)', 'rgba(40,30,20,0.08)'],
}));

/** Tileable ripple normal map (sum of whole-period sine waves). */
export const rippleCanvas = () => canvas(128, 128, (ctx, w, h) => {
  const waves = [[3, 1, 0.9, 0.3], [-2, 3, 0.6, 1.7], [5, -2, 0.35, 2.4], [1, 6, 0.25, 0.8]];
  const image = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let dx = 0;
      let dy = 0;
      for (const [kx, ky, amp, phase] of waves) {
        const slope = amp * Math.cos((2 * Math.PI * (kx * x + ky * y)) / w + phase) * 0.18;
        dx += slope * kx;
        dy += slope * ky;
      }
      const length = Math.hypot(dx, dy, 1);
      const i = (y * w + x) * 4;
      image.data[i] = ((-dx / length) * 0.5 + 0.5) * 255;
      image.data[i + 1] = ((-dy / length) * 0.5 + 0.5) * 255;
      image.data[i + 2] = ((1 / length) * 0.5 + 0.5) * 255;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
});

/** Steel bar grating (catwalk decks, stair treads, trench-drain covers). */
export const gratingCanvas = () => canvas(64, 64, (ctx, w, h) => {
  ctx.fillStyle = '#2c3134';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#7d868a';
  for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 2);
  ctx.fillStyle = '#5d666a';
  for (let x = 0; x < w; x += 16) ctx.fillRect(x, 0, 1.5, h);
});

/** Earth strata for the cut sides of the site base. */
export const soilCanvas = () => canvas(64, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#5a4a37');
  g.addColorStop(0.12, '#6e5a42');
  g.addColorStop(0.14, '#8a7458');
  g.addColorStop(0.45, '#7b664c');
  g.addColorStop(0.47, '#93806a');
  g.addColorStop(0.75, '#86725b');
  g.addColorStop(1, '#6c5a46');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const rand = seeded(53);
  for (let i = 0; i < w * h * 0.4; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,240,220,0.10)' : 'rgba(40,30,20,0.16)';
    ctx.fillRect(Math.floor(rand() * w), Math.floor(rand() * h), 1, 1);
  }
});

/** Grey-scale variation that breaks up uniform roughness. */
export const roughnessCanvas = () => canvas(128, 128, (ctx, w, h) => grain(ctx, w, h, {
  base: '#e8e8e8', seed: 61, density: 0.5,
  blotches: [['rgba(120,120,120,0.25)', 14, 22], ['rgba(255,255,255,0.3)', 10, 18]],
  dots: ['#cfcfcf', '#f8f8f8', '#bdbdbd'],
}));

/** Soft sky behind the model. */
export const skyCanvas = () => canvas(4, 512, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#d5e0e4');
  g.addColorStop(0.55, '#eaeeec');
  g.addColorStop(1, '#f3f1ec');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});

/** Soft round shadow (drop shadow of the site base). */
export const blobCanvas = () => canvas(128, 128, (ctx, w, h) => {
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(30,34,30,0.42)');
  g.addColorStop(0.6, 'rgba(30,34,30,0.22)');
  g.addColorStop(1, 'rgba(30,34,30,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});

/** Project sign at the gate. */
export const signCanvas = (title, subtitle) => canvas(1024, 288, (ctx, w, h) => {
  ctx.fillStyle = '#1f4a3f';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#c9a54a';
  ctx.lineWidth = 5;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const font = '"IBM Plex Sans Thai", "Sarabun", "Leelawadee UI", sans-serif';
  ctx.font = `700 84px ${font}`;
  ctx.fillText(title, w / 2, h * 0.42);
  ctx.font = `400 40px ${font}`;
  ctx.fillStyle = '#e6dcc0';
  ctx.fillText(subtitle, w / 2, h * 0.74);
});
