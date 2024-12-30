const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

//auth router
router.post('/login', authController.login); // Route for login
router.post('/register', authController.register); // Route for registration
router.post('/checkmailexistation', authController.checkmailexistation);// Checkout the cart
router.post('/google-auth', authController.googleauth);//google auth
router.post('/forgot-password', authController.forgotpassword);//forgot password email
router.post('/resetpassword', authController.resetPassword);//reset password 

module.exports = router;