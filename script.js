const buildings = [
  { name: "Cursor", icon: "👆", description: "A helpful hand, one cookie at a time.", cost: 15, cps: 0.1 },
  { name: "Grandma", icon: "👵", description: "Baking cookies with love and a family recipe.", cost: 100, cps: 1 },
  { name: "Cookie farm", icon: "🌾", description: "Fresh cookie dough, grown right at home.", cost: 1_100, cps: 8 },
  { name: "Bakery", icon: "🥐", description: "The neighborhood's favorite little bakery.", cost: 12_000, cps: 47 },
  { name: "Cookie mine", icon: "⛏️", description: "Digging deep for chocolate-chip riches.", cost: 130_000, cps: 260 },
  { name: "Cookie factory", icon: "🏭", description: "Mass-producing deliciousness around the clock.", cost: 1_400_000, cps: 1_400 },
  { name: "Magic kitchen", icon: "🪄", description: "A pinch of magic, a mountain of cookies.", cost: 20_000_000, cps: 7_800 },
  { name: "Cookie rocket", icon: "🚀", description: "Delivering your cookies to the moon and back.", cost: 330_000_000, cps: 44_000 },
  { name: "Chocolate lab", icon: "🧪", description: "Experimenting with the perfect cookie formula.", cost: 5_100_000_000, cps: 260_000 },
  { name: "Cookie portal", icon: "🌀", description: "A direct line to a universe made of cookies.", cost: 75_000_000_000, cps: 1_600_000 },
  { name: "Time oven", icon: "⏳", description: "Baking yesterday's cookies for tomorrow.", cost: 1_100_000_000_000, cps: 10_000_000 },
  { name: "Cookie spaceship", icon: "🛸", description: "The galaxy's best-kept snack secret.", cost: 16_000_000_000_000, cps: 65_000_000 },
  { name: "Cookie dimension", icon: "🌌", description: "An entire dimension devoted to baking.", cost: 230_000_000_000_000, cps: 430_000_000 },
  { name: "Antimatter oven", icon: "⚛️", description: "Turning the universe into warm cookies.", cost: 3_300_000_000_000_000, cps: 2_900_000_000 },
  { name: "Cookie planet", icon: "🪐", description: "A whole world where cookies grow on trees.", cost: 50_000_000_000_000_000, cps: 20_000_000_000 },
  { name: "Dream bakery", icon: "💭", description: "Baking every cookie anyone has ever dreamed of.", cost: 700_000_000_000_000_000, cps: 150_000_000_000 },
  { name: "Reality mixer", icon: "🧿", description: "Mixing up reality, one batch at a time.", cost: 10_000_000_000_000_000_000, cps: 1_100_000_000_000 },
  { name: "Cookie multiverse", icon: "♾️", description: "Infinite bakeries in infinite realities.", cost: 140_000_000_000_000_000_000, cps: 8_500_000_000_000 },
  { name: "Cosmic oven", icon: "☄️", description: "Harnessing the heat of a thousand stars.", cost: 2_000_000_000_000_000_000_000, cps: 67_000_000_000_000 },
  { name: "Cookie universe", icon: "🌠", description: "The beginning, middle, and end of all cookies.", cost: 30_000_000_000_000_000_000_000, cps: 540_000_000_000_000 },
];

const upgrades = buildings.flatMap((building, index) => [
  {
    id: `${index}-1`,
    name: `${building.name} helpers`,
    icon: "✨",
    description: `Double ${building.name.toLowerCase()} production.`,
    building: index,
    required: 1,
    cost: building.cost * 10,
    multiplier: 2,
  },
  {
    id: `${index}-10`,
    name: `Better ${building.name.toLowerCase()} tools`,
    icon: "💫",
    description: `Quadruple ${building.name.toLowerCase()} production.`,
    building: index,
    required: 10,
    cost: building.cost * 1_000,
    multiplier: 4,
  },
]);

