const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

//auth router
router.post('/login', authController.login); // Route for login
router.post('/register', authController.register); // Route for registration
router.post('/checkmailexistation', authController.checkmailexistation);// Checkout the cart

module.exports = router;