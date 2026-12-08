const ARTWORK_URL = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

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

const MOVE_PREFIX = {
  electric: "Volt",
  fire: "Blaze",
  water: "Hydro",
  grass: "Solar",
  psychic: "Cosmic",
  ghost: "Shadow",
  dragon: "Draco",
  fairy: "Starlight",
  fighting: "Aura",
  dark: "Night",
  steel: "Iron",
  flying: "Sky",
  poison: "Venom",
  normal: "Hyper",
  ice: "Frost",
  ground: "Terra",
  rock: "Meteor",
  bug: "Swarm",
};

const MOVE_SUFFIX = [
  "Burst",
  "Cyclone",
  "Strike",
  "Nova",
  "Tempest",
  "Fusion",
  "Cannon",
  "Pulse",
];

const STORAGE_KEYS = {
  theme: "pw_theme_v1",
  team: "pw_dream_team_v1",
  vault: "pw_fusion_vault_v1",
};

const state = {
  slots: [null, null, null],
  activeSlot: 0,
  isFusing: false,
  currentFusion: null,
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
    const target = e.target.closest(".btn, .ingredient-slot");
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

/* ---------------- Name & Hybrid Fusion Generator ---------------- */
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

function buildFusionPokemon(selected) {
  const name = blendPokemonName(selected);
  const uniqueTypes = [...new Set(selected.flatMap((p) => p.types))].slice(0, 3);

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
  const suffix = MOVE_SUFFIX[(selected.reduce((a, p) => a + p.id, 0)) % MOVE_SUFFIX.length];
  const move = secondPrefix ? `${prefix} ${secondPrefix} ${suffix}` : `${prefix} ${suffix}`;

  const parentNames = selected.map((p) => capitalize(p.name));
  const parentText =
    parentNames.length === 2
      ? `${parentNames[0]} + ${parentNames[1]}`
      : `${parentNames[0]} + ${parentNames[1]} + ${parentNames[2]}`;

  const story = `Created in Pokémon Fusion by blending ${parentText}! It channels ${uniqueTypes.join(" / ").toUpperCase()} energy whenever it unleashes ${move}.`;

  return {
    uid: `fusion-${Date.now()}`,
    name,
    parents: selected.map((p) => ({ id: p.id, name: p.name, types: p.types })),
    types: uniqueTypes,
    stats,
    move,
    story,
    parentText,
  };
}

/* ---------------- Slots & Chamber Rendering ---------------- */
function setActiveSlot(idx) {
  state.activeSlot = idx;
  [0, 1, 2].forEach((i) => {
    document.getElementById(`slot-${i}`).classList.toggle("active", i === idx);
  });
  const label = idx === 2 ? "Pokémon 3 (Optional)" : `Pokémon ${idx + 1}`;
  document.getElementById("active-slot-label").innerHTML = `Currently filling: <strong>${label}</strong>`;
}

function renderSlots() {
  state.slots.forEach((p, i) => {
    const slotEl = document.getElementById(`slot-${i}`);
    const bodyEl = document.getElementById(`slot-body-${i}`);
    if (p) {
      slotEl.classList.add("filled");
      bodyEl.innerHTML = `
        <img src="${ARTWORK_URL(p.id)}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" />
        <strong>${capitalize(p.name)}</strong>
        <span class="slot-remove" data-remove="${i}" title="Remove">✕ Remove</span>
      `;
    } else {
      slotEl.classList.remove("filled");
      bodyEl.innerHTML = `
        <span class="slot-plus">+</span>
        <small>${i === 2 ? "Tap to add 3rd" : "Tap to choose"}</small>
      `;
    }
  });

  const chosen = state.slots.filter(Boolean);
  const fuseBtn = document.getElementById("btn-cook");
  const potStatus = document.getElementById("pot-status");
  fuseBtn.disabled = chosen.length < 2 || state.isFusing;

  if (chosen.length === 0) {
    potStatus.textContent = "Pick at least 2 Pokémon below to start fusing!";
  } else if (chosen.length === 1) {
    potStatus.textContent = `${capitalize(chosen[0].name)} is ready! Pick at least 1 more Pokémon.`;
  } else {
    potStatus.textContent = `Ready to fuse ${chosen.map((p) => capitalize(p.name)).join(" + ")}!`;
  }
}

function pickPokemon(pokemon) {
  state.slots[state.activeSlot] = pokemon;
  const nextEmpty = state.slots.findIndex((s) => s === null);
  if (nextEmpty !== -1) {
    setActiveSlot(nextEmpty);
  }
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

/* ---------------- Fusion Animation & Result ---------------- */
function initFuseButton() {
  const fuseBtn = document.getElementById("btn-cook");
  const chamberEl = document.getElementById("fusion-pot");
  const potStatus = document.getElementById("pot-status");

  fuseBtn.addEventListener("click", () => {
    const chosen = state.slots.filter(Boolean);
    if (chosen.length < 2 || state.isFusing) return;

    state.isFusing = true;
    fuseBtn.disabled = true;
    chamberEl.classList.add("cooking");
    potStatus.textContent = "Fusing Pokémon DNA & energy in the chamber... ✨🌀";

    setTimeout(() => {
      chamberEl.classList.remove("cooking");
      state.isFusing = false;
      fuseBtn.disabled = false;
      const fusion = buildFusionPokemon(chosen);
      state.currentFusion = fusion;
      renderFusionResult(fusion);
      potStatus.textContent = `Success! You created ${fusion.name}!`;
    }, 1050);
  });
}

function renderFusionResult(fusion) {
  document.getElementById("creation-empty").classList.add("hidden");
  document.getElementById("creation-result").classList.remove("hidden");

  const parents = fusion.parents || [];
  document.getElementById("fusion-tier").textContent = `✨ ${parents.length}-Pokémon Fusion`;
  document.getElementById("fusion-dna").textContent = `#${parents.map((p) => p.id).join("-")}`;
  document.getElementById("fusion-name-input").value = fusion.name;
  document.getElementById("fusion-parents").textContent = `Mixed from: ${fusion.parentText}`;
  document.getElementById("fusion-types").innerHTML = renderTypeBadges(fusion.types);
  document.getElementById("fusion-move").innerHTML = `⚡ Signature Move: <strong>${fusion.move}</strong>`;
  document.getElementById("fusion-story").textContent = fusion.story;

  const spriteWrap = document.getElementById("fusion-sprites");
  spriteWrap.className = `fusion-sprites count-${parents.length}`;
  spriteWrap.innerHTML = parents
    .map(
      (p, idx) =>
        `<img src="${ARTWORK_URL(p.id)}" alt="${p.name}" class="fusion-layer layer-${idx}" onerror="this.src='${FALLBACK_IMG}'" />`
    )
    .join("");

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
    alert(`${customName} joined your Dream Team! Open My Team on the home page to see it.`);
  });
}

