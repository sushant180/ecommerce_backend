const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');
const authenticateToken = require("../config/middleware/authenticateToken");
//address router
router.post('/add-address', authenticateToken,addressController.addaddress); // Route for save address
router.get('/getAllAddresses',authenticateToken, addressController.getAllAddresses);
router.get('/getAddressById', authenticateToken,addressController.getAddressById);
router.post('/updateAddressById', authenticateToken,addressController.updateAddress);
  //getAllAddresses
  //getAddressById
module.exports = router;