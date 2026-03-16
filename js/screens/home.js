// ============================================
// INGREEDY – Home Screen
// ============================================
import { navigateTo, AppState } from '../app.js';
import { RECIPES, FEATURED_IDS } from '../data/recipes.js';
import { getEcoPoints, getSoonExpiring, getPrefs } from '../services/storage.js';

export function initHome() {
  const body = document.getElementById('home-body');
  const prefs = getPrefs();
  const ecoPoints = getEcoPoints();
  const soonExpiring = getSoonExpiring();
  const featuredRecipes = FEATURED_IDS.map(id => RECIPES.find(r => r.id === id)).filter(Boolean);

  body.innerHTML = `
    <div class="home-hero animate-fade-in">
      <div class="home-greeting">Good ${getGreeting()}, ${prefs.name} 👋</div>
      <h1 class="home-headline">What shall we <em>cook</em><br>today?</h1>
      <div class="home-stats-row">
        <div class="home-stat">🌱 <strong>${ecoPoints}</strong> Eco Points</div>
        <div class="home-stat">🥘 <strong>${RECIPES.length}</strong> Recipes</div>
        <div class="home-stat">⏱ <strong>U. 30</strong> min</div>
      </div>
    </div>

    ${soonExpiring.length > 0 ? `
    <div class="expiry-strip animate-slide-up" id="expiry-strip" onclick="document.querySelector('[data-screen=pantry]').click()">
      <div class="expiry-strip-text">⚠️ ${soonExpiring.length} item${soonExpiring.length > 1 ? 's' : ''} expiring soon — use them up!</div>
      <div class="expiry-strip-action">View →</div>
    </div>` : ''}

    <div class="home-search-bar animate-slide-up" style="animation-delay:0.1s">
      <input class="home-search-input" id="home-search" placeholder="Search by ingredient…" autocomplete="off">
      <button class="home-search-btn" id="home-search-go" aria-label="Search">🔍</button>
    </div>

    <div class="section-body">
      <div class="section-row">
        <h2 class="section-title" style="padding:0;margin:0">Featured Recipes</h2>
        <span class="section-link" id="home-see-all">See All</span>
      </div>
      <div class="h-scroll" id="featured-scroll">
        ${featuredRecipes.map(r => recipeCardH(r)).join('')}
      </div>
    </div>

    <div class="section-body">
      <h2 class="section-title">Quick Under 10 min</h2>
      <div class="h-scroll">
        ${RECIPES.filter(r => r.time <= 10).map(r => recipeCardH(r)).join('')}
      </div>
    </div>

    <div class="section-body">
      <h2 class="section-title">Budget Friendly</h2>
      <div class="h-scroll">
        ${RECIPES.filter(r => r.tags.includes('Budget')).slice(0, 6).map(r => recipeCardH(r)).join('')}
      </div>
    </div>
  `;

  // Bind events
  document.getElementById('home-search-go').onclick = doSearch;
  document.getElementById('home-search')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') doSearch();
  });
  document.getElementById('home-see-all')?.addEventListener('click', () => {
    AppState.currentIngredients = [];
    navigateTo('results');
  });
  // Recipe cards
  body.querySelectorAll('.recipe-card-h').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id);
      AppState.selectedRecipe = RECIPES.find(r => r.id === id);
      navigateTo('detail');
    });
  });

  function doSearch() {
    const q = document.getElementById('home-search')?.value.trim();
    if (q) {
      AppState.currentIngredients = [q];
      navigateTo('results');
    } else {
      navigateTo('input');
    }
  }
}

function recipeCardH(recipe) {
  return `
    <div class="recipe-card-h" data-id="${recipe.id}">
      <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
      <div class="recipe-card-h-body">
        <div class="recipe-card-h-title">${recipe.title}</div>
        <div class="recipe-card-h-sub">⏱ ${recipe.time} min &nbsp;·&nbsp; ${recipe.cuisine}</div>
      </div>
    </div>`;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Morning';
  if (h < 18) return 'Afternoon';
  return 'Evening';
}
