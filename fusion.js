let xbr4xFn = null;
import("https://cdn.jsdelivr.net/npm/xbr-js/+esm")
  .then((mod) => {
    xbr4xFn = mod.xbr4x || null;
  })
  .catch(() => {
    xbr4xFn = null;
  });

const HOME_3D_URL = (id) =>
  `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/home/${id}.png`;

const ARTWORK_URL = (id) =>
  `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/official-artwork/${id}.png`;

const IF_CUSTOM_RAW = (headIfId, bodyIfId) =>
  `https://ifd-spaces.sfo2.cdn.digitaloceanspaces.com/custom/${headIfId}.${bodyIfId}.png`;

const IF_CUSTOM_CORS = (headIfId, bodyIfId) =>
  `https://wsrv.nl/?url=ifd-spaces.sfo2.cdn.digitaloceanspaces.com/custom/${headIfId}.${bodyIfId}.png`;

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#fff" stroke="#1b2432" stroke-width="6"/><path d="M8 60 A52 52 0 0 1 112 60 Z" fill="#e3350d" stroke="#1b2432" stroke-width="6"/><line x1="8" y1="60" x2="112" y2="60" stroke="#1b2432" stroke-width="6"/><circle cx="60" cy="60" r="14" fill="#fff" stroke="#1b2432" stroke-width="6"/></svg>`
  );

// `ifId` maps National Dex IDs to Pokémon Infinite Fusion internal dex IDs where Gen 3+ differs
const STARTER_POKEMON = [
  { id: 25, ifId: 25, name: "pikachu", types: ["electric"], stats: { hp: 35, atk: 55, def: 40, spd: 90 } },
  { id: 6, ifId: 6, name: "charizard", types: ["fire", "flying"], stats: { hp: 78, atk: 84, def: 78, spd: 100 } },
  { id: 1, ifId: 1, name: "bulbasaur", types: ["grass", "poison"], stats: { hp: 45, atk: 49, def: 49, spd: 45 } },
  { id: 7, ifId: 7, name: "squirtle", types: ["water"], stats: { hp: 44, atk: 48, def: 65, spd: 43 } },
  { id: 133, ifId: 133, name: "eevee", types: ["normal"], stats: { hp: 55, atk: 55, def: 50, spd: 55 } },
  { id: 94, ifId: 94, name: "gengar", types: ["ghost", "poison"], stats: { hp: 60, atk: 65, def: 60, spd: 110 } },
  { id: 448, ifId: 296, name: "lucario", types: ["fighting", "steel"], stats: { hp: 70, atk: 110, def: 70, spd: 90 } },
  { id: 143, ifId: 143, name: "snorlax", types: ["normal"], stats: { hp: 160, atk: 110, def: 65, spd: 30 } },
  { id: 150, ifId: 150, name: "mewtwo", types: ["psychic"], stats: { hp: 106, atk: 110, def: 90, spd: 130 } },
  { id: 282, ifId: 287, name: "gardevoir", types: ["psychic", "fairy"], stats: { hp: 68, atk: 65, def: 65, spd: 80 } },
  { id: 130, ifId: 130, name: "gyarados", types: ["water", "flying"], stats: { hp: 95, atk: 125, def: 79, spd: 81 } },
  { id: 149, ifId: 149, name: "dragonite", types: ["dragon", "flying"], stats: { hp: 91, atk: 134, def: 95, spd: 80 } },
  { id: 384, ifId: 342, name: "rayquaza", types: ["dragon", "flying"], stats: { hp: 105, atk: 150, def: 90, spd: 95 } },
  { id: 658, ifId: 487, name: "greninja", types: ["water", "dark"], stats: { hp: 72, atk: 95, def: 67, spd: 122 } },
  { id: 700, ifId: 339, name: "sylveon", types: ["fairy"], stats: { hp: 95, atk: 65, def: 65, spd: 60 } },
  { id: 197, ifId: 197, name: "umbreon", types: ["dark"], stats: { hp: 95, atk: 65, def: 110, spd: 65 } },
];

