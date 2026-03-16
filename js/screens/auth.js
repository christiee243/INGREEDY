// ============================================
// INGREEDY – Auth Screen (Login + Signup)
// ============================================
import { navigateTo }              from '../app.js';
import { registerUser, loginUser } from '../services/auth.js';
import { savePrefs }               from '../services/storage.js';

export function initAuth() {
  const body = document.getElementById('auth-body');
  renderLogin(body);
}

function renderLogin(body) {
  body.innerHTML = `
    <div class="auth-brand">
      <div class="auth-flame">🍳</div>
      <div class="auth-logo-name">Ingreedy</div>
      <div class="auth-tagline">Cook Smart · Waste Less · Earn More</div>
    </div>

    <div class="auth-card">
      <div class="auth-tabs">
        <div class="auth-tab active" id="tab-login">Log In</div>
        <div class="auth-tab"       id="tab-signup">Sign Up</div>
      </div>

      <!-- Login form -->
      <form id="login-form" class="auth-form" novalidate>
        <div class="input-group">
          <label class="input-label" for="login-email">Email</label>
          <input class="input-field" id="login-email" type="email" placeholder="you@example.com" autocomplete="email" required>
        </div>
        <div class="input-group">
          <label class="input-label" for="login-pw">Password</label>
          <div class="pw-wrap">
            <input class="input-field" id="login-pw" type="password" placeholder="Your password" autocomplete="current-password" required>
            <button type="button" class="pw-eye" data-target="login-pw">👁</button>
          </div>
        </div>
        <div class="auth-error" id="login-error"></div>
        <button type="submit" class="btn btn-primary btn-full" id="login-btn">Log In</button>
        <div class="auth-divider"><span>or</span></div>
        <button type="button" class="btn btn-secondary btn-full" id="guest-btn">Continue as Guest</button>
      </form>

      <!-- Signup form (hidden initially) -->
      <form id="signup-form" class="auth-form" style="display:none" novalidate>
        <div class="input-group">
          <label class="input-label" for="signup-name">Your Name</label>
          <input class="input-field" id="signup-name" type="text" placeholder="e.g. Priya" autocomplete="given-name" required>
        </div>
        <div class="input-group">
          <label class="input-label" for="signup-email">Email</label>
          <input class="input-field" id="signup-email" type="email" placeholder="you@example.com" autocomplete="email" required>
        </div>
        <div class="input-group">
          <label class="input-label" for="signup-pw">Password</label>
          <div class="pw-wrap">
            <input class="input-field" id="signup-pw" type="password" placeholder="Min. 6 characters" autocomplete="new-password" required>
            <button type="button" class="pw-eye" data-target="signup-pw">👁</button>
          </div>
        </div>
        <div class="input-group">
          <label class="input-label" for="signup-diet">Diet (optional)</label>
          <select class="input-field" id="signup-diet">
            <option value="all">All / No preference</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="non-vegetarian">Non-Vegetarian</option>
          </select>
        </div>
        <div class="auth-error" id="signup-error"></div>
        <button type="submit" class="btn btn-primary btn-full" id="signup-btn">Create Account 🌱</button>
      </form>
    </div>

    <div style="text-align:center;padding:var(--sp-4) var(--sp-5);font-size:var(--fs-xs);color:var(--text-muted)">
      Your data stays on this device — no external server required.
    </div>
  `;

  // Tab switching
  document.getElementById('tab-login').onclick  = () => showTab(body, 'login');
  document.getElementById('tab-signup').onclick = () => showTab(body, 'signup');

  // Password visibility toggles
  body.querySelectorAll('.pw-eye').forEach(btn => {
    btn.onclick = () => {
      const input = document.getElementById(btn.dataset.target);
      input.type = input.type === 'password' ? 'text' : 'password';
      btn.textContent = input.type === 'password' ? '👁' : '🙈';
    };
  });

  // Login submit
  document.getElementById('login-form').onsubmit = e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const pw    = document.getElementById('login-pw').value;
    const btn   = document.getElementById('login-btn');
    btn.textContent = 'Logging in…';
    btn.disabled = true;

    setTimeout(async () => {
      const result = await loginUser({ email, password: pw });
      if (result.ok) {
        savePrefs({ name: result.user.name, diet: result.user.diet });
        navigateTo('home');
      } else {
        document.getElementById('login-error').textContent = result.error;
        btn.textContent = 'Log In';
        btn.disabled = false;
      }
    }, 600);
  };

  // Signup submit
  document.getElementById('signup-form').onsubmit = e => {
    e.preventDefault();
    const name  = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const pw    = document.getElementById('signup-pw').value;
    const diet  = document.getElementById('signup-diet').value;
    const btn   = document.getElementById('signup-btn');
    btn.textContent = 'Creating account…';
    btn.disabled = true;

    setTimeout(async () => {
      const result = await registerUser({ name, email, password: pw, diet });
      if (result.ok) {
        savePrefs({ name: result.user.name, diet });
        navigateTo('home');
      } else {
        document.getElementById('signup-error').textContent = result.error;
        btn.textContent = 'Create Account 🌱';
        btn.disabled = false;
      }
    }, 700);
  };

  // Guest
  document.getElementById('guest-btn').onclick = () => {
    savePrefs({ name: 'Guest Chef' });
    navigateTo('home');
  };
}

function showTab(body, tab) {
  const isLogin = tab === 'login';
  document.getElementById('login-form').style.display  = isLogin  ? '' : 'none';
  document.getElementById('signup-form').style.display = !isLogin ? '' : 'none';
  document.getElementById('tab-login').classList.toggle('active', isLogin);
  document.getElementById('tab-signup').classList.toggle('active', !isLogin);
  // Clear errors
  document.getElementById('login-error').textContent  = '';
  document.getElementById('signup-error').textContent = '';
}
