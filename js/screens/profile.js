// ============================================
// INGREEDY – Profile Screen
// ============================================
import { getPrefs, savePrefs, getEcoPoints, getCookedIds, getUnlockedBadges } from '../services/storage.js';
import { showToast } from '../app.js';

export function initProfile() {
  const body    = document.getElementById('profile-body');
  const prefs   = getPrefs();
  const points  = getEcoPoints();
  const cooked  = getCookedIds().length;
  const badges  = getUnlockedBadges().length;

  const LEVEL_THRESHOLDS = [0, 50, 150, 300, 500, 800, 1200];
  const LEVEL_NAMES = ['Seedling', 'Sprout', 'Green Cook', 'Eco Chef', 'Sustainability Pro', 'Planet Hero', 'Legend'];
  const levelIdx = LEVEL_THRESHOLDS.findIndex(t => t > points) - 1;
  const level = Math.max(0, levelIdx === -2 ? LEVEL_THRESHOLDS.length - 1 : levelIdx);

  const DIET_OPTIONS = ['all', 'vegetarian', 'vegan', 'non-vegetarian'];

  body.innerHTML = `
    <div class="profile-hero">
      <div class="profile-avatar">👨‍🍳</div>
      <div class="profile-name" id="profile-name-display">${prefs.name}</div>
      <div class="profile-level">${LEVEL_NAMES[level]} · Level ${level + 1}</div>
      <div class="profile-stats">
        <div class="profile-stat">
          <div class="profile-stat-num">${points}</div>
          <div class="profile-stat-label">Eco Points</div>
        </div>
        <div class="profile-stat">
          <div class="profile-stat-num">${cooked}</div>
          <div class="profile-stat-label">Cooked</div>
        </div>
        <div class="profile-stat">
          <div class="profile-stat-num">${badges}</div>
          <div class="profile-stat-label">Badges</div>
        </div>
      </div>
    </div>

    <div class="settings-list">
      <!-- Name -->
      <div class="settings-item" id="edit-name">
        <div class="settings-icon">✏️</div>
        <div class="settings-label">Your Name</div>
        <div class="settings-value">${prefs.name}</div>
      </div>

      <!-- Diet preference -->
      <div class="settings-item" id="edit-diet">
        <div class="settings-icon">🥗</div>
        <div class="settings-label">Diet Preference</div>
        <div class="settings-value">${prefs.diet || 'All'}</div>
      </div>

      <!-- Notifications toggle -->
      <div class="toggle-item">
        <div style="display:flex;align-items:center;gap:var(--sp-3)">
          <div class="settings-icon" style="width:38px;height:38px;border-radius:var(--r-sm);background:var(--surface);display:flex;align-items:center;justify-content:center;font-size:1.1rem">🔔</div>
          <div class="toggle-label">Expiry Alerts</div>
        </div>
        <label class="toggle-wrap">
          <input type="checkbox" class="toggle-input" id="notif-toggle" ${prefs.notifications ? 'checked' : ''}>
          <span class="toggle-slider"></span>
        </label>
      </div>

      <!-- App version -->
      <div class="settings-item" style="cursor:default">
        <div class="settings-icon">ℹ️</div>
        <div class="settings-label">App Version</div>
        <div class="settings-value">v1.0.0</div>
      </div>

      <!-- About -->
      <div class="settings-item" id="show-about">
        <div class="settings-icon">🌱</div>
        <div class="settings-label">About Ingreedy</div>
        <div class="settings-value">→</div>
      </div>
    </div>

    <div style="padding:var(--sp-8) var(--sp-5);text-align:center">
      <div style="font-family:var(--font-serif);font-size:var(--fs-2xl);background:linear-gradient(135deg,#fff,var(--cta));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">Ingreedy</div>
      <div style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:4px">Cook smart. Waste less. Earn more.</div>
    </div>
  `;

  // Edit name
  document.getElementById('edit-name').onclick = () => {
    const nameEl = document.getElementById('profile-name-display');
    const newName = prompt('Enter your name:', prefs.name);
    if (newName?.trim()) {
      savePrefs({ name: newName.trim() });
      nameEl.textContent = newName.trim();
      document.querySelector('#edit-name .settings-value').textContent = newName.trim();
      showToast('✅ Name updated');
    }
  };

  // Edit diet
  document.getElementById('edit-diet').onclick = () => {
    const idx = DIET_OPTIONS.indexOf(prefs.diet || 'all');
    const next = DIET_OPTIONS[(idx + 1) % DIET_OPTIONS.length];
    savePrefs({ diet: next });
    document.querySelector('#edit-diet .settings-value').textContent = next.charAt(0).toUpperCase() + next.slice(1);
    showToast(`Diet set to ${next}`);
  };

  // Notifications
  document.getElementById('notif-toggle').onchange = e => {
    savePrefs({ notifications: e.target.checked });
    showToast(e.target.checked ? '🔔 Alerts enabled' : '🔕 Alerts disabled');
    if (e.target.checked && 'Notification' in window) {
      Notification.requestPermission();
    }
  };

  // About
  document.getElementById('show-about').onclick = () => {
    showToast('Ingreedy – Cook Smart, Waste Less, Earn More 🌱');
  };
}
