const ARTWORK_URL = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#fff" stroke="#1b2432" stroke-width="6"/><path d="M8 60 A52 52 0 0 1 112 60 Z" fill="#e3350d" stroke="#1b2432" stroke-width="6"/><line x1="8" y1="60" x2="112" y2="60" stroke="#1b2432" stroke-width="6"/><circle cx="60" cy="60" r="14" fill="#fff" stroke="#1b2432" stroke-width="6"/></svg>`
  );

const FEATURED_POKEMON = [
  { id: 25, name: "pikachu", types: ["electric"], height: "0.4 m", weight: "6.0 kg", abilities: ["Static", "Lightning Rod"], stats: { hp: 35, atk: 55, def: 40, spd: 90 }, fact: "Stores electricity in its bright red cheeks and zaps berries to roast them!" },
  { id: 6, name: "charizard", types: ["fire", "flying"], height: "1.7 m", weight: "90.5 kg", abilities: ["Blaze", "Solar Power"], stats: { hp: 78, atk: 84, def: 78, spd: 100 }, fact: "Its tail flame burns hotter whenever it faces tough opponents." },
  { id: 1, name: "bulbasaur", types: ["grass", "poison"], height: "0.7 m", weight: "6.9 kg", abilities: ["Overgrow", "Chlorophyll"], stats: { hp: 45, atk: 49, def: 49, spd: 45 }, fact: "The seed on its back absorbs sunlight so it can nap happily for days." },
  { id: 7, name: "squirtle", types: ["water"], height: "0.5 m", weight: "9.0 kg", abilities: ["Torrent", "Rain Dish"], stats: { hp: 44, atk: 48, def: 65, spd: 43 }, fact: "Pulls its head into its rounded shell to swim at high speed." },
  { id: 133, name: "eevee", types: ["normal"], height: "0.3 m", weight: "6.5 kg", abilities: ["Run Away", "Adaptability"], stats: { hp: 55, atk: 55, def: 50, spd: 55 }, fact: "Can evolve into eight different Pokémon depending on its surroundings!" },
  { id: 94, name: "gengar", types: ["ghost", "poison"], height: "1.5 m", weight: "40.5 kg", abilities: ["Cursed Body"], stats: { hp: 60, atk: 65, def: 60, spd: 110 }, fact: "Loves hiding inside shadows and playing harmless spooky pranks." },
  { id: 448, name: "lucario", types: ["fighting", "steel"], height: "1.2 m", weight: "54.0 kg", abilities: ["Steadfast", "Inner Focus"], stats: { hp: 70, atk: 110, def: 70, spd: 90 }, fact: "Reads the aura of people and Pokémon from over half a mile away." },
  { id: 143, name: "snorlax", types: ["normal"], height: "2.1 m", weight: "460.0 kg", abilities: ["Immunity", "Thick Fat"], stats: { hp: 160, atk: 110, def: 65, spd: 30 }, fact: "Eats nearly 900 pounds of food a day, then takes a giant nap!" },
  { id: 150, name: "mewtwo", types: ["psychic"], height: "2.0 m", weight: "122.0 kg", abilities: ["Pressure", "Unnerve"], stats: { hp: 106, atk: 110, def: 90, spd: 130 }, fact: "A legendary Psychic Pokémon with incredible telekinetic power." },
  { id: 282, name: "gardevoir", types: ["psychic", "fairy"], height: "1.6 m", weight: "48.4 kg", abilities: ["Synchronize", "Trace"], stats: { hp: 68, atk: 65, def: 65, spd: 80 }, fact: "Protects its trainer with all its psychic energy." },
  { id: 130, name: "gyarados", types: ["water", "flying"], height: "6.5 m", weight: "235.0 kg", abilities: ["Intimidate", "Moxie"], stats: { hp: 95, atk: 125, def: 79, spd: 81 }, fact: "Evolves from humble Magikarp into a towering sea dragon!" },
  { id: 149, name: "dragonite", types: ["dragon", "flying"], height: "2.2 m", weight: "210.0 kg", abilities: ["Inner Focus", "Multiscale"], stats: { hp: 91, atk: 134, def: 95, spd: 80 }, fact: "A gentle giant that can circle the globe in just 16 hours." },
  { id: 384, name: "rayquaza", types: ["dragon", "flying"], height: "7.0 m", weight: "206.5 kg", abilities: ["Air Lock"], stats: { hp: 105, atk: 150, def: 90, spd: 95 }, fact: "Lives high in the ozone layer above the clouds." },
  { id: 658, name: "greninja", types: ["water", "dark"], height: "1.5 m", weight: "40.0 kg", abilities: ["Torrent", "Protean"], stats: { hp: 72, atk: 95, def: 67, spd: 122 }, fact: "Moves as fast as a ninja and throws stars made of compressed water." },
  { id: 700, name: "sylveon", types: ["fairy"], height: "1.0 m", weight: "23.5 kg", abilities: ["Cute Charm", "Pixilate"], stats: { hp: 95, atk: 65, def: 65, spd: 60 }, fact: "Wraps its ribbon-like feelers around its trainer's arm to share calm feelings." },
  { id: 197, name: "umbreon", types: ["dark"], height: "1.0 m", weight: "27.0 kg", abilities: ["Synchronize", "Inner Focus"], stats: { hp: 95, atk: 65, def: 110, spd: 65 }, fact: "Its golden rings glow softly in the moonlight." },
];

