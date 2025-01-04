const Order = require('../models/orderModel');

// Get all orders or orders by user
exports.getOrders = async (req, res) => {
  try {
    const { userId, orderId } = req.query;

    let query = {};

    // If userId is provided, filter orders by userId
    if (userId) {
      query.user = userId;
    }

    // If orderId is provided, filter by orderId
    if (orderId) {
      query._id = orderId;
    }

    // Find orders based on query
    const orders = await Order.find(query).populate('items.product').populate('user');

    if (orders.length === 0) {
      return res.status(404).json({ message: 'No orders found' });
    }

    res.status(200).json({ message: 'Orders retrieved successfully', orders });
  } catch (error) {
    console.error('Error retrieving orders:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};