// controllers/cartController.js
const Cart = require('../models/cartModel'); // Assume the Cart model is correctly set up as previously defined

// Create a new cart
exports.createCart = async (req, res) => {
    try {
        const newCart = new Cart({
            user: req.body.user,
            items: []
        });
        const savedCart = await newCart.save();
        res.status(201).json({ success: true, data: savedCart });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get cart by user ID
exports.getCartByUser = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.params.userId }).populate('items.product');
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }
        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Add item to cart
exports.addItemToCart = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;
        const cart = await Cart.findOne({ user: userId });
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }
        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
        if (itemIndex > -1) {
            // Product exists in the cart, update the quantity
            cart.items[itemIndex].quantity += quantity;
        } else {
            // Product does not exist in the cart, add new item
            cart.items.push({ product: productId, quantity });
        }
        await cart.save();
        res.status(200).json({ success: true, message: 'Item added to cart', data: cart });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update an item in the cart
exports.updateCartItem = async (req, res) => {
    try {
        const { userId, itemId, quantity } = req.body;
        const cart = await Cart.findOne({ user: userId });
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }
        const itemIndex = cart.items.findIndex(item => item._id.toString() === itemId);
        if (itemIndex > -1) {
            cart.items[itemIndex].quantity = quantity;  // Set new quantity
        } else {
            return res.status(404).json({ success: false, message: 'Item not found in cart' });
        }
        await cart.save();
        res.status(200).json({ success: true, message: 'Cart item updated', data: cart });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Remove an item from the cart
exports.removeItemFromCart = async (req, res) => {
    try {
        const { userId, itemId } = req.params;
        const cart = await Cart.findOne({ user: userId });
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }
        cart.items = cart.items.filter(item => item._id.toString() !== itemId);
        await cart.save();
        res.status(200).json({ success: true, message: 'Item removed from cart', data: cart });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Checkout the cart
exports.checkoutCart = async (req, res) => {
    try {
        const { userId } = req.body;
        const cart = await Cart.findOneAndUpdate({ user: userId }, { status: 'Completed' }, { new: true });
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }
        // Additional checkout logic like payment processing can be implemented here
        res.status(200).json({ success: true, message: 'Checkout successful', data: cart });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};