const FUSION_PALETTES = [
  { id: "auto", label: "Auto (Natural + 3rd Power)", targetHue: null, satBoost: 1.08, glow: "#fde047", accent: "#38bdf8", bonusType: null },
  { id: "gold", label: "⚡ Electric Gold", targetHue: 48, satBoost: 1.24, glow: "#fde047", accent: "#f59e0b", bonusType: "electric" },
  { id: "crimson", label: "🔥 Inferno Red", targetHue: 6, satBoost: 1.22, glow: "#fb923c", accent: "#ef4444", bonusType: "fire" },
  { id: "violet", label: "👻 Shadow Violet", targetHue: 272, satBoost: 1.16, glow: "#c084fc", accent: "#8b5cf6", bonusType: "ghost" },
  { id: "aqua", label: "💧 Cyber Aqua", targetHue: 196, satBoost: 1.2, glow: "#67e8f9", accent: "#0ea5e9", bonusType: "water" },
  { id: "emerald", label: "🌿 Emerald Venom", targetHue: 145, satBoost: 1.18, glow: "#6ee7b7", accent: "#10b981", bonusType: "grass" },
  { id: "cosmic", label: "🔮 Cosmic Rose", targetHue: 324, satBoost: 1.18, glow: "#f472b6", accent: "#ec4899", bonusType: "psychic" },
  { id: "obsidian", label: "🌙 Obsidian Dark", targetHue: 222, satBoost: 0.45, glow: "#38bdf8", accent: "#475569", bonusType: "dark" },
];

const TYPE_PALETTE_MAP = {
  electric: "gold", fire: "crimson", ghost: "violet", water: "aqua",
  ice: "aqua", grass: "emerald", bug: "emerald", poison: "violet",
  psychic: "cosmic", fairy: "cosmic", dark: "obsidian", steel: "obsidian",
  dragon: "aqua", fighting: "crimson", flying: "aqua", normal: "gold",
};

const MOVE_PREFIX = {
  electric: "Volt", fire: "Blaze", water: "Hydro", grass: "Solar",
  psychic: "Cosmic", ghost: "Shadow", dragon: "Draco", fairy: "Starlight",
  fighting: "Aura", dark: "Night", steel: "Iron", flying: "Sky",
  poison: "Venom", normal: "Hyper", ice: "Frost", ground: "Terra",
  rock: "Meteor", bug: "Swarm",
};

const MOVE_SUFFIX = ["Burst", "Cyclone", "Strike", "Nova", "Tempest", "Fusion", "Cannon", "Pulse"];

const ABILITY_EFFECTS = {
  electric: "Surges with high-voltage speed (+30% Speed)",
  fire: "Ignites all attacks with blazing solar flames",
  water: "Regenerates HP inside surging tidal energy",
  grass: "Absorbs sunlight to empower every strike",
  psychic: "Reads rival moves with telekinetic barriers",
  ghost: "Phases through attacks from shadow realms",
  dragon: "Channels ancient dragon-force multipliers",
  fairy: "Bends starlight to shield against dark strikes",
  fighting: "Focuses aura power for critical strikes",
  dark: "Pierces armor under midnight energy",
  steel: "Reinforces crystal armor plating",
  flying: "Commands sky currents for high evasion",
};

const STORAGE_KEYS = {
  theme: "pw_theme_v1",
  team: "pw_dream_team_v1",
  vault: "pw_fusion_vault_v4",
};

const state = {
  slots: [null, null, null],
  activeSlot: 0,
  selectedColor: "auto",
  isFusing: false,
  currentFusion: null,
  viewMode: "hd",
  rawPixelUrl: null,
  vault: loadJSON(STORAGE_KEYS.vault, []),
};

const imageCache = new Map();

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveVault() {
  localStorage.setItem(STORAGE_KEYS.vault, JSON.stringify(state.vault));
}

function renderTypeBadges(types) {
  return types.map((t) => `<span class="type-badge type-${t}">${t}</span>`).join("");
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ---------------- Theme & Glass Ripples ---------------- */
function initTheme() {
  if (localStorage.getItem(STORAGE_KEYS.theme) === "dark") {
    document.body.classList.add("dark");
  }
  const updateIcon = () => {
    document.getElementById("theme-icon").textContent = document.body.classList.contains("dark")
      ? "☀️"
      : "🌙";
  };
  updateIcon();

  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      STORAGE_KEYS.theme,
      document.body.classList.contains("dark") ? "dark" : "light"
    );
    updateIcon();
  });
}

function initGlassEffects() {
  document.addEventListener("click", (e) => {
    const target = e.target.closest(".btn, .ingredient-slot, .color-swatch, .mode-pill");
    if (!target || target.disabled) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 620);
  });
}

/* ---------------- Color Math ---------------- */
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return [h * 360, s, l];
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [
    Math.round(hue2rgb(h + 1 / 3) * 255),
    Math.round(hue2rgb(h) * 255),
    Math.round(hue2rgb(h - 1 / 3) * 255),
  ];
}

