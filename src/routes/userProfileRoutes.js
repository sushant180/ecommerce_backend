// routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userProfileController');
router.get('/get-user-mail', UserController.getUserMail);  // Create a new cart
  // Checkout the cart

module.exports = router;