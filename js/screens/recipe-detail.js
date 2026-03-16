// ============================================
// INGREEDY – Recipe Detail Screen
// Supports lazy fetching of Live Recipe instructions
// ============================================
import { navigateTo, AppState, showToast } from '../app.js';
import { addEcoPoints, markCooked, unlockBadge, getCookedIds } from '../services/storage.js';
import { CONFIG } from '../config.js';

export async function initDetail() {
  const recipe = AppState.selectedRecipe;
  const body   = document.getElementById('detail-body');
  if (!recipe) { navigateTo('home'); return; }

  // 1. Initial Render (with existing data + loading steps if live)
  renderDetailUI(recipe, body, recipe.isLive && !recipe.steps);

  // 2. Fetch full details if this is a live API recipe missing steps
  if (recipe.isLive && (!recipe.steps || recipe.steps.length === 0)) {
    try {
      const url = `https://api.spoonacular.com/recipes/${recipe.id}/information?apiKey=${CONFIG.SPOONACULAR_API_KEY}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        recipe.time = data.readyInMinutes || recipe.time;
        recipe.servings = data.servings || recipe.servings;
        recipe.cuisine = data.cuisines?.length > 0 ? data.cuisines[0] : 'Global';
        recipe.difficulty = recipe.time > 45 ? 'Complex' : 'Easy';
        
        // Parse steps
        if (data.analyzedInstructions && data.analyzedInstructions.length > 0) {
          recipe.steps = data.analyzedInstructions[0].steps.map(s => s.step);
        } else if (data.instructions) {
          recipe.steps = [data.instructions.replace(/<[^>]+>/g, '')]; // Strip HTML
        } else {
          recipe.steps = ["Instructions not provided by the API source."];
        }
        
        // 3. Re-render with full data
        renderDetailUI(recipe, body, false);
      }
    } catch (e) {
      console.error("Failed to fetch full recipe details", e);
      recipe.steps = ["Failed to load instructions. Please check your connection."];
      renderDetailUI(recipe, body, false);
    }
  }

  setupCookBar(recipe);
}

function renderDetailUI(recipe, body, isLoadingSteps) {
  const have    = recipe.haveIngredients    || recipe.ingredients;
  const missing = recipe.missingIngredients || [];
  const subs    = recipe.availableSubs      || {};

  // Default values for fields Spoonacular might not have immediately provided
  const timeStr = recipe.time ? `${recipe.time} min` : `⏱`;
  const servStr = recipe.servings ? `${recipe.servings} serv` : `🍽`;
  const budgetStr = recipe.budget || '$$';
  const ecoStr  = recipe.ecoRating ? `${recipe.ecoRating}/5` : '-/5';
  const cuisStr = recipe.cuisine || 'Global';
  const diffStr = recipe.difficulty || 'Normal';

  body.innerHTML = `
    <div class="detail-hero">
      <img class="detail-hero-img" src="${recipe.image}" alt="${recipe.title}">
      <div class="detail-hero-overlay"></div>
      <div class="detail-hero-back">
        <button class="header-icon-btn" id="detail-back" aria-label="Back">←</button>
      </div>
    </div>

    <div class="detail-body">
      <h1 class="detail-title">${recipe.title}</h1>
      <div class="detail-meta-row">
        <div class="detail-meta-chip">⏱ ${timeStr}</div>
        <div class="detail-meta-chip">🍽 ${servStr}</div>
        <div class="detail-meta-chip">💰 ${budgetStr}</div>
        <div class="detail-meta-chip">🌱 ${ecoStr}</div>
        <div class="detail-meta-chip">🌍 ${cuisStr}</div>
        <div class="detail-meta-chip">👨‍🍳 ${diffStr}</div>
      </div>

      <h2 class="section-heading">Ingredients</h2>
      ${recipe.ingredients.map(ing => {
        const ingNorm = ing.toLowerCase();
        const isHave  = have.some(h => h === ingNorm || ingNorm.includes(h) || h.includes(ingNorm));
        const subKey  = Object.keys(subs).find(k => k.toLowerCase() === ingNorm || ingNorm.includes(k));
        return `
        <div class="ingredient-row">
          <div class="ingredient-check ${isHave ? 'ing-have' : 'ing-missing'}">${isHave ? '✓' : '✗'}</div>
          <div class="ingredient-name">${ing}</div>
          ${!isHave && subKey ? `<div class="sub-chip">💡 ${subs[subKey]}</div>` : ''}
        </div>
      `}).join('')}

      ${Object.keys(subs).length > 0 ? `
        <div style="margin-top:var(--sp-4);padding:var(--sp-4);background:rgba(245,158,11,0.07);border-radius:var(--r-md);border:1px solid rgba(245,158,11,0.15);">
          <div style="font-size:var(--fs-xs);font-weight:var(--fw-semi);color:var(--cta-amber);text-transform:uppercase;letter-spacing:.06em;margin-bottom:var(--sp-2);">💡 Smart Substitutions</div>
          ${Object.entries(recipe.substitutions||{}).map(([ing, sub]) =>
            `<div style="font-size:var(--fs-sm);color:var(--text-secondary);margin-bottom:4px;">
              <span style="color:var(--neutral)">${ing}</span> → <span style="color:var(--cta-amber)">${sub}</span>
            </div>`
          ).join('')}
        </div>` : ''}

      <h2 class="section-heading">Step-by-Step</h2>
      ${isLoadingSteps 
        ? `<div style="text-align:center;padding:var(--sp-5);color:var(--text-muted);font-size:var(--fs-sm)">
             <div class="loader-dot" style="animation-delay:0s"></div>
             <div class="loader-dot" style="animation-delay:0.2s"></div>
             <div class="loader-dot" style="animation-delay:0.4s"></div>
             <div style="margin-top:var(--sp-2)">Loading full recipe...</div>
           </div>`
        : (recipe.steps && recipe.steps.length > 0) ? recipe.steps.map((step, i) => `
          <div class="step-card" style="animation-delay:${i * 0.06}s">
            <div class="step-number">${i + 1}</div>
            <div class="step-text">${step}</div>
          </div>
        `).join('') : `<div style="color:var(--text-muted);font-size:var(--fs-sm)">No instructions available.</div>`
      }

      <div style="margin-top:var(--sp-5);padding:var(--sp-4);background:rgba(196,84,35,0.08);border-radius:var(--r-md);border:1px solid rgba(196,84,35,0.2);text-align:center;">
        <div style="font-size:1.5rem;margin-bottom:4px;">🌱</div>
        <div style="font-size:var(--fs-sm);color:var(--text-muted);">Cook this recipe &amp; earn</div>
        <div style="font-family:var(--font-serif);font-size:var(--fs-2xl);color:var(--cta);margin:var(--sp-1) 0;">+${(recipe.ecoRating || 3) * 10} pts</div>
        <div style="font-size:var(--fs-xs);color:var(--text-muted);">towards your eco score</div>
      </div>
      <div style="height:100px"></div>
    </div>
  `;

  document.getElementById('detail-back').onclick = () => {
    const b = document.getElementById('cook-bar');
    if(b) b.remove();
    // fallback logic
    if (AppState.currentRecipes && AppState.currentRecipes.length > 0) navigateTo('results');
    else navigateTo('home');
  };
}

function setupCookBar(recipe) {
  const cookedIds = getCookedIds();
  const alreadyCooked = cookedIds.includes(recipe.id);

  let bar = document.getElementById('cook-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'cook-bar';
    bar.className = 'cook-btn-bar';
    document.getElementById('screen-detail').appendChild(bar);
  }
  bar.innerHTML = alreadyCooked
    ? `<div class="btn btn-secondary btn-full" style="opacity:0.7;cursor:default;">✅ Already Cooked!</div>`
    : `<button class="btn btn-primary btn-full" id="cook-btn">🍳 I Cooked This! +${(recipe.ecoRating || 3) * 10} pts</button>`;

  const btn = document.getElementById('cook-btn');
  if(btn) {
    btn.addEventListener('click', () => {
      const pts = (recipe.ecoRating || 3) * 10;
      const total = addEcoPoints(pts);
      const count = markCooked(recipe.id);

      // Badge checks
      if (count === 1) unlockBadge('first_cook');
      if (total >= 100) unlockBadge('chef_100');

      showToast(`🌱 +${pts} Eco Points! Total: ${total}`, 'points');
      bar.innerHTML = `<div class="btn btn-secondary btn-full" style="opacity:0.7;cursor:default;">✅ Already Cooked!</div>`;
    });
  }
}
