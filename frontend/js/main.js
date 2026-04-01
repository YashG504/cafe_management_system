/* ═══════════════════════════════════════════════════════
   main.js — Irani Cafe Customer App
   Features: search, favorites, star ratings, floating cart,
             personalised greeting
═══════════════════════════════════════════════════════ */

// ── Product catalogue ─────────────────────────────────────────────
const products = [
  // Irani Specials
  { id: 101, name: 'Irani Chai', category: 'Coffee', price: 40, image: 'https://imgs.search.brave.com/7dI3-cOFEaZqYZPA9uBxK2LowiTCPp-ZqxaS8QbsT-0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL1Mv/YXBsdXMtbWVkaWEt/bGlicmFyeS1zZXJ2/aWNlLW1lZGlhLzQ3/MGFjY2YzLWVkZjYt/NDFjNi05NTUzLWJj/OGVkNmFiN2MwOS5f/X0NSMCwwLDE0NjQs/NjAwX1BUMF9TWDE0/NjRfVjFfX18uanBn', desc: 'Classic Irani-style chai, spiced & creamy', badge: '🏆 Special', rating: 4.9, reviews: 142 },
  { id: 102, name: 'Bun Maska', category: 'Snacks', price: 60, image: 'https://imgs.search.brave.com/XpwZ4Kbr2Sh3dkYcGeGWFuIO4qCwDcq-Zv_6T9_f0Bs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1w/aG90by9idW4tbWFz/a2EtZmVhdHVyZXMt/c2xpZ2h0bHktc3dl/ZXQtMjYwbnctMTg4/ODU4MzYwNS5qcGc', desc: 'Soft bun with generous butter spread', badge: '🏆 Special', rating: 4.8, reviews: 98 },

  // Coffee
  { id: 1, name: 'Cappuccino', category: 'Coffee', price: 180, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&q=80', desc: 'Espresso with steamed milk foam', rating: 4.7, reviews: 76 },
  { id: 2, name: 'Espresso', category: 'Coffee', price: 120, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&q=80', desc: 'Rich, bold single shot', rating: 4.6, reviews: 54 },
  { id: 3, name: 'Latte', category: 'Coffee', price: 160, image: 'https://images.unsplash.com/photo-1595434091143-b375ced5fe5c?w=500&q=80', desc: 'Smooth espresso with whole milk', rating: 4.5, reviews: 61 },

  // Snacks
  { id: 4, name: 'Croissant', category: 'Snacks', price: 150, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80', desc: 'Buttery, flaky French pastry', rating: 4.4, reviews: 43 },
  { id: 5, name: 'Club Sandwich', category: 'Snacks', price: 250, image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=500&q=80', desc: 'Triple-decker toasted sandwich', rating: 4.6, reviews: 83 },
  { id: 12, name: 'Bagel', category: 'Snacks', price: 130, image: 'https://imgs.search.brave.com/bAqj0c82wUKsOM6D7fr3g-ocy1fn9uKl8W_YA6CHqVg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTEx/NzQxODMwL3Bob3Rv/L2JhZ2VsLXdpdGgt/Y3JlYW0tY2hlZXNl/LW9uLXdoaXRlLWJh/Y2tncm91bmQud2Vi/cD9hPTEmYj0xJnM9/NjEyeDYxMiZ3PTAm/az0yMCZjPVRhTmsw/Uk5CcFBIOWRlREh6/U2RVY25aazM3ckxt/NmRUTkNIY0hrelBO/MFE9', desc: 'New York-style bagel with cream cheese', rating: 4.3, reviews: 29 },
  { id: 13, name: 'Paneer Wrap', category: 'Snacks', price: 220, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80', desc: 'Spicy paneer in a soft tortilla', rating: 4.5, reviews: 51 },
  { id: 16, name: 'Samosa', category: 'Snacks', price: 40, image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=500&q=80', desc: 'Crispy pastry filled with spiced potatoes', rating: 4.8, reviews: 137 },

  // Desserts
  { id: 6, name: 'Cheesecake', category: 'Desserts', price: 280, image: 'https://imgs.search.brave.com/TJTQliFcArI_kg5ZkajYdOT7FRy2HsN8MztW4fjJLPc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjYv/NDMyLzY5NS9zbWFs/bC9jaGVlc2VjYWtl/LWRpc2gtd2l0aC13/aGl0ZS1wbGF0ZS1p/bi13aGl0ZS1iYWNr/Z3JvdW5kLWFpLWdl/bmVyYXRlLWZyZWUt/cGhvdG8uanBn', desc: 'New York-style creamy cheesecake', rating: 4.7, reviews: 68 },
  { id: 7, name: 'Brownie', category: 'Desserts', price: 180, image: 'https://imgs.search.brave.com/v4nF8MKDwwNeLiAjQLqC3Bs2X_PPLyeOLiSdFBrIOmY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTI2/NTIwMDg3OC9waG90/by9iYWtlZC1waWVj/ZXMtb2YtYnJvd25p/ZS1jaG9jb2xhdGUt/Y2FrZS13aXRoLW51/dHMtb24tYS1icm93/bi1waWVjZS1vZi1w/YXBlci5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9bUtRRWNu/UGU3a0FmcktKc1g2/TzgxSzV2X1hxWWtZ/WHBFSEwtRVlOODVP/az0', desc: 'Fudgy chocolate brownie with nuts', rating: 4.6, reviews: 92 },
  { id: 14, name: 'Tiramisu', category: 'Desserts', price: 300, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80', desc: 'Classic Italian coffee-flavoured dessert', rating: 4.9, reviews: 55 },
  { id: 17, name: 'Mawa Cake', category: 'Desserts', price: 100, image: 'https://imgs.search.brave.com/KDIqciHWhEkj0Lm1BXXEjczJFqj6bg9M7_tzAM3appM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y29va3dpdGhtYW5h/bGkuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDEzLzA4L0Vn/Z2xlc3MtTWF3YS1D/YWtlLUluZGlhbi5q/cGc', desc: 'Traditional Irani-style Mawa cake', rating: 4.7, reviews: 112 },

  // Beverages
  { id: 8, name: 'Iced Tea', category: 'Beverages', price: 120, image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=500&q=80', desc: 'Chilled lemon iced tea', rating: 4.4, reviews: 38 },
  { id: 9, name: 'Smoothie', category: 'Beverages', price: 220, image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500&q=80', desc: 'Fresh fruit blended smoothie', rating: 4.3, reviews: 27 },
  { id: 15, name: 'Orange Juice', category: 'Beverages', price: 140, image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&q=80', desc: 'Freshly squeezed orange juice', rating: 4.5, reviews: 44 },
  { id: 18, name: 'Rose Falooda', category: 'Beverages', price: 150, image: 'https://imgs.search.brave.com/miCEAmBwTPF36bAnCC9azdgsokRpuCqlC__IaeYBy0k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/dGhlLXJvc2UtZmFs/b29kYS1yZWNpcGUt/rOYWwtZmFsdWRh/LXJlY2lwZS1pcy1h/LXJpY2gtdjAtNWZ5/emV2dXpmeXZjMS5q/cGc_d2lkdGg9NjQw/JmNyb3A9c21hcnQm/YXV0bz13ZWJwJnM9/NmM0N2U2MzlhY2Zi/ODZmMTJkMGMwNTFk/YTg1ZTQxZjBlYjhm/NmFlYg', desc: 'Traditional rose flavoured falooda', rating: 4.8, reviews: 78 },
];

// Make products globally accessible for other pages (favorites.html etc.)
window.products = products;

// ── App state ─────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentCategory = 'All';
let searchQuery = '';

// ── DOM refs ──────────────────────────────────────────────────────
const menuGrid = document.getElementById('menu-grid');
const cartCount = document.getElementById('cart-count');
const logoutBtn = document.getElementById('logout-btn');
const searchInput = document.getElementById('search-input');
const resultsInfo = document.getElementById('results-info');
const floatingCart = document.getElementById('floating-cart');

// ── Init ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setGreeting();
  updateUI();
  updateCartCount();
  updateFavBadge();
  renderMenu('All');
  setupFilterBtns();
  setupSearch();
  setupLogout();
});

// ── Greeting ──────────────────────────────────────────────────────
function setGreeting() {
  const hour = new Date().getHours();
  const greetEl = document.getElementById('greeting-time');
  const nameEl = document.getElementById('hero-name');
  const navNameEl = document.getElementById('nav-user-name');

  if (greetEl) {
    greetEl.textContent = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  }

  const userStr = localStorage.getItem('user');
  if (userStr && nameEl) {
    try {
      const user = JSON.parse(userStr);
      const firstName = (user.name || 'friend').split(' ')[0];
      nameEl.textContent = firstName;
      if (navNameEl) navNameEl.textContent = firstName;
    } catch { /* ignore */ }
  }
}

// ── Auth UI ───────────────────────────────────────────────────────
function updateUI() {
  const authLinks = document.getElementById('auth-links');
  const userLinks = document.getElementById('user-links');
  if (api.isLoggedIn()) {
    if (authLinks) authLinks.style.display = 'none';
    if (userLinks) userLinks.style.display = 'flex';
  } else {
    if (authLinks) authLinks.style.display = 'flex';
    if (userLinks) userLinks.style.display = 'none';
  }
}

// ── Star rendering ────────────────────────────────────────────────
function starsHtml(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) s += '★';
    else if (i === full && half) s += '½';
    else s += '☆';
  }
  return s;
}

// ── Render Menu ───────────────────────────────────────────────────
function renderMenu(category, query) {
  if (!menuGrid) return;

  currentCategory = category || currentCategory;
  if (query !== undefined) searchQuery = query;

  let items = products;

  // Category filter
  if (currentCategory === 'Favorites') {
    items = products.filter(p => favorites.includes(p.id));
  } else if (currentCategory !== 'All') {
    items = products.filter(p => p.category === currentCategory);
  }

  // Search filter
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    items = items.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.desc || '').toLowerCase().includes(q)
    );
  }

  // Update results info
  if (resultsInfo) {
    if (searchQuery.trim()) {
      resultsInfo.textContent = `${items.length} result${items.length !== 1 ? 's' : ''} for "${searchQuery}"`;
    } else if (currentCategory === 'Favorites') {
      resultsInfo.textContent = `${items.length} favourite item${items.length !== 1 ? 's' : ''}`;
    } else {
      resultsInfo.textContent = '';
    }
  }

  if (items.length === 0) {
    menuGrid.innerHTML = `
      <div class="empty-state">
        <div class="es-icon">${currentCategory === 'Favorites' ? '💔' : '🔍'}</div>
        <h3>${currentCategory === 'Favorites' ? 'No favourites yet' : 'No items found'}</h3>
        <p>${currentCategory === 'Favorites' ? 'Heart an item on the menu to save it here!' : 'Try a different search term or category.'}</p>
      </div>`;
    return;
  }

  menuGrid.innerHTML = items.map(product => {
    const isFav = favorites.includes(product.id);
    const cartItem = cart.find(c => c.id === product.id);
    const inCart = !!cartItem;
    return `
    <div class="menu-card" id="card-${product.id}">
      <div class="card-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="card-category-badge">${product.category}</span>
        ${product.badge ? `<span style="position:absolute;bottom:0.6rem;left:0.75rem;background:rgba(255,215,0,0.92);color:#2d1b0e;font-size:0.68rem;font-weight:700;padding:0.2rem 0.55rem;border-radius:99px">${product.badge}</span>` : ''}
        <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFav(${product.id})" title="${isFav ? 'Remove from favourites' : 'Add to favourites'}">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="card-body">
        <h3 class="card-title">${product.name}</h3>
        <div class="card-rating">
          <span class="stars">${starsHtml(product.rating)}</span>
          <span class="rating-count">${product.rating} (${product.reviews})</span>
        </div>
        ${product.desc ? `<p style="font-size:0.78rem;color:#6b5344;margin-bottom:0.5rem;line-height:1.4">${product.desc}</p>` : ''}
        <div class="card-footer">
          <span class="card-price">₹${product.price}</span>
          <button class="add-btn ${inCart ? 'in-cart' : ''}" onclick="addToCart(${product.id})" id="add-btn-${product.id}">
            ${inCart ? `✓ In Cart (${cartItem.quantity})` : '+ Add'}
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ── Filter buttons ────────────────────────────────────────────────
function setupFilterBtns() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.category);
    });
  });
}

// ── Search ────────────────────────────────────────────────────────
function setupSearch() {
  if (!searchInput) return;
  let debounce;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => renderMenu(currentCategory, searchInput.value), 250);
  });
}

// ── Favourites ────────────────────────────────────────────────────
window.toggleFav = (id) => {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const idx = favorites.indexOf(id);
  if (idx === -1) {
    favorites.push(id);
    showToast(`❤️ ${product.name} added to favourites`, 'info');
  } else {
    favorites.splice(idx, 1);
    showToast(`💔 ${product.name} removed from favourites`, 'error');
  }

  saveFavorites();
  updateFavBadge();
  // Re-render only that card
  renderMenu();
};

function saveFavorites() {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function updateFavBadge() {
  const el = document.getElementById('fav-count-badge');
  if (el) el.textContent = favorites.length;
}

// ── Cart ──────────────────────────────────────────────────────────
window.addToCart = (id) => {
  if (!api.isLoggedIn()) {
    showToast('Please login to order!', 'error');
    setTimeout(() => window.location.href = 'login.html', 1500);
    return;
  }

  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
    showToast(`${product.name} × ${existing.quantity} in cart`, 'success');
  } else {
    cart.push({ ...product, quantity: 1 });
    showToast(`${product.name} added to cart!`, 'success');
  }

  saveCart();
  updateCartCount();
  updateFloatingCart();

  // Update only this card's button
  const btn = document.getElementById(`add-btn-${id}`);
  if (btn) {
    const item = cart.find(c => c.id === id);
    btn.textContent = `✓ In Cart (${item.quantity})`;
    btn.classList.add('in-cart');
  }
};

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((a, i) => a + i.quantity, 0);
  if (cartCount) cartCount.textContent = count;
  const fc = document.getElementById('floating-cart-count');
  if (fc) fc.textContent = count;
}

function updateFloatingCart() {
  if (!floatingCart) return;
  const count = cart.reduce((a, i) => a + i.quantity, 0);
  const total = cart.reduce((a, i) => a + i.price * i.quantity, 0);
  const totalEl = document.getElementById('floating-cart-total');
  if (totalEl) totalEl.textContent = total.toFixed(0);
  const countEl = document.getElementById('floating-cart-count');
  if (countEl) countEl.textContent = count;
  floatingCart.style.display = count > 0 ? 'block' : 'none';
}

// ── Toast ─────────────────────────────────────────────────────────
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `show ${type}`;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { toast.className = ''; }, 3000);
}

// ── Logout ────────────────────────────────────────────────────────
function setupLogout() {
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('cart');
      window.location.href = 'login.html';
    });
  }
}
