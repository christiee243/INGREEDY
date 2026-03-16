// ============================================
// INGREEDY – Pantry Screen
// ============================================
import { navigateTo, AppState, showToast } from '../app.js';
import { getPantry, addPantryItem, removePantryItem, getExpiryStatus, unlockBadge } from '../services/storage.js';
import { findRecipes } from '../services/ingredient-matcher.js';

export function initPantry() {
  const body = document.getElementById('pantry-body');
  render(body);
}

function render(body) {
  const pantry = getPantry();
  const fresh   = pantry.filter(i => getExpiryStatus(i.expiry) === 'fresh').length;
  const soon    = pantry.filter(i => getExpiryStatus(i.expiry) === 'soon').length;
  const expired = pantry.filter(i => getExpiryStatus(i.expiry) === 'expired').length;

  body.innerHTML = `
    <div class="screen-header">
      <div class="header-title">🥫 My Pantry</div>
      <div class="eco-points-pill">🌱 ${soon} expiring</div>
    </div>

    <div class="pantry-summary">
      <div class="pantry-stat-card">
        <div class="pantry-stat-num" style="color:var(--success)">${fresh}</div>
        <div class="pantry-stat-label">Fresh</div>
      </div>
      <div class="pantry-stat-card">
        <div class="pantry-stat-num" style="color:var(--cta-amber)">${soon}</div>
        <div class="pantry-stat-label">Soon</div>
      </div>
      <div class="pantry-stat-card">
        <div class="pantry-stat-num" style="color:var(--danger)">${expired}</div>
        <div class="pantry-stat-label">Expired</div>
      </div>
    </div>

    ${soon > 0 ? `
    <div style="margin:0 var(--sp-5) var(--sp-4)">
      <button class="btn btn-ghost btn-full" id="cook-expiring" style="border:1px solid rgba(196,84,35,0.3)">
        ⚡ Find recipes using soon-expiring items →
      </button>
    </div>` : ''}

    <div class="section-row">
      <h2 class="section-title" style="padding:0;margin:0">All Items (${pantry.length})</h2>
    </div>

    ${pantry.length === 0 ? `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <div class="empty-title">Pantry is empty</div>
        <div class="empty-sub">Tap + to add your first ingredient and start tracking expiry dates.</div>
      </div>` : `
    <div class="pantry-list">
      ${pantry.map(item => pantryItemHTML(item)).join('')}
    </div>`}
  `;

  // FAB
  let fab = document.getElementById('pantry-fab');
  if (!fab) {
    fab = document.createElement('button');
    fab.id = 'pantry-fab';
    fab.className = 'add-item-fab';
    fab.innerHTML = '+';
    fab.setAttribute('aria-label', 'Add pantry item');
    document.getElementById('screen-pantry').appendChild(fab);
  }
  fab.onclick = () => openAddModal(body);

  // Cook expiring
  document.getElementById('cook-expiring')?.addEventListener('click', () => {
    const soonItems = getPantry().filter(i => getExpiryStatus(i.expiry) === 'soon');
    AppState.currentIngredients = soonItems.map(i => i.name.toLowerCase());
    navigateTo('results');
  });

  // Delete items
  body.querySelectorAll('.pantry-delete').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      removePantryItem(id);
      showToast('Item removed');
      render(body);
    });
  });
}

function pantryItemHTML(item) {
  const status   = getExpiryStatus(item.expiry);
  const daysLeft = item.expiry
    ? Math.ceil((new Date(item.expiry) - new Date()) / 86400000)
    : null;

  const badgeLabel = status === 'fresh'
    ? `🟢 ${daysLeft !== null ? daysLeft + 'd left' : 'Fresh'}`
    : status === 'soon'
    ? `🟡 ${daysLeft}d left`
    : '🔴 Expired';
  const badgeClass = status === 'fresh' ? 'expiry-fresh' : status === 'soon' ? 'expiry-soon' : 'expiry-expired';

  const EMOJI_MAP = {
    milk:'🥛', eggs:'🥚', butter:'🧈', cheese:'🧀', yogurt:'🫙', bread:'🍞',
    rice:'🍚', pasta:'🍝', tomato:'🍅', potato:'🥔', onion:'🧅', garlic:'🧄',
    lemon:'🍋', banana:'🍌', carrot:'🥕', spinach:'🥬', chickpeas:'🫘',
  };
  const emoji = EMOJI_MAP[item.name.toLowerCase()] || '🥫';

  return `
    <div class="pantry-item" style="animation-delay:${Math.random()*0.15}s">
      <div class="pantry-icon">${emoji}</div>
      <div class="pantry-info">
        <div class="pantry-name">${item.name}</div>
        <div class="pantry-expiry">${item.expiry ? `Expires ${new Date(item.expiry).toLocaleDateString('en-IN',{month:'short',day:'numeric'})}` : 'No expiry set'}</div>
      </div>
      <span class="expiry-badge ${badgeClass}">${badgeLabel}</span>
      <button class="pantry-delete header-icon-btn" data-id="${item.id}" style="flex-shrink:0;font-size:0.8rem" aria-label="Remove">✕</button>
    </div>
  `;
}

function openAddModal(body) {
  const modal = document.getElementById('modal-overlay');
  modal.classList.add('open');
  const dateMin = new Date().toISOString().split('T')[0];
  document.getElementById('modal-body').innerHTML = `
    <div class="modal-handle"></div>
    <div class="modal-title">Add Pantry Item</div>
    <div style="display:flex;flex-direction:column;gap:var(--sp-4)">
      <div class="input-group">
        <label class="input-label" for="item-name">Ingredient Name</label>
        <input class="input-field" id="item-name" placeholder="e.g. Milk, Eggs, Rice…" autocomplete="off">
      </div>
      <div class="input-group">
        <label class="input-label" for="item-expiry">Expiry Date (optional)</label>
        <input class="input-field" id="item-expiry" type="date" min="${dateMin}">
      </div>
      <button class="btn btn-primary btn-full" id="save-item">Add to Pantry</button>
      <button class="btn btn-secondary btn-full" id="cancel-item">Cancel</button>
    </div>
  `;

  document.getElementById('save-item').onclick = () => {
    const name   = document.getElementById('item-name').value.trim();
    const expiry = document.getElementById('item-expiry').value;
    if (!name) { return; }
    addPantryItem({ name, expiry });
    const total = getPantry().length;
    if (total >= 5) unlockBadge('eco_explorer');
    modal.classList.remove('open');
    showToast(`✅ ${name} added to pantry`);
    render(body);
  };

  document.getElementById('cancel-item').onclick = () => modal.classList.remove('open');
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
  document.getElementById('item-name').focus();
}
