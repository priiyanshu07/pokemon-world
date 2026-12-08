const ARTWORK_URL = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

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
  { id: "auto", label: "Auto Mix", main: "#fbbf24", dark: "#d97706", belly: "#fef3c7", accent: "#ef4444", glow: "#fde047", eye: "#1e293b", hue: 0, bonusType: null },
  { id: "gold", label: "⚡ Electric Gold", main: "#facc15", dark: "#ca8a04", belly: "#fef9c3", accent: "#ef4444", glow: "#fde047", eye: "#1e293b", hue: 35, bonusType: "electric" },
  { id: "crimson", label: "🔥 Inferno Red", main: "#ef4444", dark: "#991b1b", belly: "#fed7aa", accent: "#facc15", glow: "#fb923c", eye: "#fef08a", hue: -25, bonusType: "fire" },
  { id: "violet", label: "👻 Shadow Violet", main: "#7c3aed", dark: "#4c1d95", belly: "#ddd6fe", accent: "#f43f5e", glow: "#c084fc", eye: "#fde047", hue: 255, bonusType: "ghost" },
  { id: "aqua", label: "💧 Cyber Aqua", main: "#0ea5e9", dark: "#0369a1", belly: "#e0f2fe", accent: "#38bdf8", glow: "#67e8f9", eye: "#0f172a", hue: 185, bonusType: "water" },
  { id: "emerald", label: "🌿 Emerald Venom", main: "#10b981", dark: "#065f46", belly: "#d1fae5", accent: "#a3e635", glow: "#6ee7b7", eye: "#fef08a", hue: 125, bonusType: "grass" },
  { id: "cosmic", label: "🔮 Cosmic Rose", main: "#ec4899", dark: "#9d174d", belly: "#fce7f3", accent: "#a855f7", glow: "#f472b6", eye: "#fef9c3", hue: 305, bonusType: "psychic" },
  { id: "obsidian", label: "🌙 Obsidian Dark", main: "#334155", dark: "#0f172a", belly: "#94a3b8", accent: "#facc15", glow: "#38bdf8", eye: "#ef4444", hue: 210, bonusType: "dark" },
];

const TYPE_PALETTE_MAP = {
  electric: "gold",
  fire: "crimson",
  ghost: "violet",
  water: "aqua",
  ice: "aqua",
  grass: "emerald",
  bug: "emerald",
  poison: "violet",
  psychic: "cosmic",
  fairy: "cosmic",
  dark: "obsidian",
  steel: "obsidian",
  dragon: "aqua",
  fighting: "crimson",
  flying: "aqua",
  normal: "gold",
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
  electric: "Paralyzes attackers and boosts Speed by 30%",
  fire: "Ignites attacks with searing ember damage",
  water: "Regenerates HP when surging with tidal aura",
  grass: "Absorbs sunlight to power up all special attacks",
  psychic: "Predicts enemy moves with telekinetic shields",
  ghost: "Phases through hits and strikes from shadows",
  dragon: "Unleashes ancient dragon-force multipliers",
  fairy: "Charms rivals and halves incoming dark damage",
  fighting: "Channels pure aura focus for critical hits",
  dark: "Boosts night strikes and breaks enemy guards",
  steel: "Hardens armor plating to block heavy blows",
  flying: "Soars above terrain hazards with wind gusts",
};

const STORAGE_KEYS = {
  theme: "pw_theme_v1",
  team: "pw_dream_team_v1",
  vault: "pw_fusion_vault_v2",
};

const state = {
  slots: [null, null, null],
  activeSlot: 0,
  selectedColor: "auto",
  isFusing: false,
  currentFusion: null,
  viewMode: "svg", // "svg" | "pixel"
  pixelSpriteUrl: null,
  vault: loadJSON(STORAGE_KEYS.vault, []),
};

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

