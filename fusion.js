const HOME_3D_URL = (id) =>
  `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/home/${id}.png`;

const ARTWORK_URL = (id) =>
  `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/official-artwork/${id}.png`;

const IF_SPRITE_URL = (headId, bodyId) =>
  `https://ifd-spaces.sfo2.cdn.digitaloceanspaces.com/custom/${headId}.${bodyId}.png`;

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#fff" stroke="#1b2432" stroke-width="6"/><path d="M8 60 A52 52 0 0 1 112 60 Z" fill="#e3350d" stroke="#1b2432" stroke-width="6"/><line x1="8" y1="60" x2="112" y2="60" stroke="#1b2432" stroke-width="6"/><circle cx="60" cy="60" r="14" fill="#fff" stroke="#1b2432" stroke-width="6"/></svg>`
  );

const STARTER_POKEMON = [
  { id: 25, name: "pikachu", types: ["electric"], stats: { hp: 35, atk: 55, def: 40, spd: 90 } },
  { id: 6, name: "charizard", types: ["fire", "flying"], stats: { hp: 78, atk: 84, def: 78, spd: 100 } },
  { id: 1, name: "bulbasaur", types: ["grass", "poison"], stats: { hp: 45, atk: 49, def: 49, spd: 45 } },
  { id: 7, name: "squirtle", types: ["water"], stats: { hp: 44, atk: 48, def: 65, spd: 43 } },
  { id: 133, name: "eevee", types: ["normal"], stats: { hp: 55, atk: 55, def: 50, spd: 55 } },
  { id: 94, name: "gengar", types: ["ghost", "poison"], stats: { hp: 60, atk: 65, def: 60, spd: 110 } },
  { id: 448, name: "lucario", types: ["fighting", "steel"], stats: { hp: 70, atk: 110, def: 70, spd: 90 } },
  { id: 143, name: "snorlax", types: ["normal"], stats: { hp: 160, atk: 110, def: 65, spd: 30 } },
  { id: 150, name: "mewtwo", types: ["psychic"], stats: { hp: 106, atk: 110, def: 90, spd: 130 } },
  { id: 282, name: "gardevoir", types: ["psychic", "fairy"], stats: { hp: 68, atk: 65, def: 65, spd: 80 } },
  { id: 130, name: "gyarados", types: ["water", "flying"], stats: { hp: 95, atk: 125, def: 79, spd: 81 } },
  { id: 149, name: "dragonite", types: ["dragon", "flying"], stats: { hp: 91, atk: 134, def: 95, spd: 80 } },
  { id: 384, name: "rayquaza", types: ["dragon", "flying"], stats: { hp: 105, atk: 150, def: 90, spd: 95 } },
  { id: 658, name: "greninja", types: ["water", "dark"], stats: { hp: 72, atk: 95, def: 67, spd: 122 } },
  { id: 700, name: "sylveon", types: ["fairy"], stats: { hp: 95, atk: 65, def: 65, spd: 60 } },
  { id: 197, name: "umbreon", types: ["dark"], stats: { hp: 95, atk: 65, def: 110, spd: 65 } },
];

const FUSION_PALETTES = [
  { id: "auto", label: "Auto Mix", targetHue: 45, satBoost: 1.05, glow: "#fde047", accent: "#ef4444", hueDeg: 0, bonusType: null },
  { id: "gold", label: "⚡ Electric Gold", targetHue: 48, satBoost: 1.25, glow: "#fde047", accent: "#f59e0b", hueDeg: 35, bonusType: "electric" },
  { id: "crimson", label: "🔥 Inferno Red", targetHue: 6, satBoost: 1.22, glow: "#fb923c", accent: "#ef4444", hueDeg: -25, bonusType: "fire" },
  { id: "violet", label: "👻 Shadow Violet", targetHue: 272, satBoost: 1.15, glow: "#c084fc", accent: "#8b5cf6", hueDeg: 255, bonusType: "ghost" },
  { id: "aqua", label: "💧 Cyber Aqua", targetHue: 196, satBoost: 1.2, glow: "#67e8f9", accent: "#0ea5e9", hueDeg: 185, bonusType: "water" },
  { id: "emerald", label: "🌿 Emerald Venom", targetHue: 145, satBoost: 1.18, glow: "#6ee7b7", accent: "#10b981", hueDeg: 125, bonusType: "grass" },
  { id: "cosmic", label: "🔮 Cosmic Rose", targetHue: 324, satBoost: 1.18, glow: "#f472b6", accent: "#ec4899", hueDeg: 305, bonusType: "psychic" },
  { id: "obsidian", label: "🌙 Obsidian Dark", targetHue: 222, satBoost: 0.45, glow: "#38bdf8", accent: "#475569", hueDeg: 210, bonusType: "dark" },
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
  vault: "pw_fusion_vault_v3",
};

