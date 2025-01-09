const Product = require("../models/productModel");
const Content = require('../models/contentModel'); // Import the Content model
// Create a new product
exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, quantity, color, categories, images, sizes, sku, tags } = req.body;

        const product = new Product({
            name,
            description,
            price,
            quantity,
            color,       // Retrieved from the request body
            categories,  // Retrieved from the request body
            images,      // Retrieved from the request body
            sizes,       // Retrieved from the request body
            sku,         // Retrieved from the request body
            tags         // Retrieved from the request body
        });
        
        // Example of setting the stock status based on quantity
        product.stockStatus = product.quantity > 10 ? 'In Stock' : (product.quantity > 0 ? 'Limited Stock' : 'Out of Stock');

        const savedProduct = await product.save();
        
        res.status(201).json({
            status: true,
            message: "Product created successfully",
            product: savedProduct,
        });
    } catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({
            status: false,
            message: "Failed to create product",
        });
    }
};

exports.getProducts = async (req, res) => {
    try {
        let query = {};

        // Handling text and other filters
        if (req.query.name) query.name = { $regex: req.query.name, $options: "i" }; // Case-insensitive search
        if (req.query.categories) query.categories = { $in: req.query.categories.split(",") };
        if (req.query.sku) query.sku = req.query.sku;
        if (req.query.description) query.description = req.query.description;
        if (req.query.quantity) query.quantity = req.query.quantity;
        if (req.query.color) query.color = { $in: req.query.color.split(",") };
        if (req.query.sizes) query.sizes = { $in: req.query.sizes.split(",") };
        if (req.query.tags) query.tags = { $in: req.query.tags.split(",") };
        if (req.query.stockStatus) query.stockStatus = req.query.stockStatus;

        // Handling price range filter
        if (req.query.minPrice || req.query.maxPrice) {
            query.price = {};
            if (req.query.minPrice) {
                query.price.$gte = parseFloat(req.query.minPrice); // Greater than or equal to minPrice
            }
            if (req.query.maxPrice) {
                query.price.$lte = parseFloat(req.query.maxPrice); // Less than or equal to maxPrice
            }
        }

        // Define sorting order
        let sortOrder = {};
        if (req.query.sortByPrice) {
            sortOrder.price = req.query.sortByPrice === 'asc' ? 1 : -1;
        }

        // Fetching products with query and populating color and category fields
        const products = await Product.find(query)
            .populate('color', 'name hexValue') // Assuming color model has 'name' and 'hexValue'
            .populate('categories', 'name description') // Assuming category model has 'name' and 'description'
            .sort(sortOrder);

        const total = await Product.countDocuments(query);
        res.status(200).json({
            status: true,
            message: "Products retrieved successfully",
            total: total,
            data: {
                products: products.map(product => ({
                    id: product._id,
                    name: product.name,
                    description: product.description,
                    price: product.price,
                    quantity: product.quantity,
                    color: product.color, // Now includes populated color details
                    categories: product.categories, // Now includes populated category details
                    images: product.images,
                    sizes: product.sizes,
                    sku: product.sku,
                    stockStatus: product.stockStatus,
                    tags: product.tags,
                    createdAt: product.createdAt,
                    updatedAt: product.updatedAt
                }))
            }
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({
            status: false,
            message: "Failed to fetch products"
        });
    }
};




// Update an existing product
exports.updateProduct = async (req, res) => {
    const { productId } = req.params;
    const { name, description, price, quantity, color, categories, images, sizes, sku, tags } = req.body;

    // List required fields
    const requiredFields = [
        'name', 'description', 'price', 'quantity', 'color',
        'categories', 'images', 'sizes', 'sku', 'tags'
    ];
    let missingFields = [];

    // Check for missing fields and accumulate messages
    requiredFields.forEach(field => {
        if (req.body[field] === undefined || req.body[field] === null || (Array.isArray(req.body[field]) && req.body[field].length === 0)) {
            missingFields.push(field);
        }
    });

    // If there are missing fields, return an error message
    if (missingFields.length > 0) {
        return res.status(400).json({
            status: false,
            message: "Missing mandatory fields: " + missingFields.join(', ') + ". Please provide all required data."
        });
    }

    try {
        const updateData = {
            name,
            description,
            price,
            quantity,
            color,
            categories,
            images,
            sizes,
            sku,
            tags
        };

        const updatedProduct = await Product.findByIdAndUpdate(productId, updateData, { new: true, runValidators: true });
        if (!updatedProduct) {
            return res.status(404).json({
                status: false,
                message: "Product not found",
            });
        }
        res.status(200).json({
            status: true,
            message: "Product updated successfully",
            product: updatedProduct,
        });
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({
            status: false,
            message: "Failed to update product",
        });
    }
};




exports.getProductById = async (req, res) => {
    try {
        const productId = req.params.productId;  // Get the product ID from the request parameters
        const product = await Product.findById(productId);  // Fetch the product by ID

        if (!product) {
            return res.status(404).json({
                status: false,
                message: 'Product not found'
            });
        }

        const contentId = '677ebf6688b461e393b4ec96';  // Static content ID for now
        const content = await Content.findById(contentId);  // Fetch the content by ID

        if (!content) {
            return res.status(404).json({
                status: false,
                message: 'Content not found'
            });
        }

        res.status(200).json({
            status: true,
            message: 'Product and content retrieved successfully',
            product: product,
            content: content
        });
    } catch (error) {
        console.error('Error fetching product or content:', error);
        res.status(500).json({
            status: false,
            message: 'Failed to retrieve product or content'
        });
    }
};