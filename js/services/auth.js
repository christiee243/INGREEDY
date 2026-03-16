// ============================================
// INGREEDY – Auth Service (User Database)
// Supports Firebase with localStorage fallback
// ============================================
import { CONFIG } from '../config.js';

const USERS_KEY    = 'ingreedy_users';
const SESSION_KEY  = 'ingreedy_session';

// --- Firebase Initialization ---
let auth = null;
let db = null;
let fbAuth = null;
let fbFirestore = null;
let isFirebase = false;

// Top level init
if (CONFIG.FIREBASE_CONFIG && CONFIG.FIREBASE_CONFIG.apiKey) {
  try {
    const firebaseApp = await import('https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js');
    fbAuth = await import('https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js');
    fbFirestore = await import('https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js');

    const app = firebaseApp.initializeApp(CONFIG.FIREBASE_CONFIG);
    auth = fbAuth.getAuth(app);
    db = fbFirestore.getFirestore(app);
    isFirebase = true;
    console.log("🔥 Firebase Auth & Firestore Enabled");
  } catch (err) {
    console.error("Failed to initialize Firebase, falling back to local storage:", err);
  }
} else {
  console.log("📁 Firebase not configured. Using localStorage Fallback.");
}

// ---- Local Storage Helpers (Fallback) ----
function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function hashPassword(pw) {
  let hash = 0;
  for (let i = 0; i < pw.length; i++) {
    hash = ((hash << 5) - hash) + pw.charCodeAt(i);
    hash |= 0;
  }
  return 'h_' + Math.abs(hash).toString(36);
}
function startSession(user) {
  const { password: _, ...safeUser } = user;
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
}

// ---- Public API ----

export async function registerUser({ name, email, password, diet = 'all' }) {
  if (isFirebase) {
    try {
      const userCredential = await fbAuth.createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await fbAuth.updateProfile(user, { displayName: name });
      
      const userData = {
        id: user.uid,
        name: name.trim(),
        email: email.toLowerCase().trim(),
        diet: diet,
        avatar: '👨‍🍳',
        createdAt: new Date().toISOString()
      };
      
      // Save to Firestore
      await fbFirestore.setDoc(fbFirestore.doc(db, "users", user.uid), userData);
      
      startSession(userData);
      return { ok: true, user: userData };
    } catch (error) {
      return { ok: false, error: error.message.replace('Firebase: ', '') };
    }
  }

  // FALLBACK
  const users = getUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: 'An account with this email already exists.' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }
  const user = {
    id:        Date.now(),
    name:      name.trim(),
    email:     email.toLowerCase().trim(),
    password:  hashPassword(password),
    createdAt: new Date().toISOString(),
    avatar:    '👨‍🍳',
    diet:      diet,
  };
  users.push(user);
  saveUsers(users);
  startSession(user);
  return { ok: true, user };
}

export async function loginUser({ email, password }) {
  if (isFirebase) {
    try {
      const userCredential = await fbAuth.signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Fetch user details from Firestore
      const docSnap = await fbFirestore.getDoc(fbFirestore.doc(db, "users", user.uid));
      let userData = { id: user.uid, name: user.displayName, email: user.email, diet: 'all' };
      if (docSnap.exists()) {
        userData = { ...userData, ...docSnap.data() };
      }
      
      startSession(userData);
      return { ok: true, user: userData };
    } catch (error) {
      return { ok: false, error: 'Invalid email or password.' };
    }
  }

  // FALLBACK
  const users = getUsers();
  const user  = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
  if (!user) return { ok: false, error: 'No account found with this email.' };
  if (user.password !== hashPassword(password)) return { ok: false, error: 'Incorrect password.' };
  
  startSession(user);
  return { ok: true, user };
}

export function getCurrentUser() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function isLoggedIn() {
  return !!localStorage.getItem(SESSION_KEY);
}

export async function updateCurrentUser(fields) {
  const session = getCurrentUser();
  if (!session) return;
  
  if (isFirebase) {
    try {
      await fbFirestore.updateDoc(fbFirestore.doc(db, "users", session.id), fields);
      const updatedUser = { ...session, ...fields };
      localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
    } catch (e) {
      console.error("Failed to update Firestore profile", e);
    }
    return;
  }

  // FALLBACK
  const users = getUsers();
  const idx   = users.findIndex(u => u.id === session.id);
  if (idx < 0) return;
  Object.assign(users[idx], fields);
  saveUsers(users);
  
  const { password: _, ...safeUser } = users[idx];
  localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, ...safeUser }));
}

export async function logoutUser() {
  if (isFirebase) {
    try {
      await fbAuth.signOut(auth);
    } catch(e) {}
  }
  localStorage.removeItem(SESSION_KEY);
}