const achievementDefinitions = [
  { id: "cookie-1", name: "First batch", description: "Bake your very first cookie.", icon: "🍪", test: (s) => s.lifetimeRun >= 1 },
  { id: "cookie-100", name: "Cookie jar", description: "Bake 100 cookies in one run.", icon: "🫙", test: (s) => s.lifetimeRun >= 100 },
  { id: "cookie-1000", name: "Sweet tooth", description: "Bake 1,000 cookies in one run.", icon: "🦷", test: (s) => s.lifetimeRun >= 1_000 },
  { id: "cookie-million", name: "Millionaire baker", description: "Bake one million cookies in one run.", icon: "💰", test: (s) => s.lifetimeRun >= 1_000_000 },
  { id: "building-1", name: "Help is here", description: "Buy your first building.", icon: "🏠", test: (s) => s.buildings.some((count) => count > 0) },
  { id: "building-10", name: "Bakery district", description: "Own 10 buildings in total.", icon: "🏘️", test: (s) => s.buildings.reduce((a, b) => a + b, 0) >= 10 },
  { id: "building-100", name: "Cookie empire", description: "Own 100 buildings in total.", icon: "🏰", test: (s) => s.buildings.reduce((a, b) => a + b, 0) >= 100 },
  { id: "all-buildings", name: "The whole bakery", description: "Own at least one of all 20 buildings.", icon: "🏆", test: (s) => s.buildings.every((count) => count > 0) },
  { id: "upgrade-1", name: "A clever baker", description: "Buy your first upgrade.", icon: "🧠", test: (s) => s.upgrades.length >= 1 },
  { id: "upgrade-10", name: "A few tricks", description: "Buy 10 upgrades.", icon: "📚", test: (s) => s.upgrades.length >= 10 },
  { id: "upgrade-40", name: "Master of the oven", description: "Buy all 40 upgrades.", icon: "👩‍🍳", test: (s) => s.upgrades.length >= 40 },
  { id: "alltime-million", name: "Generous baker", description: "Bake one million cookies all-time.", icon: "🎁", test: (s) => s.allTime >= 1_000_000 },
  { id: "prestige-1", name: "Fresh start", description: "Ascend for the first time.", icon: "🌟", test: (s) => s.prestige >= 1 },
  { id: "prestige-10", name: "Baking legend", description: "Collect 10 heavenly crumbs.", icon: "👑", test: (s) => s.prestige >= 10 },
];

const defaultState = () => ({
  cookies: 0,
  lifetimeRun: 0,
  allTime: 0,
  prestige: 0,
  buildings: buildings.map(() => 0),
  upgrades: [],
  achievements: [],
  savedAt: Date.now(),
});

const numberFormat = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
const compactFormat = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 2 });
const $ = (selector) => document.querySelector(selector);
const elements = {
  cookies: $("#cookies"),
  cps: $("#cps"),
  runTotal: $("#run-total"),
  allTimeTotal: $("#all-time-total"),
  prestigeCount: $("#prestige-count"),
  buildings: $("#buildings"),
  upgrades: $("#upgrades"),
  achievements: $("#achievements"),
  buildingCount: $("#building-count"),
  upgradeCount: $("#upgrade-count"),
  achievementCount: $("#achievement-count"),
  prestigeProgress: $("#prestige-progress"),
  prestigeRequirement: $("#prestige-requirement"),
  prestigeGain: $("#prestige-gain"),
  prestigeButton: $("#prestige-button"),
  toast: $("#toast"),
  saveButton: $("#save-button"),
};

function loadGame() {
  const saved = localStorage.getItem("cookie-idle-save");
  if (!saved) return defaultState();

  try {
    const parsed = JSON.parse(saved);
    const state = defaultState();
    for (const key of ["cookies", "lifetimeRun", "allTime", "prestige"]) {
      if (Number.isFinite(parsed[key]) && parsed[key] >= 0) state[key] = parsed[key];
    }
    if (Array.isArray(parsed.buildings)) {
      state.buildings = state.buildings.map((_, index) =>
        Number.isSafeInteger(parsed.buildings[index]) && parsed.buildings[index] >= 0
          ? parsed.buildings[index]
          : 0,
      );
    }
    if (Array.isArray(parsed.upgrades)) state.upgrades = parsed.upgrades.filter((id) => upgrades.some((item) => item.id === id));
    if (Array.isArray(parsed.achievements)) {
      state.achievements = parsed.achievements.filter((id) => achievementDefinitions.some((item) => item.id === id));
    }
    if (Number.isFinite(parsed.savedAt)) state.savedAt = parsed.savedAt;
    const offlineSeconds = Math.min(8 * 60 * 60, Math.max(0, (Date.now() - state.savedAt) / 1_000));
    const offlineCookies = productionPerSecond(state) * offlineSeconds;
    state.cookies += offlineCookies;
    state.lifetimeRun += offlineCookies;
    state.allTime += offlineCookies;
    return state;
  } catch (error) {
    console.error("Could not read the saved bakery. Starting a new game.", error);
    showToast("Your save couldn't be read, so a fresh bakery is ready.");
    return defaultState();
  }
}

