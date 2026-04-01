const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const User = require('../models/User');

// @route   POST /api/orders
// @desc    Place a new order
// @access  Private (client)
router.post('/', auth, async (req, res) => {
  const { items, totalAmount, paymentMethod } = req.body;

  try {
    // Get customer name for easy admin filtering
    const user = await User.findById(req.user.id).select('name');
    const customerName = user ? user.name : 'Unknown';

    const newOrder = new Order({
      user: req.user.id,
      customerName,
      items,
      totalAmount,
      paymentMethod,
      status: 'live'
    });

    const order = await newOrder.save();
    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/orders
// @desc    Get current user's orders
// @access  Private (client)
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ date: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PATCH /api/orders/:id/status
// @desc    Mark own order as completed (client)
// @access  Private (client)
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id });
    if (!order) {
      return res.status(404).json({ msg: 'Order not found' });
    }
    order.status = req.body.status || 'completed';
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