const WILD_POOL = [
  { id: 25, name: "pikachu", types: ["electric"], rarity: "Common", baseRate: 0.72 },
  { id: 133, name: "eevee", types: ["normal"], rarity: "Common", baseRate: 0.72 },
  { id: 1, name: "bulbasaur", types: ["grass", "poison"], rarity: "Common", baseRate: 0.68 },
  { id: 4, name: "charmander", types: ["fire"], rarity: "Common", baseRate: 0.68 },
  { id: 7, name: "squirtle", types: ["water"], rarity: "Common", baseRate: 0.68 },
  { id: 39, name: "jigglypuff", types: ["normal", "fairy"], rarity: "Common", baseRate: 0.75 },
  { id: 52, name: "meowth", types: ["normal"], rarity: "Common", baseRate: 0.75 },
  { id: 54, name: "psyduck", types: ["water"], rarity: "Common", baseRate: 0.75 },
  { id: 94, name: "gengar", types: ["ghost", "poison"], rarity: "Rare", baseRate: 0.5 },
  { id: 448, name: "lucario", types: ["fighting", "steel"], rarity: "Rare", baseRate: 0.48 },
  { id: 143, name: "snorlax", types: ["normal"], rarity: "Rare", baseRate: 0.48 },
  { id: 149, name: "dragonite", types: ["dragon", "flying"], rarity: "Rare", baseRate: 0.45 },
  { id: 150, name: "mewtwo", types: ["psychic"], rarity: "Legendary", baseRate: 0.28 },
  { id: 384, name: "rayquaza", types: ["dragon", "flying"], rarity: "Legendary", baseRate: 0.28 },
  { id: 249, name: "lugia", types: ["psychic", "flying"], rarity: "Legendary", baseRate: 0.28 },
];

const TYPE_GUIDE = {
  electric: { strong: ["water", "flying"], weak: ["ground"] },
  fire: { strong: ["grass", "ice", "bug", "steel"], weak: ["water", "ground", "rock"] },
  water: { strong: ["fire", "ground", "rock"], weak: ["electric", "grass"] },
  grass: { strong: ["water", "ground", "rock"], weak: ["fire", "ice", "flying", "bug"] },
  psychic: { strong: ["fighting", "poison"], weak: ["bug", "ghost", "dark"] },
  ghost: { strong: ["psychic", "ghost"], weak: ["ghost", "dark"] },
  dragon: { strong: ["dragon"], weak: ["ice", "dragon", "fairy"] },
  fairy: { strong: ["fighting", "dragon", "dark"], weak: ["poison", "steel"] },
  fighting: { strong: ["normal", "ice", "rock", "dark", "steel"], weak: ["flying", "psychic", "fairy"] },
  dark: { strong: ["psychic", "ghost"], weak: ["fighting", "bug", "fairy"] },
};