function resolvePalette(colorId, parents) {
  if (colorId !== "auto") {
    return FUSION_PALETTES.find((c) => c.id === colorId) || FUSION_PALETTES[1];
  }
  // If 3rd Pokémon is chosen in Auto mode, blend its type color subtly!
  if (parents[2]) {
    const mappedId = TYPE_PALETTE_MAP[parents[2].types[0]] || "gold";
    const thirdPal = FUSION_PALETTES.find((c) => c.id === mappedId) || FUSION_PALETTES[1];
    return {
      ...thirdPal,
      id: "auto-3rd",
      label: `Auto (${capitalize(parents[2].name)} Aura)`,
      bonusType: null,
    };
  }
  const primaryPalId = TYPE_PALETTE_MAP[parents[0].types[0]] || "gold";
  const p = FUSION_PALETTES.find((c) => c.id === primaryPalId) || FUSION_PALETTES[0];
  return { ...FUSION_PALETTES[0], glow: p.glow, accent: p.accent };
}

/* ---------------- Image Loaders (CORS=*) ---------------- */
function loadCorsImage(url) {
  if (imageCache.has(url)) return Promise.resolve(imageCache.get(url));
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imageCache.set(url, img);
      resolve(img);
    };
    img.onerror = reject;
    img.src = url;
  });
}

async function loadBestPixelFusionSprite(head, body) {
  const hId = head.ifId || head.id;
  const bId = body.ifId || body.id;
  try {
    const img = await loadCorsImage(IF_CUSTOM_CORS(hId, bId));
    return { img, rawUrl: IF_CUSTOM_RAW(hId, bId), isSwapped: false };
  } catch {
    try {
      const img = await loadCorsImage(IF_CUSTOM_CORS(bId, hId));
      return { img, rawUrl: IF_CUSTOM_RAW(bId, hId), isSwapped: true };
    } catch {
      return null;
    }
  }
}

/* ---------------- HD Pixel-to-Realistic Enhancement Pipeline ---------------- */
function downsampleToPixelGrid(img, gridSize = 96) {
  const c = document.createElement("canvas");
  c.width = gridSize;
  c.height = gridSize;
  const ctx = c.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0, gridSize, gridSize);
  return ctx.getImageData(0, 0, gridSize, gridSize);
}

function runXbr4xUpscale(srcImageData) {
  const { width, height, data } = srcImageData;
  if (typeof xbr4xFn === "function") {
    const u32 = new Uint32Array(data.buffer.slice(0));
    const out32 = xbr4xFn(u32, width, height, { blendColors: true, scaleAlpha: true });
    return new ImageData(new Uint8ClampedArray(out32.buffer), width * 4, height * 4);
  }
  // Fallback smooth upscale if CDN module failed to load
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  c.getContext("2d").putImageData(srcImageData, 0, 0);

  const dst = document.createElement("canvas");
  dst.width = width * 4;
  dst.height = height * 4;
  const dctx = dst.getContext("2d");
  dctx.imageSmoothingEnabled = true;
  dctx.imageSmoothingQuality = "high";
  dctx.drawImage(c, 0, 0, dst.width, dst.height);
  return dctx.getImageData(0, 0, dst.width, dst.height);
}

// Edge-preserving painterly bilateral smooth + 3D studio lighting + optional color transfer
function applyRealisticEnhancement(imageData, palette) {
  const w = imageData.width;
  const h = imageData.height;
  const src = imageData.data;
  const out = new Uint8ClampedArray(src.length);

  // Pass 1: Edge-preserving painterly smoothing (melts flat pixel bands into 3D-like gradients)
  const colorSigmaSq = 2 * 44 * 44;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const a0 = src[idx + 3];
      if (a0 < 14) {
        out[idx + 3] = 0;
        continue;
      }

      const r0 = src[idx], g0 = src[idx + 1], b0 = src[idx + 2];
      const lum0 = 0.299 * r0 + 0.587 * g0 + 0.114 * b0;

      // Preserve crisp dark ink outlines
      if (lum0 < 42) {
        out[idx] = r0;
        out[idx + 1] = g0;
        out[idx + 2] = b0;
        out[idx + 3] = a0;
        continue;
      }

      let sumR = 0, sumG = 0, sumB = 0, sumW = 0;
      for (let dy = -2; dy <= 2; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= h) continue;
        for (let dx = -2; dx <= 2; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= w) continue;
          const nIdx = (ny * w + nx) * 4;
          if (src[nIdx + 3] < 20) continue;

          const dr = src[nIdx] - r0;
          const dg = src[nIdx + 1] - g0;
          const db = src[nIdx + 2] - b0;
          const colorDistSq = dr * dr + dg * dg + db * db;
          const spatialW = dx === 0 && dy === 0 ? 1.4 : 1.0 / (1 + dx * dx + dy * dy);
          const weight = spatialW * Math.exp(-colorDistSq / colorSigmaSq);

          sumR += src[nIdx] * weight;
          sumG += src[nIdx + 1] * weight;
          sumB += src[nIdx + 2] * weight;
          sumW += weight;
        }
      }

      out[idx] = Math.round(sumR / sumW);
      out[idx + 1] = Math.round(sumG / sumW);
      out[idx + 2] = Math.round(sumB / sumW);
      out[idx + 3] = a0;
    }
  }

  // Pass 2: 3D directional studio key-light / rim shading + unified color shift
  const lit = new Uint8ClampedArray(out);
  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const idx = (y * w + x) * 4;
      if (out[idx + 3] < 24) continue;

      let r = out[idx], g = out[idx + 1], b = out[idx + 2];
      const [hue, sat, lum] = rgbToHsl(r, g, b);

      // Estimate surface normal from alpha & luminance towards top-left (-1, -1)
      const aTL = out[((y - 2) * w + (x - 2)) * 4 + 3];
      const aBR = out[((y + 2) * w + (x + 2)) * 4 + 3];
      const edgeRim = (aBR - aTL) / 255; // >0 on top-left lit edge, <0 on shadow edge

      // Subtle 3D shading boost (keep deep outlines untouched)
      let adjLum = lum;
      if (lum > 0.14 && lum < 0.92) {
        adjLum = Math.min(0.95, Math.max(0.12, lum + edgeRim * 0.085));
      }

      let adjHue = hue;
      let adjSat = sat;
      if (palette.targetHue !== null && lum >= 0.14 && !(lum > 0.87 && sat < 0.22)) {
        if (sat >= 0.14) {
          const diff = ((palette.targetHue - hue + 540) % 360) - 180;
          const weight = palette.id === "auto-3rd" ? 0.45 : 0.82;
          adjHue = hue + diff * weight;
          adjSat = Math.min(0.95, Math.max(0.16, sat * palette.satBoost));
        } else if (palette.id === "obsidian") {
          adjHue = palette.targetHue;
          adjSat = 0.25;
        }
      } else {
        adjSat = Math.min(0.96, sat * (palette.satBoost || 1.06));
      }

      const [nr, ng, nb] = hslToRgb(adjHue, adjSat, adjLum);
      lit[idx] = nr;
      lit[idx + 1] = ng;
      lit[idx + 2] = nb;
    }
  }

  return new ImageData(lit, w, h);
}