const state = {
  slots: [null, null, null],
  activeSlot: 0,
  selectedColor: "auto",
  isFusing: false,
  currentFusion: null,
  viewMode: "svg",
  pixelSpriteUrl: null,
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

/* ---------------- Color Math (RGB <-> HSL) ---------------- */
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
  const source = parents[2] || parents[1] || parents[0];
  const mappedId = TYPE_PALETTE_MAP[source.types[0]] || "gold";
  const base = FUSION_PALETTES.find((c) => c.id === mappedId) || FUSION_PALETTES[1];
  return { ...base, id: "auto", label: `Auto (${capitalize(source.name)} Theme)`, bonusType: null };
}

/* ---------------- Load Real 3D Pokémon HOME Renders (CORS=*) ---------------- */
function loadPokemonCorsImage(id) {
  if (imageCache.has(id)) return Promise.resolve(imageCache.get(id));

  const tryUrl = (url) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });

  return tryUrl(HOME_3D_URL(id))
    .catch(() => tryUrl(ARTWORK_URL(id)))
    .then((img) => {
      imageCache.set(id, img);
      return img;
    });
}

function getOpaqueBounds(img) {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);

  let minX = size, minY = size, maxX = 0, maxY = 0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (data[(y * size + x) * 4 + 3] > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX <= minX || maxY <= minY) {
    return { sx: 0, sy: 0, sw: img.width, sh: img.height };
  }
  const rx = img.width / size;
  const ry = img.height / size;
  return {
    sx: Math.floor(minX * rx),
    sy: Math.floor(minY * ry),
    sw: Math.ceil((maxX - minX + 1) * rx),
    sh: Math.ceil((maxY - minY + 1) * ry),
  };
}

function createFeatheredCrop(img, sx, sy, sw, sh, dstW, dstH, maskType) {
  const c = document.createElement("canvas");
  c.width = dstW;
  c.height = dstH;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dstW, dstH);

  ctx.globalCompositeOperation = "destination-in";
  if (maskType === "head") {
    const grad = ctx.createRadialGradient(
      dstW * 0.5, dstH * 0.44, dstW * 0.28,
      dstW * 0.5, dstH * 0.48, dstW * 0.54
    );
    grad.addColorStop(0, "rgba(0,0,0,1)");
    grad.addColorStop(0.76, "rgba(0,0,0,0.98)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, dstW, dstH);
  } else if (maskType === "body") {
    const grad = ctx.createLinearGradient(0, 0, 0, dstH);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(0.16, "rgba(0,0,0,1)");
    grad.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, dstW, dstH);
  } else if (maskType === "wing-left" || maskType === "wing-right") {
    const grad = ctx.createLinearGradient(
      maskType === "wing-left" ? dstW : 0, 0,
      maskType === "wing-left" ? 0 : dstW, 0
    );
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(0.28, "rgba(0,0,0,0.95)");
    grad.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, dstW, dstH);
  }
  ctx.globalCompositeOperation = "source-over";
  return c;
}

function recolorCreatureCanvas(creatureCanvas, palette) {
  const ctx = creatureCanvas.getContext("2d");
  const imgData = ctx.getImageData(0, 0, creatureCanvas.width, creatureCanvas.height);
  const d = imgData.data;

  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a < 12) continue;

    const [h, s, l] = rgbToHsl(d[i], d[i + 1], d[i + 2]);
    // Keep black outlines, deep shadows, and bright white eyes/glints realistic
    if (l < 0.13 || (l > 0.87 && s < 0.24)) continue;

    let newH = h;
    let newS = s;

    if (s >= 0.14) {
      // Shift hue smoothly toward target fusion palette hue while keeping subtle natural color variation
      const diff = ((palette.targetHue - h + 540) % 360) - 180;
      newH = h + diff * 0.84;
      newS = Math.min(0.95, Math.max(0.18, s * palette.satBoost));
    } else if (palette.id === "obsidian") {
      newH = palette.targetHue;
      newS = 0.25;
    }

    const [nr, ng, nb] = hslToRgb(newH, newS, l);
    d[i] = nr;
    d[i + 1] = ng;
    d[i + 2] = nb;
  }

  ctx.putImageData(imgData, 0, 0);
}