/* ---------------- Archetype Resolver for ANY Pokémon ---------------- */
function getArchetype(pokemon) {
  const known = [
    "pikachu", "charizard", "bulbasaur", "squirtle", "eevee",
    "gengar", "lucario", "snorlax", "mewtwo", "gardevoir",
    "gyarados", "dragonite", "rayquaza", "greninja", "sylveon", "umbreon",
  ];
  const n = pokemon.name.toLowerCase();
  if (known.includes(n)) return n;

  const t = pokemon.types[0] || "normal";
  const map = {
    electric: "pikachu", fire: "charizard", grass: "bulbasaur", water: "squirtle",
    ghost: "gengar", poison: "gengar", fighting: "lucario", steel: "lucario",
    psychic: "mewtwo", fairy: "sylveon", dragon: "dragonite", flying: "dragonite",
    dark: "umbreon", normal: "eevee",
  };
  return map[t] || "eevee";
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

/* ---------------- Modular Non-Overlapping SVG Body-Part Engine ---------------- */
function drawExtraBackPart(arch, pal) {
  const s = "#152033";
  switch (arch) {
    case "charizard":
    case "dragonite":
      return `
        <g id="part-extra">
          <!-- Dragon Wings -->
          <path d="M115 132 C72 82, 34 78, 28 122 C48 124, 58 142, 46 164 C72 152, 92 152, 114 158 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M108 134 C76 96, 48 94, 42 122 C60 124, 72 138, 66 150 Z" fill="${pal.accent}" opacity="0.88"/>
          <path d="M165 132 C208 82, 246 78, 252 122 C232 124, 222 142, 234 164 C208 152, 188 152, 166 158 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M172 134 C204 96, 232 94, 238 122 C220 124, 208 138, 214 150 Z" fill="${pal.accent}" opacity="0.88"/>
          <!-- Flame Tail -->
          <path d="M166 196 Q222 204 242 152" fill="none" stroke="${pal.main}" stroke-width="14" stroke-linecap="round"/>
          <path d="M166 196 Q222 204 242 152" fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
          <path d="M242 156 C230 136, 246 112, 252 128 C262 114, 268 136, 254 156 Z" fill="${pal.glow}" stroke="${s}" stroke-width="3"/>
        </g>`;
    case "pikachu":
      return `
        <g id="part-extra">
          <!-- Jagged Lightning Tail -->
          <polygon points="164,196 196,174 188,158 224,132 214,116 254,84 240,126 248,138 206,168 214,182 174,206" fill="${pal.glow}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="164,196 192,178 184,194 174,206" fill="${pal.dark}"/>
        </g>`;
    case "gengar":
      return `
        <g id="part-extra">
          <!-- Shadow Spikes & Floating Ghost Orbs -->
          <path d="M100 120 L74 88 L112 104 L106 72 L134 102 L146 72 L172 104 L204 86 L180 124 Z" fill="${pal.dark}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="48" cy="144" r="12" fill="${pal.glow}" opacity="0.72"/>
          <circle cx="234" cy="138" r="10" fill="${pal.accent}" opacity="0.72"/>
          <path d="M168 192 Q216 206 232 172 Q220 186 196 178 Z" fill="${pal.dark}" stroke="${s}" stroke-width="3.5"/>
        </g>`;
    case "bulbasaur":
      return `
        <g id="part-extra">
          <!-- Blooming Back Bulb & Vines -->
          <ellipse cx="140" cy="126" rx="46" ry="34" fill="${pal.accent}" stroke="${s}" stroke-width="4"/>
          <path d="M114 114 Q140 80 166 114" fill="${pal.glow}" stroke="${s}" stroke-width="3.5"/>
          <path d="M98 158 Q56 132 42 98" fill="none" stroke="${pal.dark}" stroke-width="7" stroke-linecap="round"/>
          <path d="M182 158 Q224 132 238 98" fill="none" stroke="${pal.dark}" stroke-width="7" stroke-linecap="round"/>
          <circle cx="42" cy="98" r="7" fill="${pal.glow}" stroke="${s}" stroke-width="2.5"/>
          <circle cx="238" cy="98" r="7" fill="${pal.glow}" stroke="${s}" stroke-width="2.5"/>
        </g>`;
    case "squirtle":
    case "gyarados":
      return `
        <g id="part-extra">
          <!-- Dorsal Fins & Spiral Wave Tail -->
          <polygon points="104,132 72,108 98,150" fill="${pal.accent}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"/>
          <polygon points="176,132 208,108 182,150" fill="${pal.accent}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M166 194 C216 198, 246 164, 224 134 C208 116, 188 134, 202 150" fill="none" stroke="${pal.main}" stroke-width="18" stroke-linecap="round"/>
          <path d="M166 194 C216 198, 246 164, 224 134 C208 116, 188 134, 202 150" fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
        </g>`;
    case "rayquaza":
      return `
        <g id="part-extra">
          <!-- Sky-Dragon Delta Fins -->
          <polygon points="110,136 32,96 52,138 28,158 106,158" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="170,136 248,96 228,138 252,158 174,158" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <line x1="48" y1="118" x2="96" y2="144" stroke="${pal.glow}" stroke-width="5" stroke-linecap="round"/>
          <line x1="232" y1="118" x2="184" y2="144" stroke="${pal.glow}" stroke-width="5" stroke-linecap="round"/>
          <path d="M166 194 Q226 198 248 148 L260 128 L234 138 Z" fill="${pal.dark}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"/>
        </g>`;
    case "greninja":
      return `
        <g id="part-extra">
          <!-- Giant Water Shuriken on Back -->
          <g transform="translate(140 144)">
            <polygon points="0,-64 15,-16 64,0 15,16 0,64 -15,16 -64,0 -15,-16" fill="${pal.glow}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="0" cy="0" r="14" fill="${pal.accent}" stroke="${s}" stroke-width="3"/>
          </g>
        </g>`;
    case "mewtwo":
    case "gardevoir":
      return `
        <g id="part-extra">
          <!-- Psychic Energy Orbs & Curving Tail -->
          <path d="M160 198 C218 214, 248 158, 224 122" fill="none" stroke="${pal.accent}" stroke-width="14" stroke-linecap="round"/>
          <circle cx="224" cy="120" r="13" fill="${pal.glow}" stroke="${s}" stroke-width="3.5"/>
          <circle cx="54" cy="122" r="11" fill="${pal.glow}" opacity="0.85" stroke="${s}" stroke-width="3"/>
          <circle cx="228" cy="182" r="9" fill="${pal.accent}" opacity="0.8" stroke="${s}" stroke-width="2.5"/>
        </g>`;
    case "sylveon":
    case "eevee":
    case "umbreon":
    default:
      return `
        <g id="part-extra">
          <!-- Fluffy / Ribbon Tail & Rings -->
          <path d="M166 196 C206 202, 246 164, 232 126 C214 114, 190 132, 196 154 C198 168, 184 180, 166 184 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M214 126 C228 122, 238 134, 230 148 C220 146, 212 136, 214 126 Z" fill="${pal.belly}"/>
          <path d="M104 134 Q60 110 46 146" fill="none" stroke="${pal.accent}" stroke-width="8" stroke-linecap="round"/>
          <path d="M176 134 Q220 110 234 146" fill="none" stroke="${pal.accent}" stroke-width="8" stroke-linecap="round"/>
        </g>`;
  }
}

function drawBodyPart(arch, pal) {
  const s = "#152033";
  switch (arch) {
    case "snorlax":
      return `
        <g id="part-body">
          <ellipse cx="140" cy="170" rx="54" ry="50" fill="${pal.main}" stroke="${s}" stroke-width="4.5"/>
          <ellipse cx="140" cy="176" rx="39" ry="36" fill="${pal.belly}"/>
          <!-- Short Strong Arms & Feet -->
          <ellipse cx="86" cy="156" rx="16" ry="12" transform="rotate(-22 86 156)" fill="${pal.main}" stroke="${s}" stroke-width="4"/>
          <ellipse cx="194" cy="156" rx="16" ry="12" transform="rotate(22 194 156)" fill="${pal.main}" stroke="${s}" stroke-width="4"/>
          <ellipse cx="110" cy="218" rx="18" ry="12" fill="${pal.belly}" stroke="${s}" stroke-width="4"/>
          <ellipse cx="170" cy="218" rx="18" ry="12" fill="${pal.belly}" stroke="${s}" stroke-width="4"/>
        </g>`;
    case "squirtle":
      return `
        <g id="part-body">
          <ellipse cx="140" cy="168" rx="44" ry="44" fill="${pal.dark}" stroke="${s}" stroke-width="4.5"/>
          <ellipse cx="140" cy="168" rx="32" ry="34" fill="${pal.belly}" stroke="${s}" stroke-width="3.5"/>
          <line x1="112" y1="164" x2="168" y2="164" stroke="${s}" stroke-width="2.5" opacity="0.45"/>
          <line x1="140" y1="136" x2="140" y2="198" stroke="${s}" stroke-width="2.5" opacity="0.45"/>
          <path d="M98 152 L74 166 L86 176 L106 164 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M182 152 L206 166 L194 176 L174 164 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <ellipse cx="114" cy="216" rx="15" ry="11" fill="${pal.main}" stroke="${s}" stroke-width="4"/>
          <ellipse cx="166" cy="216" rx="15" ry="11" fill="${pal.main}" stroke="${s}" stroke-width="4"/>
        </g>`;
    case "lucario":
    case "greninja":
      return `
        <g id="part-body">
          <!-- Athletic Fighter Torso with Chest Spike / Scarf -->
          <path d="M114 120 L166 120 L174 172 L156 206 L124 206 L106 172 Z" fill="${pal.main}" stroke="${s}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M126 124 L154 124 L148 176 L132 176 Z" fill="${pal.belly}"/>
          <polygon points="140,136 146,152 134,152" fill="${pal.glow}" stroke="${s}" stroke-width="2.5"/>
          <!-- Agile Arms -->
          <path d="M110 128 L76 162 L88 172 L116 144 Z" fill="${pal.dark}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M170 128 L204 162 L192 172 L164 144 Z" fill="${pal.dark}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <!-- Legs -->
          <path d="M120 200 L110 226 L128 226 L134 202 Z" fill="${pal.dark}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M160 200 L170 226 L152 226 L146 202 Z" fill="${pal.dark}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
        </g>`;
    case "gardevoir":
      return `
        <g id="part-body">
          <!-- Flowing Gown Torso -->
          <path d="M122 120 L158 120 L186 222 Q140 232 94 222 Z" fill="${pal.belly}" stroke="${s}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M126 122 L154 122 L164 182 Q140 192 116 182 Z" fill="${pal.main}"/>
          <polygon points="140,132 146,152 134,152" fill="${pal.accent}" stroke="${s}" stroke-width="2.5"/>
          <path d="M120 128 L80 160 L90 168 L124 142 Z" fill="${pal.main}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M160 128 L200 160 L190 168 L156 142 Z" fill="${pal.main}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"/>
        </g>`;
    case "gyarados":
    case "rayquaza":
      return `
        <g id="part-body">
          <!-- Coiled Serpent Dragon Body -->
          <path d="M120 122 C96 156, 178 168, 152 204 C132 224, 92 214, 102 192" fill="none" stroke="${pal.main}" stroke-width="34" stroke-linecap="round"/>
          <path d="M120 122 C96 156, 178 168, 152 204 C132 224, 92 214, 102 192" fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
          <ellipse cx="140" cy="148" rx="22" ry="18" fill="${pal.belly}" stroke="${s}" stroke-width="3"/>
          <circle cx="152" cy="190" r="8" fill="${pal.glow}" stroke="${s}" stroke-width="2.5"/>
        </g>`;
    case "charizard":
    case "dragonite":
    case "mewtwo":
    case "gengar":
    default:
      return `
        <g id="part-body">
          <!-- Sturdy Dragon / Monster Torso -->
          <ellipse cx="140" cy="166" rx="42" ry="44" fill="${pal.main}" stroke="${s}" stroke-width="4.5"/>
          <ellipse cx="140" cy="172" rx="27" ry="31" fill="${pal.belly}"/>
          <!-- Arms with Claws -->
          <path d="M100 144 L72 158 L82 170 L108 158 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M180 144 L208 158 L198 170 L172 158 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <!-- Feet -->
          <ellipse cx="116" cy="214" rx="16" ry="11" fill="${pal.dark}" stroke="${s}" stroke-width="4"/>
          <ellipse cx="164" cy="214" rx="16" ry="11" fill="${pal.dark}" stroke="${s}" stroke-width="4"/>
        </g>`;
  }
}

function drawHeadPart(arch, pal) {
  const s = "#152033";
  const eyes = `
    <ellipse cx="122" cy="88" rx="7.5" ry="9.5" fill="${pal.eye}"/>
    <ellipse cx="158" cy="88" rx="7.5" ry="9.5" fill="${pal.eye}"/>
    <circle cx="120" cy="85" r="2.8" fill="#ffffff"/>
    <circle cx="156" cy="85" r="2.8" fill="#ffffff"/>`;

  switch (arch) {
    case "pikachu":
      return `
        <g id="part-head">
          <!-- Tall Lightning Ears -->
          <path d="M112 66 L82 20 L124 52 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="82,20 96,42 106,36" fill="${s}"/>
          <path d="M168 66 L198 20 L156 52 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="198,20 184,42 174,36" fill="${s}"/>
          <!-- Head -->
          <ellipse cx="140" cy="88" rx="40" ry="34" fill="${pal.main}" stroke="${s}" stroke-width="4.5"/>
          ${eyes}
          <!-- Spark Cheeks & Smile -->
          <circle cx="107" cy="98" r="8" fill="${pal.accent}"/>
          <circle cx="173" cy="98" r="8" fill="${pal.accent}"/>
          <path d="M132 102 Q140 109 148 102" fill="none" stroke="${s}" stroke-width="3.2" stroke-linecap="round"/>
        </g>`;
    case "charizard":
    case "dragonite":
      return `
        <g id="part-head">
          <!-- Sweeping Dragon Horns -->
          <path d="M116 62 L92 22 L128 54 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M164 62 L188 22 L152 54 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <!-- Dragon Head & Snout -->
          <ellipse cx="140" cy="86" rx="38" ry="34" fill="${pal.main}" stroke="${s}" stroke-width="4.5"/>
          <ellipse cx="140" cy="100" rx="22" ry="14" fill="${pal.belly}" stroke="${s}" stroke-width="3"/>
          ${eyes}
          <path d="M128 104 Q140 112 152 104" fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round"/>
        </g>`;
    case "gengar":
      return `
        <g id="part-head">
          <!-- Spiky Shadow Crown & Ears -->
          <path d="M104 72 L86 28 L122 56 L140 34 L158 56 L194 28 L176 72 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <ellipse cx="140" cy="88" rx="42" ry="34" fill="${pal.main}" stroke="${s}" stroke-width="4.5"/>
          <!-- Sharp Glowing Eyes -->
          <polygon points="110,80 132,88 114,96" fill="${pal.accent}" stroke="${s}" stroke-width="2.5"/>
          <polygon points="170,80 148,88 166,96" fill="${pal.accent}" stroke="${s}" stroke-width="2.5"/>
          <!-- Big Mischievous Grin -->
          <path d="M114 102 Q140 118 166 102 Q140 107 114 102 Z" fill="#ffffff" stroke="${s}" stroke-width="3"/>
        </g>`;
    case "mewtwo":
      return `
        <g id="part-head">
          <!-- Curved Psychic Horns -->
          <path d="M118 60 Q100 28 114 22 Q126 30 128 56 Z" fill="${pal.dark}" stroke="${s}" stroke-width="4"/>
          <path d="M162 60 Q180 28 166 22 Q154 30 152 56 Z" fill="${pal.dark}" stroke="${s}" stroke-width="4"/>
          <ellipse cx="140" cy="86" rx="36" ry="34" fill="${pal.belly}" stroke="${s}" stroke-width="4.5"/>
          <circle cx="140" cy="68" r="5" fill="${pal.glow}"/>
          ${eyes}
          <path d="M132 104 L148 104" stroke="${s}" stroke-width="3" stroke-linecap="round"/>
        </g>`;
    case "lucario":
      return `
        <g id="part-head">
          <!-- Jackal Ears & Aura Sensors -->
          <polygon points="116,60 102,16 130,52" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="164,60 178,16 150,52" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M104 88 L82 114 L96 118 L112 96 Z" fill="${pal.dark}" stroke="${s}" stroke-width="3.5"/>
          <path d="M176 88 L198 114 L184 118 L168 96 Z" fill="${pal.dark}" stroke="${s}" stroke-width="3.5"/>
          <ellipse cx="140" cy="86" rx="35" ry="32" fill="${pal.main}" stroke="${s}" stroke-width="4.5"/>
          <path d="M108 82 Q140 94 172 82" fill="none" stroke="${pal.dark}" stroke-width="7"/>
          ${eyes}
          <ellipse cx="140" cy="100" rx="14" ry="9" fill="${pal.belly}" stroke="${s}" stroke-width="2.5"/>
        </g>`;
    case "gyarados":
    case "rayquaza":
      return `
        <g id="part-head">
          <!-- Sea/Sky Serpent Crest & Barbels -->
          <polygon points="122,58 110,20 140,48 170,20 158,58" fill="${pal.accent}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M104 96 Q74 106 64 128" fill="none" stroke="${pal.glow}" stroke-width="5" stroke-linecap="round"/>
          <path d="M176 96 Q206 106 216 128" fill="none" stroke="${pal.glow}" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="140" cy="86" rx="39" ry="32" fill="${pal.main}" stroke="${s}" stroke-width="4.5"/>
          ${eyes}
          <path d="M118 104 L126 112 L134 104 L146 104 L154 112 L162 104" fill="#ffffff" stroke="${s}" stroke-width="2.5" stroke-linejoin="round"/>
        </g>`;
    case "umbreon":
    case "sylveon":
    case "eevee":
    default:
      return `
        <g id="part-head">
          <!-- Sleek Fox Ears with Glowing Rings -->
          <path d="M114 66 L84 22 L126 54 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M166 66 L196 22 L154 54 Z" fill="${pal.main}" stroke="${s}" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="102" cy="40" r="5" fill="${pal.glow}"/>
          <circle cx="178" cy="40" r="5" fill="${pal.glow}"/>
          <ellipse cx="140" cy="88" rx="38" ry="33" fill="${pal.main}" stroke="${s}" stroke-width="4.5"/>
          <circle cx="140" cy="68" r="6" fill="none" stroke="${pal.glow}" stroke-width="3.5"/>
          ${eyes}
          <path d="M132 102 Q140 108 148 102" fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round"/>
        </g>`;
  }
}

function buildFusionSVG(parents, pal) {
  const headArch = getArchetype(parents[0]);
  const bodyArch = getArchetype(parents[1]);
  const extraArch = getArchetype(parents[2] || parents[1]);

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 260" class="fusion-creature-svg">
      <defs>
        <radialGradient id="auraGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${pal.glow}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="${pal.glow}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="140" cy="136" r="108" fill="url(#auraGrad)"/>
      <ellipse cx="140" cy="230" rx="68" ry="12" fill="rgba(15, 23, 42, 0.22)"/>
      ${drawExtraBackPart(extraArch, pal)}
      ${drawBodyPart(bodyArch, pal)}
      ${drawHeadPart(headArch, pal)}
    </svg>`;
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
    ? `${headName} Head + ${bodyName} Body + ${extraName} Wings/Tail`
    : `${headName} Head + ${bodyName} Body`;

  const story = `Fused with ${partText} in a ${pal.label} form! Gains ${uniqueTypes.join(" / ").toUpperCase()} power.`;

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
    btn.innerHTML = `<span class="swatch-dot" style="background:linear-gradient(135deg, ${pal.main}, ${pal.accent})"></span><span>${pal.label}</span>`;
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
        <img src="${ARTWORK_URL(p.id)}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" />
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
    pixelImg.style.filter = palette.hue ? `hue-rotate(${palette.hue}deg) saturate(1.25)` : "none";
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

  fuseBtn.addEventListener("click", () => {
    if (!state.slots[0] || !state.slots[1] || state.isFusing) return;
    const chosen = state.slots.filter(Boolean);

    state.isFusing = true;
    fuseBtn.disabled = true;
    chamberEl.classList.add("cooking");
    potStatus.textContent = "Assembling body parts & applying fusion color... 🧬✨";

    setTimeout(() => {
      chamberEl.classList.remove("cooking");
      state.isFusing = false;
      fuseBtn.disabled = false;
      const fusion = buildFusionPokemon(chosen, state.selectedColor);
      state.currentFusion = fusion;
      renderFusionResult(fusion);
      potStatus.textContent = `Success! ${fusion.name} was born!`;
    }, 950);
  });
}

function renderFusionResult(fusion) {
  document.getElementById("creation-empty").classList.add("hidden");
  document.getElementById("creation-result").classList.remove("hidden");

  const parents = fusion.parents || [];
  const pal = fusion.palette || FUSION_PALETTES[1];

  document.getElementById("fusion-tier").textContent = `✨ ${parents.length}-Part Fusion`;
  document.getElementById("fusion-name-input").value = fusion.name;
  document.getElementById("fusion-parents").textContent = fusion.partText;
  document.getElementById("fusion-types").innerHTML = renderTypeBadges(fusion.types);
  document.getElementById("fusion-move").innerHTML = `⚡ Signature Move: <strong>${fusion.move}</strong>`;
  document.getElementById("fusion-ability").innerHTML = `🛡️ Special Power: <strong>${fusion.ability}</strong>`;
  document.getElementById("fusion-story").textContent = fusion.story;

  document.getElementById("fusion-svg-host").innerHTML = buildFusionSVG(parents, pal);
  checkInfiniteFusionSprite(parents[0].id, parents[1].id, pal);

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
}

function initResultActions() {
  document.getElementById("fusion-name-input").addEventListener("input", (e) => {
    if (state.currentFusion) {
      state.currentFusion.name = e.target.value.trim() || "Mysterymon";
    }
  });

  document.getElementById("btn-download-png").addEventListener("click", () => {
    const svgEl = document.querySelector("#fusion-svg-host svg");
    if (!svgEl || !state.currentFusion) return;
    const xml = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 560;
      canvas.height = 520;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, 560, 520);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${state.currentFusion.name.toLowerCase()}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = url;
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
        <img src="${ARTWORK_URL(p.id)}" alt="${p.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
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
      statusEl.textContent = "Showing popular Pokémon.";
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

  statusEl.textContent = "Tap any Pokémon below to assign it to the active body part.";
  renderPicker(STARTER_POKEMON);
}

function renderVault() {
  const grid = document.getElementById("cookbook-grid");
  document.getElementById("cookbook-count").textContent = String(state.vault.length);

  if (state.vault.length === 0) {
    grid.innerHTML = `<p class="empty-note">No fusions saved yet. Build your first body-part Pokémon above!</p>`;
    return;
  }

  grid.innerHTML = "";
  state.vault.forEach((item, idx) => {
    const parents = item.parents || [];
    const pal = item.palette || FUSION_PALETTES[1];
    const card = document.createElement("article");
    card.className = "poke-card cookbook-card";
    card.innerHTML = `
      <span class="poke-num">${parents.length}-Part</span>
      <div class="vault-svg-thumb">${buildFusionSVG(parents, pal)}</div>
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
