// routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authenticateToken = require("../config/middleware/authenticateToken");
router.post('/create-cart', cartController.createCart);  // Create a new cart
router.get('/get-cart-by-user/:userId',authenticateToken,cartController.getCartByUser);  // Get a user's cart
router.post('/add-to-the-cart', cartController.addItemToCart);  // Add an item to the cart
router.put('/update-item', authenticateToken,cartController.updateCartItem);  // Update an item in the cart
router.delete('/remove-item/:userId/:itemId', authenticateToken,cartController.removeItemFromCart);  // Remove an item from the cart
router.post('/checkout', authenticateToken,cartController.checkoutCart);  // Checkout the cart

module.exports = router;