/* ---------------- Picker & Fusion Vault ---------------- */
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
        <button type="button" class="btn btn-ghost card-add-btn">✨ Add to Fusion</button>
      `;
      card.addEventListener("click", () => pickPokemon(p));
      grid.appendChild(card);
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = input.value.trim().toLowerCase();
    if (!query) {
      statusEl.textContent = "Showing popular Pokémon for fusion.";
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
      statusEl.textContent = `Found ${capitalize(mapped.name)}! Click it to add to your fusion slot.`;
      renderPicker([mapped]);
    } catch {
      statusEl.textContent = `Could not find "${query}". Try another Pokémon name or number (1–1025).`;
      grid.innerHTML = "";
    }
  });

  statusEl.textContent = "Tap any Pokémon below to place it into the active fusion slot.";
  renderPicker(STARTER_POKEMON);
}

function renderVault() {
  const grid = document.getElementById("cookbook-grid");
  document.getElementById("cookbook-count").textContent = String(state.vault.length);

  if (state.vault.length === 0) {
    grid.innerHTML = `<p class="empty-note">No hybrid Pokémon saved yet. Fuse your first creation above!</p>`;
    return;
  }

  grid.innerHTML = "";
  state.vault.forEach((item, idx) => {
    const parents = item.parents || [];
    const card = document.createElement("article");
    card.className = "poke-card cookbook-card";
    card.innerHTML = `
      <span class="poke-num">${parents.length}-Mix</span>
      <div class="mini-fusion-thumbs">
        ${parents
          .map(
            (p) =>
              `<img src="${ARTWORK_URL(p.id)}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" />`
          )
          .join("")}
      </div>
      <h3>${item.name}</h3>
      <small class="empty-note">${item.parentText}</small>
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
  initSlots();
  initFuseButton();
  initResultActions();
  initPicker();
  initVault();
});
