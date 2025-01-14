const mongoose = require('mongoose');

// Define the schema for a cart item
const cartItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',  // Assuming you have a Product model
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be at least 1'],
        default: 1
    },
    size: { type: String, required: true , default: 'N/A'},
   
}, {
    timestamps: {
        createdAt: 'addedAt'  // Customize the timestamp field name
    }
});

// Define the schema for the cart
const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',  // Assuming you have a User model
        required: false
    },
    items: [cartItemSchema],  // Embed the cartItemSchema for items in the cart
    
    guestToken: {
        type: String,  // Session ID if not logged in or additional identification
        required: false
    },
    status: {
        type: String,
        enum: ['Active', 'Abandoned', 'Completed'],
        default: 'Active'
    }
}, {
    timestamps: true  // Automatically add createdAt and updatedAt fields
});

// Create the model from the schema and export it
const Cart = mongoose.model('Cart', cartSchema);

module.exports = Cart;