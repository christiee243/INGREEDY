// ============================================
// INGREEDY – Local Storage Service (Offline-first)
// ============================================

const KEYS = {
  PANTRY:      'ingreedy_pantry',
  ECO_POINTS:  'ingreedy_eco_points',
  BADGES:      'ingreedy_badges',
  PREFS:       'ingreedy_prefs',
  COOKED:      'ingreedy_cooked',
};

// ---- Pantry ----
export function getPantry() {
  return JSON.parse(localStorage.getItem(KEYS.PANTRY) || '[]');
}
export function savePantry(items) {
  localStorage.setItem(KEYS.PANTRY, JSON.stringify(items));
}
export function addPantryItem(item) {
  const pantry = getPantry();
  pantry.push({ ...item, id: Date.now() });
  savePantry(pantry);
}
export function removePantryItem(id) {
  savePantry(getPantry().filter(i => i.id !== id));
}

// ---- Eco Points ----
export function getEcoPoints() {
  return parseInt(localStorage.getItem(KEYS.ECO_POINTS) || '0', 10);
}
export function addEcoPoints(pts) {
  const total = getEcoPoints() + pts;
  localStorage.setItem(KEYS.ECO_POINTS, String(total));
  return total;
}

// ---- Badges ----
const ALL_BADGES = [
  { id: 'first_cook',    icon: '🍳', name: 'First Cook',     desc: 'Cooked your first recipe',      pts: 10  },
  { id: 'waste_warrior', icon: '🌱', name: 'Waste Warrior',  desc: 'Used a soon-to-expire item',    pts: 20  },
  { id: 'frugal_chef',   icon: '💰', name: 'Frugal Chef',    desc: 'Cooked 3 budget recipes',       pts: 30  },
  { id: 'eco_explorer',  icon: '🌍', name: 'Eco Explorer',   desc: 'Logged 5 pantry items',         pts: 25  },
  { id: 'streak_3',      icon: '🔥', name: '3-Day Streak',   desc: 'Cooked 3 days in a row',        pts: 50  },
  { id: 'chef_100',      icon: '👨‍🍳', name: 'Chef Level 100', desc: 'Reached 100 eco-points',        pts: 50  },
  { id: 'veggie_lover',  icon: '🥗', name: 'Veggie Lover',   desc: 'Cooked 5 vegetarian recipes',   pts: 30  },
  { id: 'explorer',      icon: '🗺️', name: 'Explorer',       desc: 'Tried 3 different cuisines',    pts: 35  },
  { id: 'speed_chef',    icon: '⚡', name: 'Speed Chef',      desc: 'Cooked 3 recipes under 10 min', pts: 25  },
];
export function getAllBadges()     { return ALL_BADGES; }
export function getUnlockedBadges() {
  return JSON.parse(localStorage.getItem(KEYS.BADGES) || '[]');
}
export function unlockBadge(id) {
  const unlocked = getUnlockedBadges();
  if (!unlocked.includes(id)) {
    unlocked.push(id);
    localStorage.setItem(KEYS.BADGES, JSON.stringify(unlocked));
    return true; // newly unlocked
  }
  return false;
}

// ---- Cooked Recipes ----
export function getCookedIds() {
  return JSON.parse(localStorage.getItem(KEYS.COOKED) || '[]');
}
export function markCooked(recipeId) {
  const cooked = getCookedIds();
  if (!cooked.includes(recipeId)) cooked.push(recipeId);
  localStorage.setItem(KEYS.COOKED, JSON.stringify(cooked));
  return cooked.length;
}

// ---- Preferences ----
export function getPrefs() {
  return JSON.parse(localStorage.getItem(KEYS.PREFS) || '{"notifications":true,"diet":"all","name":"Chef"}');
}
export function savePrefs(prefs) {
  localStorage.setItem(KEYS.PREFS, JSON.stringify({ ...getPrefs(), ...prefs }));
}

// ---- Expiry helpers ----
export function getExpiryStatus(dateStr) {
  if (!dateStr) return 'fresh';
  const diff = (new Date(dateStr) - new Date()) / 86400000; // days
  if (diff < 0)   return 'expired';
  if (diff <= 2)  return 'soon';
  return 'fresh';
}
export function getSoonExpiring() {
  return getPantry().filter(i => getExpiryStatus(i.expiry) === 'soon');
}