const STORAGE_KEYS = {
  bag: "pw_caught_bag_v1",
  team: "pw_dream_team_v1",
  friendship: "pw_pika_friendship_v1",
  theme: "pw_theme_v1",
};

const state = {
  bag: loadJSON(STORAGE_KEYS.bag, []),
  team: loadJSON(STORAGE_KEYS.team, []),
  friendship: Number(localStorage.getItem(STORAGE_KEYS.friendship) || 10),
  activeEncounter: null,
  isThrowing: false,
  activeFilter: "all",
  activeModalPokemon: null,
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(state.bag));
  localStorage.setItem(STORAGE_KEYS.team, JSON.stringify(state.team));
  localStorage.setItem(STORAGE_KEYS.friendship, String(state.friendship));
}

function formatId(id) {
  return `#${String(id).padStart(3, "0")}`;
}

function setImgWithFallback(imgEl, id, altText) {
  imgEl.alt = altText;
  imgEl.src = ARTWORK_URL(id);
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = FALLBACK_IMG;
  };
}

function renderTypeBadges(types) {
  return types
    .map((t) => `<span class="type-badge type-${t}">${t}</span>`)
    .join("");
}

/* ---------------- Theme Toggle ---------------- */
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  if (saved === "dark") {
    document.body.classList.add("dark");
  }
  updateThemeButton();

  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem(STORAGE_KEYS.theme, isDark ? "dark" : "light");
    updateThemeButton();
  });
}

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark");
  document.getElementById("theme-icon").textContent = isDark ? "☀️" : "🌙";
}

/* ---------------- Pikachu Buddy ---------------- */
function initBuddy() {
  const pikaImg = document.getElementById("pikachu-img");
  const sparkRing = document.getElementById("spark-ring");
  const speechEl = document.getElementById("pikachu-speech");
  const moodEl = document.getElementById("pikachu-mood");

  function animatePika(cls, message, mood, points) {
    pikaImg.classList.remove("bounce", "zap");
    sparkRing.classList.remove("active");
    void pikaImg.offsetWidth;
    pikaImg.classList.add(cls);
    if (cls === "zap") {
      sparkRing.classList.add("active");
    }
    speechEl.textContent = message;
    moodEl.textContent = mood;
    state.friendship += points;
    saveState();
    updateTrainerStats();
  }

  document.getElementById("btn-pet").addEventListener("click", () => {
    const lines = [
      '"Pika-pika! That feels awesome!"',
      '"Piii~ Pikachu is wagging its tail!"',
      '"Chuuu! Best trainer ever!"',
    ];
    const line = lines[Math.floor(Math.random() * lines.length)];
    animatePika("bounce", line, "Loved 💛", 5);
  });

  document.getElementById("btn-berry").addEventListener("click", () => {
    const berries = ["Oran Berry", "Sitrus Berry", "Sweet Poffin"];
    const berry = berries[Math.floor(Math.random() * berries.length)];
    animatePika("bounce", `"Yum! Pikachu loved the ${berry}!"`, "Full & Happy 🫐", 8);
  });

  document.getElementById("btn-thunder").addEventListener("click", () => {
    animatePika("zap", '"PIKAAA-CHUUUUU!! ⚡ 100,000 Volts!"', "Super Charged ⚡", 10);
  });
}

/* ---------------- Trainer Stats ---------------- */
function updateTrainerStats() {
  document.getElementById("caught-count").textContent = String(state.bag.length);
  document.getElementById("team-count").textContent = `${state.team.length} / 6`;
  const level = Math.max(1, Math.floor(state.friendship / 25) + 1);
  document.getElementById("friendship-score").textContent = `Lv. ${level}`;
}

