const mongoose = require("mongoose");

// Define the schema
const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        description: [{ type: String }],
        price: { type: Number, required: true },
        quantity: { type: Number, default: 0 },
        color: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Color' }], // Reference to colors in the colors master table
        categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }], // Reference to categories
        images: [{ type: String }], // array of image URLs
        sizes: [{ type: String }], // array of available sizes
        sku: { type: String, unique: true, required: true }, // unique SKU for each product
        stockStatus: { type: String, enum: ['In Stock', 'Limited Stock', 'Out of Stock'], default: 'In Stock' },
        tags: [{ type: String }] // useful for search and SEO
    },
    { timestamps: true } // Automatically manage createdAt and updatedAt fields
);


// Create and export the model
module.exports = mongoose.model("Product", productSchema);