let toastTimeout;
let state = loadGame();

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => elements.toast.classList.remove("visible"), 2_800);
}

function format(value) {
  if (!Number.isFinite(value)) return "a whole lot";
  if (value < 1_000) return numberFormat.format(value);
  return compactFormat.format(value);
}

function buildingCost(index) {
  return Math.ceil(buildings[index].cost * 1.15 ** state.buildings[index]);
}

function productionPerSecond(gameState = state) {
  let total = 0;
  for (let i = 0; i < buildings.length; i++) {
    const purchasedUpgrades = gameState.upgrades.filter((id) => id.startsWith(`${i}-`));
    const multiplier = purchasedUpgrades.reduce((result, id) => result * upgrades.find((item) => item.id === id).multiplier, 1);
    total += buildings[i].cps * gameState.buildings[i] * multiplier;
  }
  return total * (1 + gameState.prestige * 0.1);
}

function renderBuildings() {
  elements.buildings.innerHTML = buildings.map((building, index) => {
    const count = state.buildings[index];
    const cost = buildingCost(index);
    const affordable = state.cookies >= cost;
    return `<article class="building-card ${affordable ? "affordable" : ""}">
      <div class="building-icon" aria-hidden="true">${building.icon}</div>
      <div class="building-info"><h3>${building.name}</h3><p>${building.description}</p><span>${format(building.cps * count)} cookies / sec</span></div>
      <div class="building-buy"><span class="building-owned">${count}</span><button type="button" class="buy-button" data-building="${index}" ${affordable ? "" : "disabled"}>🍪 ${format(cost)}</button></div>
    </article>`;
  }).join("");
  elements.buildingCount.textContent = `${state.buildings.filter((count) => count > 0).length} / 20 discovered`;
}

function renderUpgrades() {
  const available = upgrades.filter((upgrade) => state.buildings[upgrade.building] >= upgrade.required);
  const unowned = available.filter((upgrade) => !state.upgrades.includes(upgrade.id));
  if (!unowned.length) {
    elements.upgrades.innerHTML = `<p class="empty-note">${state.upgrades.length === upgrades.length ? "Every upgrade unlocked. What a brilliant baker!" : "Buy buildings to discover their special upgrades."}</p>`;
  } else {
    elements.upgrades.innerHTML = unowned.map((upgrade) => {
      const affordable = state.cookies >= upgrade.cost;
      return `<article class="upgrade-card">
        <div class="upgrade-icon" aria-hidden="true">${upgrade.icon}</div>
        <div class="upgrade-info"><h3>${upgrade.name}</h3><p>${upgrade.description}</p></div>
        <button type="button" class="buy-button upgrade-buy" data-upgrade="${upgrade.id}" ${affordable ? "" : "disabled"}>🍪 ${format(upgrade.cost)}</button>
      </article>`;
    }).join("");
  }
  elements.upgradeCount.textContent = `${state.upgrades.length} / 40 owned`;
}

function renderAchievements() {
  elements.achievements.innerHTML = achievementDefinitions.map((achievement) => {
    const unlocked = state.achievements.includes(achievement.id);
    return `<article class="achievement ${unlocked ? "unlocked" : ""}">
      <span class="achievement-icon" aria-hidden="true">${unlocked ? achievement.icon : "🔒"}</span>
      <div><h3>${achievement.name}</h3><p>${achievement.description}</p></div>
      ${unlocked ? '<span class="checkmark" aria-label="Unlocked">✓</span>' : ""}
    </article>`;
  }).join("");
  elements.achievementCount.textContent = `${state.achievements.length} / ${achievementDefinitions.length}`;
}

