// routes/categoryRoutes.js
const express = require('express');
const router = express.Router();

// Import the necessary methods from the categoryController
const categoryController = require("../controllers/categoryController");

// Setup the routes using the imported controller methods
router.post('/add-categories', categoryController.createCategory);
router.get('/get-categories', categoryController.getAllCategories);
router.get('/get-categories-by-id/:categoryId', categoryController.getCategoryById);
router.put('/update-categories/:categoryId', categoryController.updateCategory);
router.delete('/delete-categories/:categoryId', categoryController.deleteCategory);

module.exports = router;