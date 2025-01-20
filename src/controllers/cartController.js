// controllers/cartController.js
const Cart = require('../models/cartModel'); // Assume the Cart model is correctly set up as previously defined
const mongoose = require('mongoose');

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

// Get cart by user ID/guest id
exports.getCartByUser = async (req, res) => {
    try {
        const { userId, guestToken } = req.query;

        // Validate inputs: Ensure either userId or guestToken is provided
        if (!userId && !guestToken) {
            return res.status(400).json({
                success: false,
                message: 'Either userId or guestToken must be provided',
            });
        }

        let cart;

        if (userId) {
            // Validate userId (for logged-in users)
            if (!mongoose.Types.ObjectId.isValid(userId)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid userId',
                });
            }

            // Find the cart for the logged-in user
            cart = await Cart.findOne({ user: userId,status: 'Active' }).populate({path:'items.product',
                    select: '-tags -createdAt -updatedAt -__v -categories -quantity'});
        } else if (guestToken) {
            // Find the cart for the guest user
            cart = await Cart.findOne({ guestToken,status: 'Active' }).populate({path:'items.product',
                select: '-tags -createdAt -updatedAt -__v -categories -quantity'});
        }

        // Handle case where no cart is found
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found',
            });
        }

        // Format the cart response
        const formattedCart = {
            id: cart._id,
            user: cart.user || null,
            guestToken: cart.guestToken || null,
            items: cart.items.map(item => ({
                product: item.product,
                size: item.size, // selected si
                quantity: item.quantity,
                total: item.quantity * item.product.price,
                id:item.id
                
            })),
            totalItems: cart.items.reduce((sum, item) => sum + item.quantity, 0),
            totalPrice: cart.items.reduce((sum, item) => sum + item.quantity * item.product.price, 0),
        };

        // Send a successful response
        res.status(200).json({
            success: true,
            data: formattedCart,
        });
    } catch (error) {
        console.error('Error fetching cart:', error);

        res.status(500).json({
            success: false,
            message: 'An error occurred while fetching the cart',
            error: error.message,
        });
    }
};

// Add item to cart
exports.addItemToCart = async (req, res) => {
    try {
        const { userId, guestToken, productId, size, quantity } = req.body;
        console.log(size);
        // Validate input
        if (!size) {
            return res.status(400).json({ success: false, message: 'Size is required.' });
        }
        if (!userId && !guestToken) {
            return res.status(400).json({
                success: false,
                message: 'Either userId or guestToken must be provided.',
            });
        }

        const query = userId ? { user: userId,status: 'Active'} : { guestToken,status: 'Active' };
        let cart = await Cart.findOne(query);

        if (!cart) {
            // Create new cart if it doesn't exist
            cart = new Cart({
                user: userId || null,
                guestToken: guestToken || null,
                items: [{ product: productId,size:size, quantity:quantity }],
            });
        } else {
            // Check if product with the same size already exists in cart
            const itemIndex = cart.items.findIndex(
                (item) =>
                    item.product.toString() === productId && item.size === size
            );

            if (itemIndex > -1) {
                // Update quantity if product with the same size exists
                cart.items[itemIndex].quantity += quantity;
            } else {
                // Add new product with size
                cart.items.push({ product: productId, size, quantity });
            }
        }

        await cart.save();
        const populatedCart = await Cart.findById(cart._id).populate({path:'items.product',
            select: '-tags -createdAt -updatedAt -__v -categories -quantity'});
        res.status(200).json({
            success: true,
            message: 'Item added to cart',
            data: populatedCart,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update an item in the cart
exports.updateCartItem = async (req, res) => {
    try {
        const { userId, guestToken, itemId, quantity, size } = req.body;

        const query = userId ? { user: userId,status: 'Active' } : { guestToken,status: 'Active' };
        const cart = await Cart.findOne(query);
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }
        
        //  const objectIdItem =new mongoose.Types.ObjectId(itemId);
        const itemIndex = cart.items.findIndex(item => item._id.toString() === itemId);
        if (itemIndex > -1) {
            cart.items[itemIndex].quantity = quantity; // Update quantity
            if (size) {
                cart.items[itemIndex].size = size; // Update size if provided
            }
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
        const { userId, guestToken, itemId } = req.body;

        const query = userId ? { user: userId,status: 'Active' } : { guestToken,status: 'Active' };
        const cart = await Cart.findOne(query);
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
