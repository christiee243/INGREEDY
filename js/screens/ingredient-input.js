// ============================================
// INGREEDY – Ingredient Input Screen
// ============================================
import { navigateTo, AppState, showToast } from '../app.js';
import { getPantry } from '../services/storage.js';

const QUICK_ADD = [
  { emoji: '🥚', name: 'eggs' },
  { emoji: '🧅', name: 'onion' },
  { emoji: '🍅', name: 'tomato' },
  { emoji: '🧄', name: 'garlic' },
  { emoji: '🥔', name: 'potato' },
  { emoji: '🍚', name: 'rice' },
  { emoji: '🍞', name: 'bread' },
  { emoji: '🧀', name: 'cheese' },
  { emoji: '🐔', name: 'chicken' },
  { emoji: '🧈', name: 'butter' },
  { emoji: '🥛', name: 'milk' },
  { emoji: '🍋', name: 'lemon' },
];

export function initInput() {
  const body = document.getElementById('input-body');
  const pantry = getPantry();
  const pantryNames = pantry.map(i => i.name.toLowerCase());

  body.innerHTML = `
    <div style="margin-bottom:var(--sp-2)">
      <div class="input-section-label">Type Your Ingredients</div>
      <div class="tag-input-wrap" id="tag-wrap">
        <input class="tag-input-field" id="tag-field" placeholder="e.g. rice, eggs, tomato…" autocomplete="off" autocapitalize="off">
      </div>
      <div style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:var(--sp-2);padding-left:4px">
        Press <kbd style="background:var(--surface);border-radius:4px;padding:2px 6px;font-size:10px">Enter</kbd> or <kbd style="background:var(--surface);border-radius:4px;padding:2px 6px;font-size:10px">,</kbd> to add
      </div>
    </div>

    <div>
      <div class="input-section-label">Scan Barcode</div>
      <button class="barcode-btn" id="barcode-btn">
        <span class="barcode-icon">📷</span>
        <div>
          <div style="font-weight:var(--fw-medium);color:var(--text-secondary)">Scan product barcode</div>
          <div style="font-size:var(--fs-xs)">Coming soon – auto-detect ingredients</div>
        </div>
      </button>
    </div>

    ${pantryNames.length > 0 ? `
    <div>
      <div class="input-section-label">From Your Pantry</div>
      <div class="quick-add-grid">
        ${pantry.slice(0,6).map(item => `
          <div class="quick-add-item" data-name="${item.name.toLowerCase()}" style="animation-delay:${Math.random()*0.2}s">
            <span class="quick-add-emoji">🥫</span>
            <span>${item.name}</span>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <div>
      <div class="input-section-label">Quick Add</div>
      <div class="quick-add-grid">
        ${QUICK_ADD.map((item, i) => `
          <div class="quick-add-item" data-name="${item.name}" style="animation-delay:${i * 0.04}s">
            <span class="quick-add-emoji">${item.emoji}</span>
            <span>${item.name}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Restore ingredients from state
  AppState.currentIngredients.forEach(ing => addTag(ing));
  renderFindBtn();

  // Input events
  const field = document.getElementById('tag-field');
  field.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = field.value.trim().replace(/,$/, '');
      if (val) { addTag(val); field.value = ''; renderFindBtn(); }
    }
    if (e.key === 'Backspace' && !field.value && AppState.currentIngredients.length) {
      removeTag(AppState.currentIngredients[AppState.currentIngredients.length - 1]);
    }
  });

  // Quick add
  body.querySelectorAll('.quick-add-item').forEach(el => {
    el.addEventListener('click', () => {
      const name = el.dataset.name;
      if (el.classList.contains('added')) {
        removeTag(name);
        el.classList.remove('added');
      } else {
        addTag(name);
        el.classList.add('added');
      }
      renderFindBtn();
    });
  });

  document.getElementById('barcode-btn').addEventListener('click', () => {
    showToast('📷 Barcode scanner coming soon!');
  });
}

function addTag(name) {
  const clean = name.toLowerCase().trim();
  if (!clean || AppState.currentIngredients.includes(clean)) return;
  AppState.currentIngredients.push(clean);

  const wrap = document.getElementById('tag-wrap');
  const field = document.getElementById('tag-field');
  const tag = document.createElement('div');
  tag.className = 'ingredient-tag';
  tag.dataset.name = clean;
  tag.innerHTML = `${clean} <button class="tag-remove" aria-label="Remove ${clean}">✕</button>`;
  tag.querySelector('.tag-remove').onclick = () => {
    removeTag(clean);
    // sync quick-add state
    document.querySelectorAll(`.quick-add-item[data-name="${clean}"]`).forEach(el => el.classList.remove('added'));
    renderFindBtn();
  };
  wrap.insertBefore(tag, field);
}

function removeTag(name) {
  AppState.currentIngredients = AppState.currentIngredients.filter(i => i !== name);
  document.querySelector(`.ingredient-tag[data-name="${name}"]`)?.remove();
}

function renderFindBtn() {
  let bar = document.getElementById('find-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'find-bar';
    bar.className = 'find-recipes-bar';
    document.getElementById('screen-input').appendChild(bar);
  }
  bar.innerHTML = AppState.currentIngredients.length > 0
    ? `<button class="btn btn-primary btn-full" id="find-btn">
         🔍 Find Recipes (${AppState.currentIngredients.length} ingredient${AppState.currentIngredients.length > 1 ? 's' : ''})
       </button>`
    : `<button class="btn btn-secondary btn-full" disabled style="opacity:0.4;cursor:not-allowed">
         Add ingredients to continue
       </button>`;
  document.getElementById('find-btn')?.addEventListener('click', () => {
    navigateTo('results');
  });
}
