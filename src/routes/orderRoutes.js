const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Route to get orders
router.get('/get-orders', orderController.getOrders);

module.exports = router;