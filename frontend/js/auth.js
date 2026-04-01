// auth.js — Handles login and signup form submission
const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');
const msgDiv = document.getElementById('msg');

const showMessage = (msg, type) => {
  if (!msgDiv) return;
  msgDiv.innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
  setTimeout(() => { if (msgDiv) msgDiv.innerHTML = ''; }, 3000);
};

// ── Signup Handler ────────────────────────────────────────────────────────────
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const data = await api.signup(name, email, password);
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({ name, email, role: 'client' }));
        window.location.href = 'index.html';
      } else {
        showMessage(data.msg || 'Signup failed', 'error');
      }
    } catch {
      showMessage('Server Error', 'error');
    }
  });
}

// ── Login Handler ─────────────────────────────────────────────────────────────
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const data = await api.login(email, password);

      if (!data.token) {
        showMessage(data.msg || 'Invalid credentials', 'error');
        return;
      }

      const role = data.user && data.user.role ? data.user.role : 'client';

      if (role === 'admin') {
        // Admin users go to the admin panel
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminUser', JSON.stringify(data.user));
        window.location.href = 'admin/dashboard.html';
      } else {
        // Client users go to the menu
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = 'index.html';
      }
    } catch {
      showMessage('Server Error', 'error');
    }
  });
}