async function renderRealistic3DFusion(fusion, targetCanvas) {
  const ctx = targetCanvas.getContext("2d");
  const W = targetCanvas.width;
  const H = targetCanvas.height;
  ctx.clearRect(0, 0, W, H);

  const parents = fusion.parents;
  const pal = fusion.palette || FUSION_PALETTES[1];

  const imgs = await Promise.all(parents.map((p) => loadPokemonCorsImage(p.id)));
  const bounds = imgs.map((img) => getOpaqueBounds(img));

  // Offscreen creature assembly canvas
  const creature = document.createElement("canvas");
  creature.width = W;
  creature.height = H;
  const cctx = creature.getContext("2d");

  // 1. Optional 3rd Pokémon Wings / Side Appendages (drawn cleanly behind shoulders)
  if (imgs[2]) {
    const b3 = bounds[2];
    const wingW = Math.max(20, Math.floor(b3.sw * 0.36));
    const wingH = Math.max(20, Math.floor(b3.sh * 0.72));
    const leftWing = createFeatheredCrop(imgs[2], b3.sx, b3.sy, wingW, wingH, 130, 175, "wing-left");
    const rightWing = createFeatheredCrop(imgs[2], b3.sx + b3.sw - wingW, b3.sy, wingW, wingH, 130, 175, "wing-right");
    cctx.drawImage(leftWing, 62, 108);
    cctx.drawImage(rightWing, W - 62 - 130, 108);
  }

  // 2. Pokémon 2 Body & Limbs (lower 66% of Pokémon 2)
  const b2 = bounds[1];
  const bodySy = b2.sy + Math.floor(b2.sh * 0.34);
  const bodySh = Math.max(20, Math.floor(b2.sh * 0.66));
  const bodyAspect = b2.sw / bodySh;
  const drawBodyH = 225;
  const drawBodyW = Math.min(270, Math.max(155, Math.round(drawBodyH * bodyAspect)));
  const bodyCrop = createFeatheredCrop(imgs[1], b2.sx, bodySy, b2.sw, bodySh, drawBodyW, drawBodyH, "body");
  cctx.drawImage(bodyCrop, Math.round((W - drawBodyW) / 2), 165);

  // 3. Pokémon 1 Head & Face (upper 48% of Pokémon 1 seamlessly grafted onto neck)
  const b1 = bounds[0];
  const headSh = Math.max(20, Math.floor(b1.sh * 0.49));
  const headAspect = b1.sw / headSh;
  const drawHeadH = 152;
  const drawHeadW = Math.min(235, Math.max(135, Math.round(drawHeadH * headAspect)));
  const headCrop = createFeatheredCrop(imgs[0], b1.sx, b1.sy, b1.sw, headSh, drawHeadW, drawHeadH, "head");
  cctx.drawImage(headCrop, Math.round((W - drawHeadW) / 2), 54);

  // 4. Unified Realistic Pixel-Level Color Transfer across all fused 3D parts
  recolorCreatureCanvas(creature, pal);

  // 5. Render dramatic elemental aura, floor shadow, 3D creature, and sparkles onto stage canvas
  const aura = ctx.createRadialGradient(W / 2, H * 0.48, 24, W / 2, H * 0.48, 200);
  aura.addColorStop(0, `${pal.glow}66`);
  aura.addColorStop(0.55, `${pal.accent}28`);
  aura.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(15, 23, 42, 0.34)";
  ctx.beginPath();
  ctx.ellipse(W / 2, 396, 108, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.drawImage(creature, 0, 0);

  // Subtle floating energy sparks around the fused Pokémon
  const sparks = [
    [92, 92, 5], [388, 108, 6], [108, 326, 4], [372, 304, 5], [242, 42, 4],
  ];
  sparks.forEach(([sx, sy, r]) => {
    ctx.fillStyle = pal.glow;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  fusion.thumbDataUrl = targetCanvas.toDataURL("image/png");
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
    ? `${headName} Head + ${bodyName} Body + ${extraName} Wings/Aura`
    : `${headName} Head + ${bodyName} Body`;

  const story = `3D Fusion of ${partText} in a ${pal.label} form! Channels ${uniqueTypes.join(" / ").toUpperCase()} power.`;

  return {
    uid: `fusion-${Date.now()}`,
    name,
    colorId,
    palette: pal,
    parents: selected.map((p) => ({ id: p.id, name: p.name, types: p.types })),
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
  const labels = ["1. Head & Ears", "2. Body & Limbs", "3. Wings / Tail (Opt.)"];
  document.getElementById("active-slot-label").innerHTML = `Currently filling: <strong>${labels[idx]}</strong>`;
}

function renderSlots() {
  const hints = ["Pick Head", "Pick Body", "Pick Wings/Tail"];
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
    potStatus.textContent = `Ready to fuse ${names.join(" + ")}!`;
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

/* ---------------- Fusion Execution & Mode Toggle ---------------- */
function setViewMode(mode) {
  state.viewMode = mode;
  const svgHost = document.getElementById("fusion-svg-host");
  const pixelImg = document.getElementById("fusion-pixel-img");
  const btnBody = document.getElementById("mode-bodypart");
  const btnPixel = document.getElementById("mode-sprite");

  btnBody.classList.toggle("active", mode === "svg");
  btnPixel.classList.toggle("active", mode === "pixel");

  if (mode === "pixel" && state.pixelSpriteUrl) {
    svgHost.classList.add("hidden");
    pixelImg.classList.remove("hidden");
  } else {
    pixelImg.classList.add("hidden");
    svgHost.classList.remove("hidden");
  }
}

function checkInfiniteFusionSprite(headId, bodyId, palette) {
  const btnPixel = document.getElementById("mode-sprite");
  const pixelImg = document.getElementById("fusion-pixel-img");
  state.pixelSpriteUrl = null;
  btnPixel.classList.add("hidden");
  setViewMode("svg");

  const probe = new Image();
  const url = IF_SPRITE_URL(headId, bodyId);
  probe.onload = () => {
    state.pixelSpriteUrl = url;
    pixelImg.src = url;
    pixelImg.style.filter = palette.hueDeg ? `hue-rotate(${palette.hueDeg}deg) saturate(1.25)` : "none";
    btnPixel.classList.remove("hidden");
  };
  probe.src = url;
}

function initFuseButton() {
  const fuseBtn = document.getElementById("btn-cook");
  const chamberEl = document.getElementById("fusion-pot");
  const potStatus = document.getElementById("pot-status");

  document.getElementById("mode-bodypart").addEventListener("click", () => setViewMode("svg"));
  document.getElementById("mode-sprite").addEventListener("click", () => setViewMode("pixel"));

  fuseBtn.addEventListener("click", async () => {
    if (!state.slots[0] || !state.slots[1] || state.isFusing) return;
    const chosen = state.slots.filter(Boolean);

    state.isFusing = true;
    fuseBtn.disabled = true;
    chamberEl.classList.add("cooking");
    potStatus.textContent = "Fusing 3D Pokémon body parts & color spectrum... 🧬✨";

    const fusion = buildFusionPokemon(chosen, state.selectedColor);
    state.currentFusion = fusion;
    await renderFusionResult(fusion);

    chamberEl.classList.remove("cooking");
    state.isFusing = false;
    fuseBtn.disabled = false;
    potStatus.textContent = `Success! ${fusion.name} was born!`;
  });
}

async function renderFusionResult(fusion) {
  document.getElementById("creation-empty").classList.add("hidden");
  document.getElementById("creation-result").classList.remove("hidden");

  const parents = fusion.parents || [];
  const pal = fusion.palette || FUSION_PALETTES[1];

  document.getElementById("fusion-tier").textContent = `✨ ${parents.length}-Part 3D Fusion`;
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

  checkInfiniteFusionSprite(parents[0].id, parents[1].id, pal);

  const canvas = document.getElementById("fusion-canvas");
  try {
    await renderRealistic3DFusion(fusion, canvas);
  } catch (err) {
    console.error("3D fusion render error:", err);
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
    a.download = `${state.currentFusion.name.toLowerCase()}-3d-fusion.png`;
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
      statusEl.textContent = "Showing 3D Pokémon for fusion.";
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
        name: data.name,
        types: data.types.map((t) => t.type.name),
        stats: {
          hp: data.stats[0]?.base_stat ?? 60,
          atk: data.stats[1]?.base_stat ?? 60,
          def: data.stats[2]?.base_stat ?? 60,
          spd: data.stats[5]?.base_stat ?? 60,
        },
      };
      statusEl.textContent = `Found ${capitalize(mapped.name)}! Click it to assign it to the active body part.`;
      renderPicker([mapped]);
    } catch {
      statusEl.textContent = `Could not find "${query}". Try another Pokémon name or number (1–1025).`;
      grid.innerHTML = "";
    }
  });

  statusEl.textContent = "Tap any 3D Pokémon below to assign it to the active body part.";
  renderPicker(STARTER_POKEMON);
}

function renderVault() {
  const grid = document.getElementById("cookbook-grid");
  document.getElementById("cookbook-count").textContent = String(state.vault.length);

  if (state.vault.length === 0) {
    grid.innerHTML = `<p class="empty-note">No 3D fusions saved yet. Build your first body-part Pokémon above!</p>`;
    return;
  }

  grid.innerHTML = "";
  state.vault.forEach((item, idx) => {
    const parents = item.parents || [];
    const card = document.createElement("article");
    card.className = "poke-card cookbook-card";
    const thumb = item.thumbDataUrl || HOME_3D_URL(parents[0]?.id || 25);
    card.innerHTML = `
      <span class="poke-num">${parents.length}-Part 3D</span>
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
