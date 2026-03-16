// ============================================
// INGREEDY – Recipe Results Screen
// ============================================
import { navigateTo, AppState } from '../app.js';
import { findRecipes }          from '../services/ingredient-matcher.js';
import { RECIPES }              from '../data/recipes.js';

const FILTERS = ['Quick', 'Budget', 'Vegetarian', 'Regional'];

export async function initResults() {
  const body     = document.getElementById('results-body');

  body.innerHTML = `
    <div style="padding:var(--sp-8) var(--sp-5);text-align:center;">
      <div class="loader-dot" style="display:inline-block;animation-delay:0s"></div>
      <div class="loader-dot" style="display:inline-block;animation-delay:0.2s"></div>
      <div class="loader-dot" style="display:inline-block;animation-delay:0.4s"></div>
      <div style="margin-top:var(--sp-3);color:var(--text-muted);font-size:var(--fs-sm)">Finding matching recipes...</div>
    </div>
  `;

  // Run matching
  let results = [];
  try {
    results = AppState.currentIngredients.length > 0
      ? await findRecipes(AppState.currentIngredients, { filter: AppState.activeFilters, sort: AppState.activeSort })
      : RECIPES.map(r => ({ ...r, matchPct: 80, haveIngredients: r.ingredients, missingIngredients: [] }));
  } catch (err) {
    console.error(err);
    body.innerHTML = `<div class="empty-state">Error finding recipes. Please try again.</div>`;
    return;
  }

  body.innerHTML = `
    <div style="padding:var(--sp-4) var(--sp-5) 0;display:flex;align-items:center;gap:var(--sp-3)">
      <button class="header-icon-btn" id="back-to-input" aria-label="Back">←</button>
      <div>
        <div style="font-family:var(--font-serif);font-size:var(--fs-xl)">Results</div>
        <div style="font-size:var(--fs-xs);color:var(--text-muted)">
          ${AppState.currentIngredients.length > 0
            ? `Ingredients: ${AppState.currentIngredients.slice(0,3).join(', ')}${AppState.currentIngredients.length > 3 ? '…' : ''}`
            : 'All recipes'}
        </div>
      </div>
    </div>

    <div class="filter-chips" id="filter-row" style="margin-top:var(--sp-3)">
      ${FILTERS.map(f => `
        <div class="chip ${AppState.activeFilters.includes(f) ? 'active' : ''}" data-filter="${f}">${f}</div>
      `).join('')}
      <div class="chip ${AppState.activeSort === 'time' ? 'active' : ''}" data-sort="time">⏱ Time</div>
      <div class="chip ${AppState.activeSort === 'eco'  ? 'active' : ''}" data-sort="eco">🌱 Eco</div>
    </div>

    <div class="results-header">
      <div class="results-count"><strong>${results.length}</strong> recipes found</div>
    </div>

    <div class="results-grid" id="results-grid">
      ${results.length === 0 ? emptyState() : results.map(r => recipeCard(r)).join('')}
    </div>
  `;

  document.getElementById('back-to-input').onclick = () => navigateTo('input');

  // Filter chips
  body.querySelectorAll('[data-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      if (AppState.activeFilters.includes(f))
        AppState.activeFilters = AppState.activeFilters.filter(x => x !== f);
      else
        AppState.activeFilters.push(f);
      initResults();
    });
  });

  // Sort chips
  body.querySelectorAll('[data-sort]').forEach(chip => {
    chip.addEventListener('click', () => {
      AppState.activeSort = chip.dataset.sort === AppState.activeSort ? 'match' : chip.dataset.sort;
      initResults();
    });
  });

  // Recipe click
  body.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id);
      const recipe = results.find(r => r.id === id);
      AppState.selectedRecipe = recipe;
      navigateTo('detail');
    });
  });
}

function recipeCard(recipe) {
  const safeMatch = Math.min(100, Math.max(0, recipe.matchPct));
  const circumference = 2 * Math.PI * 35;  // r=35
  const dashOffset = circumference - (safeMatch / 100) * circumference;

  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <div style="position:relative;">
        <img class="recipe-card-img" src="${recipe.image}" alt="${recipe.title}" loading="lazy">
        <div class="match-ring-wrap">
          <div class="match-ring" style="position:relative;width:52px;height:52px;">
            <svg width="52" height="52" viewBox="0 0 80 80">
              <circle class="ring-bg" cx="40" cy="40" r="35" fill="none" stroke-width="6"/>
              <circle class="ring-fill" cx="40" cy="40" r="35" fill="none" stroke-width="6"
                stroke-dasharray="${circumference}"
                style="--dash-offset:${dashOffset};stroke-dashoffset:${dashOffset};transform:rotate(-90deg);transform-origin:center"/>
            </svg>
            <div class="match-ring-label">${safeMatch}%</div>
          </div>
        </div>
      </div>
      <div class="recipe-card-body">
        <div class="recipe-card-title">${recipe.title}</div>
        <div class="recipe-card-meta">
          <span class="meta-tag">⏱ ${recipe.time} min</span>
          <span class="meta-tag">🍽 ${recipe.servings} serving${recipe.servings > 1 ? 's' : ''}</span>
          <span class="meta-tag">💰 ${recipe.budget}</span>
          <span class="meta-tag">🌱 ${recipe.ecoRating}/5</span>
        </div>
        ${recipe.missingIngredients?.length > 0 && recipe.missingIngredients.length < recipe.ingredients.length ? `
          <div style="margin-top:var(--sp-3);font-size:var(--fs-xs);color:var(--danger);">
            Missing: ${recipe.missingIngredients.slice(0,3).join(', ')}${recipe.missingIngredients.length > 3 ? '…' : ''}
          </div>` : ''}
        <div style="margin-top:var(--sp-2);display:flex;gap:var(--sp-1);flex-wrap:wrap;">
          ${recipe.tags.slice(0,3).map(t => `<span class="chip" style="font-size:9px;padding:3px 8px;pointer-events:none">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function emptyState() {
  return `<div class="empty-state">
    <div class="empty-icon">🥘</div>
    <div class="empty-title">No recipes found</div>
    <div class="empty-sub">Try removing some filters or adding more ingredients.</div>
  </div>`;
}
