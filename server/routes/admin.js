const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const Order = require('../models/Order');
const User = require('../models/User');
const Review = require('../models/Review');

// ─── ORDERS ───────────────────────────────────────────────────────────────────

// @route   GET /api/admin/orders
// @desc    Get all orders with optional filters
// @access  Admin
router.get('/orders', adminAuth, async (req, res) => {
  try {
    const { status, customer, startDate, endDate } = req.query;
    let query = {};

    if (status) query.status = status;
    if (customer) query.customerName = { $regex: customer, $options: 'i' };
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    const orders = await Order.find(query).sort({ date: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PATCH /api/admin/orders/:id/status
// @desc    Update any order's status
// @access  Admin
router.patch('/orders/:id/status', adminAuth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ msg: 'Order not found' });
    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/admin/orders/:id/slip
// @desc    Get full order details for payment slip
// @access  Admin
router.get('/orders/:id/slip', adminAuth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ msg: 'Order not found' });
    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// ─── CUSTOMERS ────────────────────────────────────────────────────────────────

// @route   GET /api/admin/customers
// @desc    Get all clients with total orders and spend
// @access  Admin
router.get('/customers', adminAuth, async (req, res) => {
  try {
    const customers = await Order.aggregate([
      {
        $group: {
          _id: '$user',
          customerName: { $first: '$customerName' },
          totalOrders: { $sum: 1 },
          totalSpent: { $sum: '$totalAmount' },
          lastOrder: { $max: '$date' }
        }
      },
      { $sort: { lastOrder: -1 } }
    ]);

    // Enrich with email from User model
    const enriched = await Promise.all(
      customers.map(async (c) => {
        const user = await User.findById(c._id).select('email');
        return { ...c, email: user ? user.email : 'N/A' };
      })
    );

    res.json(enriched);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/admin/customers/:id/orders
// @desc    Get full order history for a specific customer
// @access  Admin
router.get('/customers/:id/orders', adminAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.id }).sort({ date: -1 });
    const user = await User.findById(req.params.id).select('name email');
    res.json({ user, orders });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// ─── REVIEWS ──────────────────────────────────────────────────────────────────

// @route   GET /api/admin/reviews
// @desc    Get all reviews
// @access  Admin
router.get('/reviews', adminAuth, async (req, res) => {
  try {
    const reviews = await Review.find().sort({ date: -1 });
    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/admin/reviews/:id
// @desc    Delete a review
// @access  Admin
router.delete('/reviews/:id', adminAuth, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ msg: 'Review not found' });
    res.json({ msg: 'Review deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
