// controllers/checkoutController.js
const Cart = require('../models/cartModel');
const Order = require('../models/orderModel');
const Product = require('../models/productModel');

// Process checkout from cart
exports.checkoutFromCart = async (req, res) => {
  const { userId, shippingAddress } = req.body;

  // Validate input
  if (!userId || !shippingAddress) {
    return res.status(400).json({ message: 'User ID and shipping address are required' });
  }

  try {
    // Find the user's active cart
    const cart = await Cart.findOne({ user: userId, status: 'Active' }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(404).json({ message: 'No active cart found or cart is empty' });
    }

    // Stock check and update
    for (const item of cart.items) {
      if (!item.product || item.product.stockStatus === 'Out of Stock') {
        return res.status(400).json({ message: `Product ${item.product ? item.product.name : ''} is out of stock` });
      }

      if (item.product.quantity < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${item.product.name}. Available: ${item.product.quantity}, Requested: ${item.quantity}`
        });
      }


    }

    // Deduct stock after validation
    for (const item of cart.items) {
      item.product.quantity -= item.quantity;
      await item.product.save();
    }

    // Calculate total amount
    const totalAmount = cart.items.reduce((total, item) => total + item.product.price * item.quantity, 0);

    // Create a new order
    const order = new Order({
      user: userId,
      items: cart.items.map((item) => ({
        product: item.product._id,
        quantity: item.quantity
      })),
      totalAmount,
      shippingAddress,
      orderStatus: 'Processing',
      paymentStatus: 'Pending'
    });

    await order.save();

    // Clear the cart and mark it as completed
    cart.status = 'Completed';
    await cart.save();

    res.status(200).json({
      message: 'Order placed successfully from cart',
      order
    });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ message: 'Server error. Please try again later.', error: error.message });
  }
};


// Process checkout (direct product order)
exports.checkoutProductDirectly = async (req, res) => {
  const { userId, productId, quantity, shippingAddress } = req.body;

  try {
    // Find the product
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.quantity < quantity) {
      return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
    }

    // Deduct stock
    product.quantity -= quantity;
    await product.save();

    const totalAmount = product.price * quantity;

    // Create a new order
    const order = new Order({
      user: userId,
      items: [
        {
          product: productId,
          quantity
        }
      ],
      totalAmount,
      shippingAddress
    });

    await order.save();

    res.status(200).json({
      message: 'Order placed successfully for individual product',
      order
    });
  } catch (error) {
    console.error('Direct product checkout error:', error);
    res.status(500).json({ message: 'Server error', error });
  }
};