/* ---------------- Wild Catch Mini-Game ---------------- */
function initWildGame() {
  const btnSearch = document.getElementById("btn-search-grass");
  const ballBtns = Array.from(document.querySelectorAll(".ball-btn"));
  const emptyBox = document.getElementById("encounter-empty");
  const activeBox = document.getElementById("encounter-active");
  const wildImg = document.getElementById("wild-img");
  const wildName = document.getElementById("wild-name");
  const wildTypes = document.getElementById("wild-types");
  const wildRarity = document.getElementById("wild-rarity");
  const thrownBall = document.getElementById("thrown-ball");
  const catchMsg = document.getElementById("catch-message");

  function setBallsEnabled(enabled) {
    ballBtns.forEach((btn) => {
      btn.disabled = !enabled;
    });
  }

  btnSearch.addEventListener("click", () => {
    if (state.isThrowing) return;
    const pick = WILD_POOL[Math.floor(Math.random() * WILD_POOL.length)];
    state.activeEncounter = pick;

    emptyBox.classList.add("hidden");
    activeBox.classList.remove("hidden");
    thrownBall.classList.add("hidden");
    wildImg.classList.remove("caught-pop");

    setImgWithFallback(wildImg, pick.id, pick.name);
    wildName.textContent = `Wild ${pick.name.charAt(0).toUpperCase() + pick.name.slice(1)}`;
    wildTypes.innerHTML = renderTypeBadges(pick.types);

    wildRarity.textContent = pick.rarity;
    wildRarity.className = "rarity-tag";
    if (pick.rarity === "Rare") wildRarity.classList.add("rare");
    if (pick.rarity === "Legendary") wildRarity.classList.add("legendary");

    setBallsEnabled(true);
    catchMsg.textContent = `A wild ${pick.name.toUpperCase()} appeared! Pick a Poké Ball to throw!`;
  });

  ballBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!state.activeEncounter || state.isThrowing) return;
      state.isThrowing = true;
      setBallsEnabled(false);

      const ballType = btn.dataset.ball;
      const bonus = ballType === "ultraball" ? 0.32 : ballType === "greatball" ? 0.16 : 0;
      const encounter = state.activeEncounter;

      wildImg.classList.add("caught-pop");
      thrownBall.className = `thrown-ball ${ballType}`;
      thrownBall.classList.remove("hidden");
      catchMsg.textContent = `Throwing ${ballType.replace("ball", " Ball")}... wiggle... wiggle...`;

      setTimeout(() => {
        const success = Math.random() < Math.min(0.95, encounter.baseRate + bonus);
        thrownBall.classList.add("hidden");

        if (success) {
          catchMsg.textContent = `🎉 Gotcha! ${encounter.name.toUpperCase()} was caught and added to your bag!`;
          if (!state.bag.some((p) => p.id === encounter.id)) {
            state.bag.push({
              id: encounter.id,
              name: encounter.name,
              types: encounter.types,
            });
          }
          state.activeEncounter = null;
          saveState();
          renderBag();
          updateTrainerStats();
        } else {
          wildImg.classList.remove("caught-pop");
          catchMsg.textContent = `Oh no! ${encounter.name.toUpperCase()} broke free! Try another ball or search again.`;
          setBallsEnabled(true);
        }
        state.isThrowing = false;
      }, 1150);
    });
  });

  document.getElementById("btn-clear-bag").addEventListener("click", () => {
    state.bag = [];
    saveState();
    renderBag();
    updateTrainerStats();
  });

  renderBag();
}

function renderBag() {
  const list = document.getElementById("caught-bag-list");
  document.getElementById("bag-total").textContent = String(state.bag.length);

  if (state.bag.length === 0) {
    list.innerHTML = `<span class="empty-note">No Pokémon caught yet. Go catch your first!</span>`;
    return;
  }

  list.innerHTML = "";
  state.bag.forEach((p) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "bag-pill";
    pill.title = "Click to add to My Team";
    pill.innerHTML = `<img src="${ARTWORK_URL(p.id)}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" /><span>${p.name}</span>`;
    pill.addEventListener("click", () => addPokemonToTeam(p));
    list.appendChild(pill);
  });
}