// Fallback 3D HOME splicer if a rare search pair has no Infinite Fusion custom sprite
async function renderHomeFallback(fusion, targetCanvas) {
  const ctx = targetCanvas.getContext("2d");
  const W = targetCanvas.width;
  const H = targetCanvas.height;
  const parents = fusion.parents;
  const pal = fusion.palette;

  const tryHome = (id) => loadCorsImage(HOME_3D_URL(id)).catch(() => loadCorsImage(ARTWORK_URL(id)));
  const imgs = await Promise.all(parents.map((p) => tryHome(p.id)));

  ctx.clearRect(0, 0, W, H);
  const aura = ctx.createRadialGradient(W / 2, H * 0.48, 28, W / 2, H * 0.48, 215);
  aura.addColorStop(0, `${pal.glow}66`);
  aura.addColorStop(0.55, `${pal.accent}24`);
  aura.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(15, 23, 42, 0.34)";
  ctx.beginPath();
  ctx.ellipse(W / 2, H - 36, 118, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  const img = imgs[0];
  ctx.drawImage(img, Math.round((W - 340) / 2), 46, 340, 340);
  fusion.thumbDataUrl = targetCanvas.toDataURL("image/png");
  return false;
}

async function renderEnhancedPixelFusion(fusion, targetCanvas) {
  const ctx = targetCanvas.getContext("2d");
  const W = targetCanvas.width;
  const H = targetCanvas.height;
  const parents = fusion.parents;
  const pal = fusion.palette;

  const spriteResult = await loadBestPixelFusionSprite(parents[0], parents[1]);
  if (!spriteResult) {
    state.rawPixelUrl = null;
    document.getElementById("mode-sprite").classList.add("hidden");
    return renderHomeFallback(fusion, targetCanvas);
  }

  state.rawPixelUrl = spriteResult.rawUrl;
  const rawImgEl = document.getElementById("fusion-pixel-img");
  rawImgEl.src = spriteResult.rawUrl;
  document.getElementById("mode-sprite").classList.remove("hidden");

  // 1. Extract crisp 96x96 pixel-art texels
  const pixel96 = downsampleToPixelGrid(spriteResult.img, 96);
  // 2. Upscale 4x with xBR edge-smoothing -> 384x384
  const upscaled = runXbr4xUpscale(pixel96);
  // 3. Apply Painterly Smooth + 3D Studio Lighting + Custom Color Transfer
  const enhanced = applyRealisticEnhancement(upscaled, pal);

  const spriteCanvas = document.createElement("canvas");
  spriteCanvas.width = enhanced.width;
  spriteCanvas.height = enhanced.height;
  spriteCanvas.getContext("2d").putImageData(enhanced, 0, 0);

  // 4. Composite onto dramatic liquid-glass studio stage
  ctx.clearRect(0, 0, W, H);

  const aura = ctx.createRadialGradient(W / 2, H * 0.48, 28, W / 2, H * 0.48, 215);
  aura.addColorStop(0, `${pal.glow}75`);
  aura.addColorStop(0.55, `${pal.accent}28`);
  aura.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, W, H);

  // Optional 3rd Pokémon elemental wing-silhouette aura behind the enhanced sprite
  if (parents[2]) {
    try {
      const thirdImg = await loadCorsImage(HOME_3D_URL(parents[2].id)).catch(() =>
        loadCorsImage(ARTWORK_URL(parents[2].id))
      );
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.filter = "blur(10px) saturate(1.8)";
      ctx.drawImage(thirdImg, Math.round((W - 360) / 2), 34, 360, 360);
      ctx.restore();
    } catch {
      // ignore optional backdrop error
    }
  }

  // Ground contact shadow
  ctx.fillStyle = "rgba(15, 23, 42, 0.36)";
  ctx.beginPath();
  ctx.ellipse(W / 2, H - 36, 122, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw the HD-enhanced 384x384 creature centered with soft rim glow
  ctx.save();
  ctx.shadowColor = pal.glow;
  ctx.shadowBlur = 18;
  ctx.drawImage(spriteCanvas, Math.round((W - 376) / 2), 28, 376, 376);
  ctx.restore();

  // Floating studio energy sparks
  const sparks = [
    [94, 96, 5], [418, 114, 6], [116, 344, 4], [398, 318, 5], [256, 44, 4],
  ];
  sparks.forEach(([sx, sy, r]) => {
    ctx.fillStyle = pal.glow;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  fusion.thumbDataUrl = targetCanvas.toDataURL("image/png");
  return true;
}

/* ---------------- Name & Power Fusion Generator ---------------- */
function blendPokemonName(list) {
  const names = list.map((p) => p.name.toLowerCase());
  if (names.length === 2) {
    const [a, b] = names;
    const head = a.slice(0, Math.max(3, Math.ceil(a.length * 0.5)));
    const tail = b.slice(Math.floor(b.length * 0.45));
    return capitalize(head + tail);
  }
  const [a, b, c] = names;
  const part1 = a.slice(0, Math.max(3, Math.ceil(a.length * 0.4)));
  const midStart = Math.floor(b.length * 0.25);
  const part2 = b.slice(midStart, midStart + 3);
  const part3 = c.slice(Math.max(1, Math.floor(c.length * 0.55)));
  return capitalize(part1 + part2 + part3);
}

function buildFusionPokemon(selected, colorId) {
  const name = blendPokemonName(selected);
  const pal = resolvePalette(colorId, selected);
  const typeSet = new Set(selected.flatMap((p) => p.types));
  if (pal.bonusType) typeSet.add(pal.bonusType);
  const uniqueTypes = [...typeSet].slice(0, 3);

  const avgStat = (key) => {
    const total = selected.reduce((sum, p) => sum + (p.stats?.[key] ?? 65), 0);
    const bonus = selected.length === 3 ? 1.24 : 1.15;
    return Math.min(180, Math.round((total / selected.length) * bonus));
  };

  const stats = {
    hp: avgStat("hp"),
    atk: avgStat("atk"),
    def: avgStat("def"),
    spd: avgStat("spd"),
  };

  const prefix = MOVE_PREFIX[uniqueTypes[0]] || "Hyper";
  const secondPrefix = uniqueTypes[1] ? MOVE_PREFIX[uniqueTypes[1]] : "";
  const suffix = MOVE_SUFFIX[selected.reduce((a, p) => a + p.id, 0) % MOVE_SUFFIX.length];
  const move = secondPrefix ? `${prefix} ${secondPrefix} ${suffix}` : `${prefix} ${suffix}`;
  const abilityDesc = ABILITY_EFFECTS[uniqueTypes[0]] || "Boosts all elemental stats during battle";

  const headName = capitalize(selected[0].name);
  const bodyName = capitalize(selected[1].name);
  const extraName = selected[2] ? capitalize(selected[2].name) : null;

  const partText = extraName
    ? `${headName} Head + ${bodyName} Body + ${extraName} Aura/Color`
    : `${headName} Head + ${bodyName} Body`;

  const story = `Upscaled 4× with xBR + Painterly 3D Lighting (${pal.label})! Combines ${uniqueTypes.join(" / ").toUpperCase()} power.`;

  return {
    uid: `fusion-${Date.now()}`,
    name,
    colorId,
    palette: pal,
    parents: selected.map((p) => ({ id: p.id, ifId: p.ifId || p.id, name: p.name, types: p.types })),
    types: uniqueTypes,
    stats,
    move,
    ability: `${prefix} Core — ${abilityDesc}`,
    story,
    partText,
    thumbDataUrl: "",
  };
}

/* ---------------- Color Swatches & Slots ---------------- */
function initColorSwatches() {
  const wrap = document.getElementById("color-swatches");
  wrap.innerHTML = "";
  FUSION_PALETTES.forEach((pal) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `color-swatch ${pal.id === state.selectedColor ? "active" : ""}`;
    btn.dataset.color = pal.id;
    btn.innerHTML = `<span class="swatch-dot" style="background:linear-gradient(135deg, ${pal.glow}, ${pal.accent})"></span><span>${pal.label}</span>`;
    btn.addEventListener("click", () => {
      state.selectedColor = pal.id;
      Array.from(wrap.children).forEach((c) => c.classList.toggle("active", c.dataset.color === pal.id));
      const chosen = state.slots.filter(Boolean);
      if (state.currentFusion && chosen.length >= 2) {
        const updated = buildFusionPokemon(chosen, state.selectedColor);
        updated.name = document.getElementById("fusion-name-input").value.trim() || updated.name;
        state.currentFusion = updated;
        renderFusionResult(updated);
      }
    });
    wrap.appendChild(btn);
  });
}

function setActiveSlot(idx) {
  state.activeSlot = idx;
  [0, 1, 2].forEach((i) => {
    document.getElementById(`slot-${i}`).classList.toggle("active", i === idx);
  });
  const labels = ["1. Head & Face", "2. Body & Limbs", "3. Aura / Color Boost (Opt.)"];
  document.getElementById("active-slot-label").innerHTML = `Currently filling: <strong>${labels[idx]}</strong>`;
}

function renderSlots() {
  const hints = ["Pick Head", "Pick Body", "Pick 3rd Power"];
  state.slots.forEach((p, i) => {
    const slotEl = document.getElementById(`slot-${i}`);
    const bodyEl = document.getElementById(`slot-body-${i}`);
    if (p) {
      slotEl.classList.add("filled");
      bodyEl.innerHTML = `
        <img src="${HOME_3D_URL(p.id)}" alt="${p.name}" onerror="this.src='${ARTWORK_URL(p.id)}'" />
        <strong>${capitalize(p.name)}</strong>
        <span class="slot-remove" data-remove="${i}">✕ Remove</span>
      `;
    } else {
      slotEl.classList.remove("filled");
      bodyEl.innerHTML = `<span class="slot-plus">+</span><small>${hints[i]}</small>`;
    }
  });

  const ready = Boolean(state.slots[0] && state.slots[1]);
  document.getElementById("btn-cook").disabled = !ready || state.isFusing;
  const potStatus = document.getElementById("pot-status");

  if (!state.slots[0] && !state.slots[1]) {
    potStatus.textContent = "Pick at least Head (1) and Body (2) below to fuse!";
  } else if (!ready) {
    potStatus.textContent = "Now fill both Head (1) and Body (2) to fuse!";
  } else {
    const names = state.slots.filter(Boolean).map((p) => capitalize(p.name));
    potStatus.textContent = `Ready to enhance & fuse ${names.join(" + ")}!`;
  }
}

function pickPokemon(pokemon) {
  state.slots[state.activeSlot] = pokemon;
  const nextEmpty = state.slots.findIndex((s) => s === null);
  if (nextEmpty !== -1) setActiveSlot(nextEmpty);
  renderSlots();
}

function initSlots() {
  [0, 1, 2].forEach((idx) => {
    document.getElementById(`slot-${idx}`).addEventListener("click", (e) => {
      const rem = e.target.closest("[data-remove]");
      if (rem) {
        e.stopPropagation();
        state.slots[idx] = null;
        setActiveSlot(idx);
        renderSlots();
        return;
      }
      setActiveSlot(idx);
    });
  });

  document.getElementById("btn-random-2").addEventListener("click", () => {
    const picks = [...STARTER_POKEMON].sort(() => Math.random() - 0.5).slice(0, 2);
    state.slots = [picks[0], picks[1], null];
    setActiveSlot(2);
    renderSlots();
  });

  document.getElementById("btn-random-3").addEventListener("click", () => {
    const picks = [...STARTER_POKEMON].sort(() => Math.random() - 0.5).slice(0, 3);
    state.slots = [picks[0], picks[1], picks[2]];
    setActiveSlot(0);
    renderSlots();
  });

  document.getElementById("btn-clear-slots").addEventListener("click", () => {
    state.slots = [null, null, null];
    setActiveSlot(0);
    renderSlots();
  });

  renderSlots();
}

/* ---------------- Fusion Execution & Before/After Toggle ---------------- */
function setViewMode(mode) {
  state.viewMode = mode;
  const svgHost = document.getElementById("fusion-svg-host");
  const pixelImg = document.getElementById("fusion-pixel-img");
  const btnHD = document.getElementById("mode-bodypart");
  const btnRaw = document.getElementById("mode-sprite");

  btnHD.classList.toggle("active", mode === "hd");
  btnRaw.classList.toggle("active", mode === "raw");

  if (mode === "raw" && state.rawPixelUrl) {
    svgHost.classList.add("hidden");
    pixelImg.classList.remove("hidden");
  } else {
    pixelImg.classList.add("hidden");
    svgHost.classList.remove("hidden");
  }
}

function initFuseButton() {
  const fuseBtn = document.getElementById("btn-cook");
  const chamberEl = document.getElementById("fusion-pot");
  const potStatus = document.getElementById("pot-status");

  document.getElementById("mode-bodypart").addEventListener("click", () => setViewMode("hd"));
  document.getElementById("mode-sprite").addEventListener("click", () => setViewMode("raw"));

  fuseBtn.addEventListener("click", async () => {
    if (!state.slots[0] || !state.slots[1] || state.isFusing) return;
    const chosen = state.slots.filter(Boolean);

    state.isFusing = true;
    fuseBtn.disabled = true;
    chamberEl.classList.add("cooking");
    potStatus.textContent = "Upscaling pixel fusion with xBR 4× & realistic 3D lighting... ✨🧬";

    const fusion = buildFusionPokemon(chosen, state.selectedColor);
    state.currentFusion = fusion;
    await renderFusionResult(fusion);

    chamberEl.classList.remove("cooking");
    state.isFusing = false;
    fuseBtn.disabled = false;
    potStatus.textContent = `Success! HD Realistic ${fusion.name} is ready!`;
  });
}

async function renderFusionResult(fusion) {
  document.getElementById("creation-empty").classList.add("hidden");
  document.getElementById("creation-result").classList.remove("hidden");
  setViewMode("hd");

  const parents = fusion.parents || [];

  document.getElementById("fusion-tier").textContent = `✨ HD Enhanced ${parents.length}-Mix`;
  document.getElementById("fusion-name-input").value = fusion.name;
  document.getElementById("fusion-parents").textContent = fusion.partText;
  document.getElementById("fusion-types").innerHTML = renderTypeBadges(fusion.types);
  document.getElementById("fusion-move").innerHTML = `⚡ Signature Move: <strong>${fusion.move}</strong>`;
  document.getElementById("fusion-ability").innerHTML = `🛡️ Special Power: <strong>${fusion.ability}</strong>`;
  document.getElementById("fusion-story").textContent = fusion.story;

  const statEntries = [
    ["HP", fusion.stats.hp],
    ["Attack", fusion.stats.atk],
    ["Defense", fusion.stats.def],
    ["Speed", fusion.stats.spd],
  ];
  document.getElementById("fusion-stats").innerHTML = statEntries
    .map(
      ([label, val]) => `
      <div class="stat-row">
        <span>${label}</span>
        <strong>${val}</strong>
        <div class="stat-bar"><div style="width:${Math.min(100, Math.round((val / 180) * 100))}%"></div></div>
      </div>`
    )
    .join("");

  const canvas = document.getElementById("fusion-canvas");
  try {
    await renderEnhancedPixelFusion(fusion, canvas);
  } catch (err) {
    console.error("HD enhancement error:", err);
  }
}

function initResultActions() {
  document.getElementById("fusion-name-input").addEventListener("input", (e) => {
    if (state.currentFusion) {
      state.currentFusion.name = e.target.value.trim() || "Mysterymon";
    }
  });

  document.getElementById("btn-download-png").addEventListener("click", () => {
    const canvas = document.getElementById("fusion-canvas");
    if (!canvas || !state.currentFusion) return;
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ctx = exportCanvas.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(canvas, 0, 0);

    const a = document.createElement("a");
    a.download = `${state.currentFusion.name.toLowerCase()}-hd-fusion.png`;
    a.href = exportCanvas.toDataURL("image/png");
    a.click();
  });

  document.getElementById("btn-save-creation").addEventListener("click", () => {
    if (!state.currentFusion) return;
    const customName = document.getElementById("fusion-name-input").value.trim() || state.currentFusion.name;
    const entry = { ...state.currentFusion, name: customName };
    state.vault.unshift(entry);
    saveVault();
    renderVault();
  });

  document.getElementById("btn-add-fusion-team").addEventListener("click", () => {
    if (!state.currentFusion) return;
    const team = loadJSON(STORAGE_KEYS.team, []);
    if (team.length >= 6) {
      alert("Your 6-Pokémon party is full! Remove a slot on the home page first.");
      return;
    }
    const lead = state.currentFusion.parents[0];
    const customName = document.getElementById("fusion-name-input").value.trim() || state.currentFusion.name;
    team.push({
      id: lead.id,
      name: customName,
      types: state.currentFusion.types,
    });
    localStorage.setItem(STORAGE_KEYS.team, JSON.stringify(team));
    alert(`${customName} joined your Dream Team!`);
  });
}

/* ---------------- Picker & Vault ---------------- */
function initPicker() {
  const grid = document.getElementById("fusion-picker-grid");
  const statusEl = document.getElementById("fusion-picker-status");
  const form = document.getElementById("fusion-search-form");
  const input = document.getElementById("fusion-search-input");

  function renderPicker(list) {
    grid.innerHTML = "";
    list.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "poke-card";
      card.style.animationDelay = `${Math.min(idx * 35, 320)}ms`;
      card.innerHTML = `
        <span class="poke-num">#${String(p.id).padStart(3, "0")}</span>
        <img src="${HOME_3D_URL(p.id)}" alt="${p.name}" loading="lazy" onerror="this.src='${ARTWORK_URL(p.id)}'" />
        <h3>${p.name}</h3>
        <div class="type-row">${renderTypeBadges(p.types)}</div>
        <button type="button" class="btn btn-ghost card-add-btn">🧬 Select Part</button>
      `;
      card.addEventListener("click", () => pickPokemon(p));
      grid.appendChild(card);
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = input.value.trim().toLowerCase();
    if (!query) {
      statusEl.textContent = "Showing popular Pokémon for HD fusion.";
      renderPicker(STARTER_POKEMON);
      return;
    }

    const local = STARTER_POKEMON.filter((p) => p.name.includes(query) || String(p.id) === query);
    if (local.length > 0) {
      statusEl.textContent = `Found ${local.length} match(es) for "${query}".`;
      renderPicker(local);
      return;
    }

    statusEl.textContent = `Searching PokéAPI for "${query}"...`;
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("Not found");
      const data = await res.json();
      const mapped = {
        id: data.id,
        ifId: data.id,
        name: data.name,
        types: data.types.map((t) => t.type.name),
        stats: {
          hp: data.stats[0]?.base_stat ?? 60,
          atk: data.stats[1]?.base_stat ?? 60,
          def: data.stats[2]?.base_stat ?? 60,
          spd: data.stats[5]?.base_stat ?? 60,
        },
      };
      statusEl.textContent = `Found ${capitalize(mapped.name)}! Click it to assign it to the active slot.`;
      renderPicker([mapped]);
    } catch {
      statusEl.textContent = `Could not find "${query}". Try another Pokémon name or number (1–1025).`;
      grid.innerHTML = "";
    }
  });

  statusEl.textContent = "Tap any Pokémon below to assign Head, Body, or 3rd Power.";
  renderPicker(STARTER_POKEMON);
}

