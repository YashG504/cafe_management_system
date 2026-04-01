const ADMIN_API = 'http://localhost:5000/api';

const adminApi = {
  // ── Auth helpers ──────────────────────────────────────
  getHeaders: () => {
    const token = localStorage.getItem('adminToken');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'x-auth-token': token } : {})
    };
  },

  isAdmin: () => {
    const token = localStorage.getItem('adminToken');
    const user = JSON.parse(localStorage.getItem('adminUser') || 'null');
    return !!token && user && user.role === 'admin';
  },

  getAdminUser: () => JSON.parse(localStorage.getItem('adminUser') || 'null'),

  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.href = '../login.html';
  },

  // ── Admin Auth ────────────────────────────────────────
  login: async (email, password) => {
    const res = await fetch(`${ADMIN_API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  adminSignup: async (name, email, password, adminSecret) => {
    const res = await fetch(`${ADMIN_API}/auth/admin/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, adminSecret })
    });
    return res.json();
  },

  // ── Orders ────────────────────────────────────────────
  getOrders: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.customer) params.append('customer', filters.customer);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    const res = await fetch(`${ADMIN_API}/admin/orders?${params}`, {
      headers: adminApi.getHeaders()
    });
    return res.json();
  },

  updateOrderStatus: async (id, status) => {
    const res = await fetch(`${ADMIN_API}/admin/orders/${id}/status`, {
      method: 'PATCH',
      headers: adminApi.getHeaders(),
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  getSlip: async (id) => {
    const res = await fetch(`${ADMIN_API}/admin/orders/${id}/slip`, {
      headers: adminApi.getHeaders()
    });
    return res.json();
  },

  // ── Customers ─────────────────────────────────────────
  getCustomers: async () => {
    const res = await fetch(`${ADMIN_API}/admin/customers`, {
      headers: adminApi.getHeaders()
    });
    return res.json();
  },

  getCustomerOrders: async (id) => {
    const res = await fetch(`${ADMIN_API}/admin/customers/${id}/orders`, {
      headers: adminApi.getHeaders()
    });
    return res.json();
  },

  // ── Reviews ───────────────────────────────────────────
  getReviews: async () => {
    const res = await fetch(`${ADMIN_API}/admin/reviews`, {
      headers: adminApi.getHeaders()
    });
    return res.json();
  },

  deleteReview: async (id) => {
    const res = await fetch(`${ADMIN_API}/admin/reviews/${id}`, {
      method: 'DELETE',
      headers: adminApi.getHeaders()
    });
    return res.json();
  }
};