/* ---------------- Pokédex Explorer ---------------- */
function initPokedex() {
  const grid = document.getElementById("pokedex-grid");
  const statusEl = document.getElementById("pokedex-status");
  const searchForm = document.getElementById("pokedex-search-form");
  const searchInput = document.getElementById("pokedex-search-input");
  const filterBtns = Array.from(document.querySelectorAll(".filter-chip"));

  function renderCards(list) {
    grid.innerHTML = "";
    if (list.length === 0) {
      statusEl.textContent = "No matching Pokémon in this filter. Try searching by name or number above!";
      return;
    }

    list.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "poke-card";
      card.style.animationDelay = `${Math.min(idx * 45, 360)}ms`;
      card.innerHTML = `
        <span class="poke-num">${formatId(p.id)}</span>
        <img src="${ARTWORK_URL(p.id)}" alt="${p.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
        <h3>${p.name}</h3>
        <div class="type-row">${renderTypeBadges(p.types)}</div>
        <button type="button" class="btn btn-ghost card-add-btn">➕ Add to Team</button>
      `;

      card.querySelector(".card-add-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        addPokemonToTeam(p);
      });

      card.addEventListener("click", () => openPokemonModal(p));
      grid.appendChild(card);
    });
  }

  function applyFilter(type) {
    state.activeFilter = type;
    filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.type === type));
    const filtered =
      type === "all"
        ? FEATURED_POKEMON
        : FEATURED_POKEMON.filter((p) => p.types.includes(type));
    statusEl.textContent = `Showing ${filtered.length} featured Pokémon${type === "all" ? "" : ` (${type})`}.`;
    renderCards(filtered);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.type));
  });

  searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      applyFilter(state.activeFilter);
      return;
    }

    const localMatches = FEATURED_POKEMON.filter(
      (p) => p.name.includes(query) || String(p.id) === query
    );
    if (localMatches.length > 0) {
      statusEl.textContent = `Found ${localMatches.length} result(s) for "${query}".`;
      renderCards(localMatches);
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
        height: `${(data.height / 10).toFixed(1)} m`,
        weight: `${(data.weight / 10).toFixed(1)} kg`,
        abilities: data.abilities.slice(0, 2).map((a) => a.ability.name),
        stats: {
          hp: data.stats[0]?.base_stat ?? 50,
          atk: data.stats[1]?.base_stat ?? 50,
          def: data.stats[2]?.base_stat ?? 50,
          spd: data.stats[5]?.base_stat ?? 50,
        },
        fact: `Discovered via live Pokédex lookup! National Pokédex ${formatId(data.id)}.`,
      };
      statusEl.textContent = `Found ${mapped.name.toUpperCase()} (${formatId(mapped.id)})!`;
      renderCards([mapped]);
    } catch {
      statusEl.textContent = `Could not find "${query}". Check the spelling or enter a number from 1 to 1025.`;
      grid.innerHTML = "";
    }
  });

  applyFilter("all");
}

/* ---------------- Modal ---------------- */
function initModal() {
  const modal = document.getElementById("poke-modal");
  const closeModal = () => modal.classList.add("hidden");

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.getElementById("modal-add-team").addEventListener("click", () => {
    if (state.activeModalPokemon) {
      addPokemonToTeam(state.activeModalPokemon);
      closeModal();
    }
  });
}

function openPokemonModal(p) {
  state.activeModalPokemon = p;
  const modal = document.getElementById("poke-modal");
  setImgWithFallback(document.getElementById("modal-img"), p.id, p.name);
  document.getElementById("modal-id").textContent = formatId(p.id);
  document.getElementById("modal-name").textContent = p.name;
  document.getElementById("modal-types").innerHTML = renderTypeBadges(p.types);
  document.getElementById("modal-fact").textContent = p.fact || "A trusty Pokémon ready for adventure!";
  document.getElementById("modal-height").textContent = p.height || "-";
  document.getElementById("modal-weight").textContent = p.weight || "-";
  document.getElementById("modal-abilities").textContent = (p.abilities || ["-"]).join(", ");

  const stats = p.stats || { hp: 60, atk: 60, def: 60, spd: 60 };
  const statEntries = [
    ["HP", stats.hp],
    ["Attack", stats.atk],
    ["Defense", stats.def],
    ["Speed", stats.spd],
  ];

  document.getElementById("modal-stats").innerHTML = statEntries
    .map(
      ([label, val]) => `
      <div class="stat-row">
        <span>${label}</span>
        <strong>${val}</strong>
        <div class="stat-bar"><div style="width:${Math.min(100, Math.round((val / 160) * 100))}%"></div></div>
      </div>`
    )
    .join("");

  modal.classList.remove("hidden");
}