function renderVault() {
  const grid = document.getElementById("cookbook-grid");
  document.getElementById("cookbook-count").textContent = String(state.vault.length);

  if (state.vault.length === 0) {
    grid.innerHTML = `<p class="empty-note">No HD fusions saved yet. Create your first enhanced Pokémon above!</p>`;
    return;
  }

  grid.innerHTML = "";
  state.vault.forEach((item, idx) => {
    const parents = item.parents || [];
    const card = document.createElement("article");
    card.className = "poke-card cookbook-card";
    const thumb = item.thumbDataUrl || HOME_3D_URL(parents[0]?.id || 25);
    card.innerHTML = `
      <span class="poke-num">${parents.length}-Mix HD</span>
      <img src="${thumb}" alt="${item.name}" onerror="this.src='${FALLBACK_IMG}'" />
      <h3>${item.name}</h3>
      <small class="empty-note">${item.partText}</small>
      <div class="type-row">${renderTypeBadges(item.types)}</div>
      <div class="cookbook-card-actions">
        <button type="button" class="btn btn-ghost card-add-btn" data-view="${idx}">View</button>
        <button type="button" class="btn-link" data-del="${idx}">Delete</button>
      </div>
    `;
    card.querySelector(`[data-view="${idx}"]`).addEventListener("click", (e) => {
      e.stopPropagation();
      state.currentFusion = item;
      renderFusionResult(item);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    card.querySelector(`[data-del="${idx}"]`).addEventListener("click", (e) => {
      e.stopPropagation();
      state.vault.splice(idx, 1);
      saveVault();
      renderVault();
    });
    grid.appendChild(card);
  });
}

function initVault() {
  document.getElementById("btn-clear-cookbook").addEventListener("click", () => {
    state.vault = [];
    saveVault();
    renderVault();
  });
  renderVault();
}

/* ---------------- Boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initGlassEffects();
  initColorSwatches();
  initSlots();
  initFuseButton();
  initResultActions();
  initPicker();
  initVault();
});
