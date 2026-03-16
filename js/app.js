// ============================================
// INGREEDY – Main App Controller / Router
// ============================================
import { initHome }        from './screens/home.js';
import { initInput }       from './screens/ingredient-input.js';
import { initResults }     from './screens/results.js';
import { initDetail }      from './screens/recipe-detail.js';
import { initPantry }      from './screens/pantry.js';
import { initEco }         from './screens/eco.js';
import { initProfile }     from './screens/profile.js';
import { getEcoPoints }    from './services/storage.js';

// ---- State ----
export const AppState = {
  currentIngredients: [],
  currentRecipes:     [],
  selectedRecipe:     null,
  activeFilters:      [],
  activeSort:         'match',
};

// ---- Router ----
const screens = {
  splash:  document.getElementById('screen-splash'),
  home:    document.getElementById('screen-home'),
  input:   document.getElementById('screen-input'),
  results: document.getElementById('screen-results'),
  detail:  document.getElementById('screen-detail'),
  pantry:  document.getElementById('screen-pantry'),
  eco:     document.getElementById('screen-eco'),
  profile: document.getElementById('screen-profile'),
};

let currentScreen = 'splash';

export function navigateTo(name, data = {}) {
  Object.values(screens).forEach(s => s?.classList.remove('active'));
  const target = screens[name];
  if (!target) return;
  target.classList.add('active');
  currentScreen = name;

  // Update nav
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.screen === name);
  });

  // Show/hide bottom nav
  const noNav = ['splash', 'detail'];
  document.getElementById('bottom-nav').style.display = noNav.includes(name) ? 'none' : '';

  // Lifecycle hooks
  if (name === 'home')    initHome(data);
  if (name === 'input')   initInput(data);
  if (name === 'results') initResults(data);
  if (name === 'detail')  initDetail(data);
  if (name === 'pantry')  initPantry(data);
  if (name === 'eco')     initEco(data);
  if (name === 'profile') initProfile(data);
}

// ---- Toast ----
export function showToast(msg, type = '') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.4s'; }, 2200);
  setTimeout(() => t.remove(), 2700);
}

// ---- Init ----
function init() {
  // Bottom nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const target = item.dataset.screen;
      navigateTo(target);
    });
  });

  // Splash → home transition
  setTimeout(() => navigateTo('home'), 2600);
}

document.addEventListener('DOMContentLoaded', init);
