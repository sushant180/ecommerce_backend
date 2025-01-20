const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

//auth router
router.post('/login', authController.login); // Route for login
router.post('/register', authController.register); // Route for registration
router.post('/checkmailexistation', authController.checkmailexistation);// Checkout the cart
router.post('/google-auth', authController.googleauth);//google auth
router.post('/forgot-password', authController.forgotpassword);//forgot password email
router.post('/refresh-token', authController.refreshAuthToken);//reset password 
router.post('/validate-token', authController.validateAuthToken);

module.exports = router;