// routes/checkoutRoutes.js
const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkoutController');

// Checkout using cart
router.post('/cart', checkoutController.checkoutFromCart);

// Checkout directly with product
router.post('/product', checkoutController.checkoutProductDirectly);

module.exports = router;