function updatePrestige() {
  const gain = Math.floor(Math.sqrt(state.lifetimeRun / 1_000_000));
  const nextThreshold = (gain + 1) ** 2 * 1_000_000;
  const previousThreshold = gain ** 2 * 1_000_000;
  const progress = Math.max(0, Math.min(100, ((state.lifetimeRun - previousThreshold) / (nextThreshold - previousThreshold)) * 100));
  elements.prestigeProgress.style.width = `${progress}%`;
  elements.prestigeRequirement.textContent = `${format(nextThreshold)} cookies for the next crumb`;
  elements.prestigeGain.textContent = `+${gain}`;
  elements.prestigeButton.disabled = gain < 1;
  elements.prestigeButton.textContent = gain > 0 ? `Ascend for ${format(gain)} ${gain === 1 ? "crumb" : "crumbs"}` : "Not ready to ascend";
}

function updateHud() {
  const cps = productionPerSecond();
  elements.cookies.textContent = format(state.cookies);
  elements.cps.textContent = format(cps);
  elements.runTotal.textContent = format(state.lifetimeRun);
  elements.allTimeTotal.textContent = format(state.allTime);
  elements.prestigeCount.textContent = format(state.prestige);
  updatePrestige();
}

function checkAchievements() {
  let newAchievements = 0;
  for (const achievement of achievementDefinitions) {
    if (!state.achievements.includes(achievement.id) && achievement.test(state)) {
      state.achievements.push(achievement.id);
      newAchievements++;
      showToast(`Achievement unlocked: ${achievement.name}! ${achievement.icon}`);
    }
  }
  if (newAchievements) renderAchievements();
}

function render() {
  updateHud();
  renderBuildings();
  renderUpgrades();
  renderAchievements();
}

function saveGame() {
  state.savedAt = Date.now();
  try {
    localStorage.setItem("cookie-idle-save", JSON.stringify(state));
    elements.saveButton.textContent = "Saved automatically";
    elements.saveButton.classList.remove("save-error");
  } catch (error) {
    console.error("Could not save your bakery.", error);
    elements.saveButton.textContent = "Save unavailable";
    elements.saveButton.classList.add("save-error");
  }
}

$("#bake").addEventListener("click", () => {
  state.cookies++;
  state.lifetimeRun++;
  state.allTime++;
  checkAchievements();
  updateHud();
  renderBuildings();
  renderUpgrades();
});

elements.buildings.addEventListener("click", (event) => {
  const button = event.target.closest("[data-building]");
  if (!button) return;
  const index = Number(button.dataset.building);
  const cost = buildingCost(index);
  if (state.cookies < cost) return;
  state.cookies -= cost;
  state.buildings[index]++;
  checkAchievements();
  render();
  saveGame();
});

elements.upgrades.addEventListener("click", (event) => {
  const button = event.target.closest("[data-upgrade]");
  if (!button) return;
  const upgrade = upgrades.find((item) => item.id === button.dataset.upgrade);
  if (!upgrade || state.upgrades.includes(upgrade.id) || state.cookies < upgrade.cost) return;
  state.cookies -= upgrade.cost;
  state.upgrades.push(upgrade.id);
  checkAchievements();
  render();
  saveGame();
});

elements.prestigeButton.addEventListener("click", () => {
  const gain = Math.floor(Math.sqrt(state.lifetimeRun / 1_000_000));
  if (gain < 1) return;
  state.prestige += gain;
  state.cookies = 0;
  state.lifetimeRun = 0;
  state.buildings = buildings.map(() => 0);
  state.upgrades = [];
  checkAchievements();
  render();
  saveGame();
  showToast(`Your bakery begins again with ${format(gain)} heavenly ${gain === 1 ? "crumb" : "crumbs"}!`);
});

$("#save-button").addEventListener("click", () => {
  saveGame();
  showToast("Bakery progress saved.");
});

let lastTick = Date.now();
setInterval(() => {
  const now = Date.now();
  const elapsed = Math.min((now - lastTick) / 1_000, 1);
  lastTick = now;
  const baked = productionPerSecond() * elapsed;
  state.cookies += baked;
  state.lifetimeRun += baked;
  state.allTime += baked;
  checkAchievements();
  updateHud();
  renderBuildings();
  renderUpgrades();
}, 250);
setInterval(saveGame, 5_000);
window.addEventListener("beforeunload", saveGame);

render();
checkAchievements();
saveGame();
