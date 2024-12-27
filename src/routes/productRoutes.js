const express = require("express");
const { createProduct, getProducts,updateProduct,getProductById } = require("../controllers/productController");

const router = express.Router();

// Define routes
router.post("/add-product", createProduct); // Route to create a new product
router.get("/get-product", getProducts);
router.put("/update-product/:productId", updateProduct);
router.get("/get-product-by-id/:productId", getProductById);
  // Route to get all products

module.exports = router;