const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Review = require('../models/Review');

// @route   POST /api/reviews
// @desc    Submit a review for a completed order
// @access  Private (client)
router.post('/', auth, async (req, res) => {
  const { orderId, rating, comment } = req.body;

  try {
    const order = await Order.findOne({ _id: orderId, user: req.user.id });
    if (!order) {
      return res.status(404).json({ msg: 'Order not found' });
    }
    if (order.status !== 'completed') {
      return res.status(400).json({ msg: 'You can only review completed orders' });
    }

    // Prevent duplicate reviews per order
    const existing = await Review.findOne({ order: orderId, user: req.user.id });
    if (existing) {
      return res.status(400).json({ msg: 'You have already reviewed this order' });
    }

    const review = new Review({
      user: req.user.id,
      order: orderId,
      customerName: order.customerName,
      rating,
      comment
    });

    await review.save();
    res.json(review);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/reviews/my
// @desc    Get current user's reviews
// @access  Private (client)
router.get('/my', auth, async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user.id }).sort({ date: -1 });
    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
