const API_URL = 'http://localhost:5000/api';

const api = {
  // Get headers with Auth Token
  getHeaders: () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'x-auth-token': token } : {})
    };
  },

  // Check if user is logged in
  isLoggedIn: () => {
    return !!localStorage.getItem('token');
  },

  // Get current user info (basic check)
  getUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Login
  login: async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  // Signup
  signup: async (name, email, password) => {
    const res = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    return res.json();
  },

  // Place Order
  placeOrder: async (orderData) => {
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: api.getHeaders(),
      body: JSON.stringify(orderData)
    });
    return res.json();
  },

  // Get Orders
  getOrders: async () => {
    const res = await fetch(`${API_URL}/orders`, {
      headers: api.getHeaders()
    });
    return res.json();
  }
};
