// ============================================
// INGREEDY – Eco / Gamification Screen
// ============================================
import { getEcoPoints, getAllBadges, getUnlockedBadges, getCookedIds } from '../services/storage.js';

const LEADERBOARD = [
  { rank: 1, emoji: '👑', name: 'Priya S.',   pts: 840, streak: 14 },
  { rank: 2, emoji: '🏅', name: 'Arjun M.',   pts: 720, streak: 11 },
  { rank: 3, emoji: '🥉', name: 'Sneha K.',   pts: 610, streak: 8  },
  { rank: 4, emoji: '👤', name: 'Rahul D.',   pts: 480, streak: 5  },
  { rank: 5, emoji: '👤', name: 'Kavya P.',   pts: 350, streak: 4  },
  { rank: 6, emoji: '👤', name: 'You',         pts: null, streak: null, isYou: true },
];

export function initEco() {
  const body      = document.getElementById('eco-body');
  const points    = getEcoPoints();
  const unlocked  = getUnlockedBadges();
  const badges    = getAllBadges();
  const cooked    = getCookedIds().length;

  // Level calculation
  const LEVEL_THRESHOLDS = [0, 50, 150, 300, 500, 800, 1200];
  const levelIdx = LEVEL_THRESHOLDS.findIndex(t => t > points) - 1;
  const level    = Math.max(0, levelIdx === -2 ? LEVEL_THRESHOLDS.length - 1 : levelIdx);
  const LEVEL_NAMES = ['Seedling 🌱', 'Sprout 🌿', 'Green Cook 🥗', 'Eco Chef 👨‍🍳', 'Sustainability Pro 🌍', 'Planet Hero 🌟', 'Legend ♻️'];
  const nextPts   = LEVEL_THRESHOLDS[level + 1] || points;
  const progress  = Math.min(100, Math.round(((points - LEVEL_THRESHOLDS[level]) / (nextPts - LEVEL_THRESHOLDS[level])) * 100)) || 0;

  // Rank in leaderboard
  LEADERBOARD[5].pts = points;

  body.innerHTML = `
    <div class="screen-header">
      <div class="header-title">🌿 Eco Points</div>
    </div>

    <div class="eco-hero">
      <div class="eco-total" id="eco-counter">0</div>
      <div class="eco-total-label">Eco Points Earned</div>
      <div style="margin-top:var(--sp-3);font-size:var(--fs-sm);color:var(--cta)">${LEVEL_NAMES[level]}</div>
    </div>

    <div class="eco-level-bar">
      <div class="eco-level-fill" id="eco-bar" style="width:0%"></div>
    </div>
    <div class="eco-level-row">
      <span>${LEVEL_THRESHOLDS[level]} pts</span>
      <span>${progress}% to next level</span>
      <span>${level < LEVEL_NAMES.length - 1 ? nextPts + ' pts' : 'Max!'}</span>
    </div>

    <div style="display:flex;gap:var(--sp-4);margin:0 var(--sp-5) var(--sp-6);justify-content:space-around;">
      <div style="text-align:center">
        <div style="font-family:var(--font-serif);font-size:var(--fs-2xl);color:var(--cta)">${cooked}</div>
        <div style="font-size:var(--fs-xs);color:var(--text-muted)">Recipes cooked</div>
      </div>
      <div style="text-align:center">
        <div style="font-family:var(--font-serif);font-size:var(--fs-2xl);color:var(--cta)">${unlocked.length}</div>
        <div style="font-size:var(--fs-xs);color:var(--text-muted)">Badges earned</div>
      </div>
      <div style="text-align:center">
        <div style="font-family:var(--font-serif);font-size:var(--fs-2xl);color:var(--cta)">${level + 1}</div>
        <div style="font-size:var(--fs-xs);color:var(--text-muted)">Current level</div>
      </div>
    </div>

    <div class="section-row">
      <h2 class="section-title" style="padding:0;margin:0">Badges</h2>
      <span style="font-size:var(--fs-xs);color:var(--text-muted)">${unlocked.length}/${badges.length} earned</span>
    </div>
    <div class="badges-grid">
      ${badges.map((b, i) => {
        const earned = unlocked.includes(b.id);
        return `
          <div class="eco-badge ${earned ? 'unlocked' : 'locked'}" title="${b.desc}" style="animation-delay:${i * 0.07}s">
            <div class="eco-badge-icon">${b.icon}</div>
            <div class="eco-badge-name">${b.name}</div>
            ${earned ? '' : `<div style="font-size:9px;color:var(--text-muted);margin-top:2px">🔒 Locked</div>`}
          </div>
        `;
      }).join('')}
    </div>

    <div class="divider" style="margin:0 var(--sp-5)"></div>

    <h2 class="section-title" style="margin-top:var(--sp-5)">🏆 Leaderboard</h2>
    <div style="background:var(--bg-secondary);margin:0 var(--sp-5);border-radius:var(--r-lg);overflow:hidden;border:1px solid rgba(255,255,255,0.04)">
      ${LEADERBOARD.sort((a, b) => b.pts - a.pts).map((player, i) => `
        <div class="leaderboard-row" style="${player.isYou ? 'background:rgba(196,84,35,0.08);border-left:2px solid var(--cta)' : ''}">
          <div class="lb-rank ${i < 3 ? 'top' : ''}">${i + 1}</div>
          <div class="lb-avatar">${player.emoji}</div>
          <div class="lb-info">
            <div class="lb-name" style="${player.isYou ? 'color:var(--cta)' : ''}">${player.isYou ? 'You' : player.name}</div>
            ${player.streak ? `<div class="lb-sub">🔥 ${player.streak}-day streak</div>` : ''}
          </div>
          <div class="lb-points">${player.pts} pts</div>
        </div>
      `).join('')}
    </div>
    <div style="padding:var(--sp-4) var(--sp-5);text-align:center;font-size:var(--fs-xs);color:var(--text-muted)">
      Cook more recipes to climb the leaderboard! 🚀
    </div>
  `;

  // Animate counter
  animateCounter(document.getElementById('eco-counter'), 0, points, 1200);
  setTimeout(() => {
    document.getElementById('eco-bar').style.width = progress + '%';
  }, 100);
}

function animateCounter(el, from, to, duration) {
  if (!el || to === 0) { if (el) el.textContent = '0'; return; }
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(from + (to - from) * easeOut(progress));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
