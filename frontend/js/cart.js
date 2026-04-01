/* cart.js — Irani Cafe cart & checkout logic */

const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalElement = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const qrModal = document.getElementById('qr-modal');
const receiptModal = document.getElementById('receipt-modal');
const proceedBtn = document.getElementById('proceed-btn');
const closeReceiptBtn = document.getElementById('close-receipt-btn');

let cartData = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
  if (!api.isLoggedIn()) { window.location.href = 'login.html'; return; }
  renderCart();
});

// ── Render Cart ───────────────────────────────────────────────────
function renderCart() {
  if (!cartItemsContainer) return;
  let total = 0;

  if (cartData.length === 0) {
    cartItemsContainer.innerHTML = `
      <div style="text-align:center;padding:3rem;color:#94a3b8">
        <div style="font-size:3rem;margin-bottom:1rem">🛒</div>
        <h3 style="color:#64748b;margin-bottom:0.5rem">Your cart is empty</h3>
        <p style="margin-bottom:1rem;font-size:0.875rem">Add items from the menu to get started.</p>
        <a href="index.html" style="display:inline-block;padding:0.6rem 1.5rem;background:#6F4E37;color:#fff;border-radius:8px;font-weight:600;text-decoration:none">Browse Menu →</a>
      </div>`;
    if (cartTotalElement) cartTotalElement.textContent = '0.00';
    return;
  }

  cartItemsContainer.innerHTML = cartData.map(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    return `
    <div class="cart-item">
      <div style="flex:1">
        <div style="font-weight:700;color:#2d1b0e;margin-bottom:0.2rem">${item.name}</div>
        <div style="font-size:0.8rem;color:#6b5344">₹${item.price.toFixed(2)} each</div>
      </div>
      <div style="display:flex;align-items:center;gap:0.5rem">
        <span style="font-weight:700;color:#6F4E37;min-width:60px;text-align:right">₹${itemTotal.toFixed(2)}</span>
        <div style="display:flex;align-items:center;gap:0.35rem">
          <button onclick="updateQty(${item.id}, -1)" style="width:28px;height:28px;border:1.5px solid #e2e8f0;border-radius:6px;background:#f8fafc;cursor:pointer;font-size:1rem;font-weight:700;transition:all 0.15s" onmouseover="this.style.background='#fee2e2'" onmouseout="this.style.background='#f8fafc'">-</button>
          <span style="min-width:22px;text-align:center;font-weight:600">${item.quantity}</span>
          <button onclick="updateQty(${item.id},  1)" style="width:28px;height:28px;border:1.5px solid #e2e8f0;border-radius:6px;background:#f8fafc;cursor:pointer;font-size:1rem;font-weight:700;transition:all 0.15s" onmouseover="this.style.background='#dcfce7'" onmouseout="this.style.background='#f8fafc'">+</button>
        </div>
        <button onclick="removeItem(${item.id})" style="padding:0.3rem 0.6rem;border:none;border-radius:6px;background:#fee2e2;color:#991b1b;cursor:pointer;font-size:0.75rem;font-weight:600;transition:all 0.15s">✕</button>
      </div>
    </div>`;
  }).join('');

  if (cartTotalElement) cartTotalElement.textContent = total.toFixed(2);
}

// ── Quantity & Remove ─────────────────────────────────────────────
window.updateQty = (id, change) => {
  const item = cartData.find(i => i.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) cartData = cartData.filter(i => i.id !== id);
  }
  saveAndRender();
};

window.removeItem = (id) => {
  cartData = cartData.filter(i => i.id !== id);
  saveAndRender();
};

function saveAndRender() {
  localStorage.setItem('cart', JSON.stringify(cartData));
  renderCart();
}

// ── Modal Helpers (flex-based, not class-based) ───────────────────
window.openModal = (id) => {
  const el = document.getElementById(id);
  if (el) el.style.display = 'flex';
};
window.closeModal = (id) => {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
};

// ── Checkout Flow ─────────────────────────────────────────────────
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    if (cartData.length === 0) {
      showToast('Your cart is empty!', 'error'); return;
    }
    const paymentMethod = document.getElementById('payment-method').value;
    if (paymentMethod === 'UPI') {
      openModal('qr-modal');
    } else {
      // Cash/Card — skip QR, go directly to order
      placeOrder();
    }
  });
}

if (proceedBtn) {
  proceedBtn.addEventListener('click', () => placeOrder());
}

async function placeOrder() {
  const paymentMethod = document.getElementById('payment-method').value;
  const totalAmount = parseFloat(cartTotalElement.textContent);

  const items = cartData.map(i => ({
    name: i.name, quantity: i.quantity, price: i.price, category: i.category
  }));

  try {
    const res = await api.placeOrder({ items, totalAmount, paymentMethod });
    if (res._id) {
      closeModal('qr-modal');
      document.getElementById('receipt-id').textContent = '#' + res._id.slice(-8).toUpperCase();
      document.getElementById('receipt-amount').textContent = `₹${totalAmount.toFixed(2)}`;
      document.getElementById('receipt-date').textContent = new Date().toLocaleString('en-IN');
      openModal('receipt-modal');
      localStorage.removeItem('cart');
      cartData = [];
    } else {
      showToast(res.msg || 'Failed to place order', 'error');
    }
  } catch (err) {
    console.error(err);
    showToast('Server error. Please try again.', 'error');
  }
}

if (closeReceiptBtn) {
  closeReceiptBtn.addEventListener('click', () => window.location.href = 'orders.html');
}
