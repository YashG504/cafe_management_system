const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();

// Connect Database
connectDB();

// Init Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'x-auth-token', 'Authorization']
}));
app.options('*', cors()); // Handle preflight for all routes
app.use(bodyParser.json());

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/reviews', require('./routes/review'));

// Serve static frontend (client)
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve admin panel under /admin
app.use('/admin', express.static(path.join(__dirname, '../frontend/admin')));

// Fallback for client-facing SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, '../frontend', 'index.html'));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