/* ---------------- Dream Team Builder ---------------- */
function addPokemonToTeam(p) {
  if (state.team.length >= 6) {
    alert("Your 6-Pokémon party is full! Remove one slot first.");
    return;
  }
  state.team.push({ id: p.id, name: p.name, types: p.types });
  saveState();
  renderTeam();
  updateTrainerStats();
}

function initTeamBuilder() {
  document.getElementById("btn-random-team").addEventListener("click", () => {
    const shuffled = [...FEATURED_POKEMON].sort(() => Math.random() - 0.5).slice(0, 6);
    state.team = shuffled.map((p) => ({ id: p.id, name: p.name, types: p.types }));
    saveState();
    renderTeam();
    updateTrainerStats();
  });

  document.getElementById("btn-clear-team").addEventListener("click", () => {
    state.team = [];
    saveState();
    renderTeam();
    updateTrainerStats();
  });

  renderTeam();
}

function renderTeam() {
  const container = document.getElementById("team-slots");
  const summary = document.getElementById("team-summary");
  container.innerHTML = "";

  for (let i = 0; i < 6; i++) {
    const member = state.team[i];
    const slot = document.createElement("div");
    if (member) {
      slot.className = "team-slot filled";
      slot.innerHTML = `
        <img src="${ARTWORK_URL(member.id)}" alt="${member.name}" onerror="this.src='${FALLBACK_IMG}'" />
        <h4>${member.name}</h4>
        <div class="type-row">${renderTypeBadges(member.types)}</div>
        <button type="button" class="btn-link">Remove</button>
      `;
      slot.querySelector("button").addEventListener("click", () => {
        state.team.splice(i, 1);
        saveState();
        renderTeam();
        updateTrainerStats();
      });
    } else {
      slot.className = "team-slot";
      slot.innerHTML = `
        <span class="empty-note">Slot ${i + 1}</span>
        <small class="empty-note">Add from Pokédex or Bag</small>
      `;
    }
    container.appendChild(slot);
  }

  if (state.team.length === 0) {
    summary.textContent = "Your party is empty. Click 'Add to Team' on any Pokémon or press Random Team!";
  } else {
    const uniqueTypes = [...new Set(state.team.flatMap((m) => m.types))];
    summary.textContent = `Party Ready: ${state.team.length}/6 Pokémon · Types covered (${uniqueTypes.length}): ${uniqueTypes.join(", ").toUpperCase()}`;
  }
}

/* ---------------- Type Matchup Helper ---------------- */
function initTypeHelper() {
  const btnWrap = document.getElementById("helper-type-buttons");
  const resultWrap = document.getElementById("helper-result");
  const types = Object.keys(TYPE_GUIDE);

  function showType(type) {
    Array.from(btnWrap.children).forEach((b) =>
      b.classList.toggle("active", b.dataset.type === type)
    );
    const info = TYPE_GUIDE[type];
    resultWrap.innerHTML = `
      <div class="matchup-box">
        <h3>✅ Strong Against (2× Damage)</h3>
        <div class="type-row">${renderTypeBadges(info.strong)}</div>
      </div>
      <div class="matchup-box">
        <h3>⚠️ Weak Against (Watch Out!)</h3>
        <div class="type-row">${renderTypeBadges(info.weak)}</div>
      </div>
    `;
  }

  types.forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.type = t;
    btn.className = `helper-type-btn type-${t}`;
    btn.textContent = t;
    btn.addEventListener("click", () => showType(t));
    btnWrap.appendChild(btn);
  });

  showType("electric");
}

/* ---------------- Liquid Glass Ripples & Scroll Reveal ---------------- */
function initGlassEffects() {
  document.addEventListener("click", (e) => {
    const target = e.target.closest(".btn, .ball-btn, .filter-chip, .helper-type-btn, .bag-pill");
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

  const sections = document.querySelectorAll(".section");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach((sec) => {
    sec.classList.add("reveal");
    observer.observe(sec);
  });
}

/* ---------------- Boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initBuddy();
  initWildGame();
  initPokedex();
  initModal();
  initTeamBuilder();
  initTypeHelper();
  initGlassEffects();
  updateTrainerStats();
});
