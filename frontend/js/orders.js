// orders.js — Client order history with review support
// NOTE: API_URL is defined in api.js (loaded before this script)

let reviewingOrderId = null;

document.addEventListener('DOMContentLoaded', async () => {
  const ordersContainer = document.getElementById('orders-container');

  if (!api.isLoggedIn()) {
    window.location.href = 'login.html';
    return;
  }

  // Show loading state
  ordersContainer.innerHTML = '<p style="color:#6F4E37;font-weight:500">⏳ Loading your orders...</p>';

  try {
    const orders = await api.getOrders();

    // Guard: if API returned an error object instead of array (e.g. expired/invalid token)
    if (!Array.isArray(orders)) {
      if (orders && (orders.msg || orders.message)) {
        // Token invalid or expired — force re-login
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
        return;
      }
      ordersContainer.innerHTML = '<p class="alert alert-error">Could not load orders. Please try again.</p>';
      return;
    }

    renderOrders(orders, ordersContainer);
  } catch (err) {
    console.error('Orders fetch error:', err);
    ordersContainer.innerHTML = '<p class="alert alert-error">Failed to connect to server. Make sure the backend is running on port 5000.</p>';
  }
});

function statusColor(status) {
  // Handle both new enum values AND legacy 'Placed' status
  const s = (status || 'live').toLowerCase();
  const isLive = s === 'live' || s === 'placed';
  const keyMap = { live: 'live', placed: 'live', completed: 'completed', cancelled: 'cancelled' };
  const map = { live: '#b45309', completed: '#065f46', cancelled: '#991b1b' };
  const bg = { live: 'rgba(245,158,11,0.12)', completed: 'rgba(16,185,129,0.12)', cancelled: 'rgba(239,68,68,0.12)' };
  const key = keyMap[s] || 'live';
  return `style="background:${bg[key] || '#f1f5f9'};color:${map[key] || '#1e293b'};padding:0.2rem 0.6rem;border-radius:99px;font-size:0.78rem;font-weight:600"`;
}

function renderOrders(orders, container) {
  if (!orders || orders.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:3rem;color:#94a3b8">
        <div style="font-size:3rem;margin-bottom:1rem">🛒</div>
        <h3 style="color:#64748b;margin-bottom:0.5rem">No orders yet</h3>
        <p>Your order history will appear here once you place an order.</p>
        <a href="index.html" style="display:inline-block;margin-top:1rem;padding:0.6rem 1.5rem;background:#6F4E37;color:#fff;border-radius:8px;font-weight:600;text-decoration:none">Browse Menu</a>
      </div>`;
    return;
  }

  container.innerHTML = orders.map(order => {
    const status = (order.status || 'live').toLowerCase();
    const isCompleted = status === 'completed';
    const displayStatus = (status === 'placed' || status === 'live') ? 'LIVE' : status.toUpperCase();
    return `
    <div class="order-card">
      <div class="order-header">
        <div>
          <strong>Order #${order._id.slice(-8).toUpperCase()}</strong><br>
          <small style="color:#94a3b8">${new Date(order.date).toLocaleString('en-IN')}</small>
        </div>
        <span class="status-badge" ${statusColor(status)}>${displayStatus}</span>
      </div>
      <div style="margin-bottom:1rem">
        ${order.items.map(item => `
          <div style="display:flex;justify-content:space-between;margin-bottom:0.35rem;font-size:0.9rem">
            <span>${item.name} × ${item.quantity}</span>
            <span style="color:#6F4E37;font-weight:600">₹${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;border-top:1px solid #eee;padding-top:0.6rem;align-items:center;flex-wrap:wrap;gap:0.5rem">
        <span style="color:#64748b;font-size:0.85rem">📱 ${order.paymentMethod}</span>
        <strong style="font-size:1rem;color:#6F4E37">Total: ₹${order.totalAmount.toFixed(2)}</strong>
      </div>
      ${isCompleted ? `
        <div style="margin-top:0.75rem">
          <button onclick="openReviewModal('${order._id}')" style="background:#4f46e5;color:#fff;border:none;padding:0.4rem 0.9rem;border-radius:8px;cursor:pointer;font-size:0.8rem;font-weight:600">
            ⭐ Leave a Review
          </button>
        </div>` : ''}
    </div>`;
  }).join('');
}

// ─── Review Modal ─────────────────────────────────────────────────────────────
window.openReviewModal = function (orderId) {
  reviewingOrderId = orderId;
  const modal = document.getElementById('review-modal');
  const label = document.getElementById('review-order-label');
  if (label) label.textContent = `Order: #${orderId.slice(-8).toUpperCase()}`;
  const rating = document.getElementById('review-rating');
  if (rating) rating.value = '5';
  const comment = document.getElementById('review-comment');
  if (comment) comment.value = '';
  const msg = document.getElementById('review-msg');
  if (msg) msg.innerHTML = '';
  if (modal) modal.style.display = 'flex';
};

window.closeReviewModal = function () {
  const modal = document.getElementById('review-modal');
  if (modal) modal.style.display = 'none';
  reviewingOrderId = null;
};

window.submitReview = async function () {
  const rating = parseInt(document.getElementById('review-rating').value);
  const comment = document.getElementById('review-comment').value.trim();
  const msgEl = document.getElementById('review-msg');

  try {
    const res = await fetch(`${API_URL}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': localStorage.getItem('token')
      },
      body: JSON.stringify({ orderId: reviewingOrderId, rating, comment })
    });
    const data = await res.json();
    if (res.ok) {
      msgEl.innerHTML = '<div style="color:#065f46;font-weight:600;margin-bottom:0.5rem">✅ Review submitted! Thank you.</div>';
      setTimeout(() => window.closeReviewModal(), 1500);
    } else {
      msgEl.innerHTML = `<div style="color:#991b1b;margin-bottom:0.5rem">${data.msg || 'Failed to submit review'}</div>`;
    }
  } catch {
    msgEl.innerHTML = '<div style="color:#991b1b;margin-bottom:0.5rem">Server error. Try again.</div>';
  }
};
