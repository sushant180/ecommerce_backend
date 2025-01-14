const Wishlist = require('../models/wishlistModel');

// Add product to wishlist
exports.addToWishlist = async (req, res) => {
  const { userId, guestToken, productId } = req.body;

  try {
    // Determine query based on userId or guestToken
    if(!userId && !guestToken){
      
        return res.status(400).json({ message: 'userId or guestToken must be provided' });
  
    }
    const query = userId ? { userId } : { guestToken };
    let wishlist = await Wishlist.findOne(query);

    if (!wishlist) {
      // Create a new wishlist if none exists
      wishlist = new Wishlist({
        userId,
        guestToken,
        products: [{ productId }],
      });
    } else {
      // Check if the product already exists in the wishlist
      const productExists = wishlist.products.some(
        (item) => item.productId.toString() === productId
      );

      if (productExists) {
        return res.status(400).json({ message: 'Product already in wishlist' });
      }

      // Add the product to the wishlist
      wishlist.products.push({ productId });
    }

    await wishlist.save();
    res.status(200).json({ message: 'Product added to wishlist', wishlist });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Remove product from wishlist
exports.removeFromWishlist = async (req, res) => {
  const { userId, guestToken, productId } = req.body;

  try {
    if(!userId && !guestToken){
      
      return res.status(400).json({ message: 'userId or guestToken must be provided' });

  }
    // Determine query based on userId or guestToken
    const query = userId ? { userId } : { guestToken };
    const wishlist = await Wishlist.findOne(query);

    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    // Remove the product from the wishlist
    wishlist.products = wishlist.products.filter(
      (item) => item.productId.toString() !== productId
    );

    await wishlist.save();
    res.status(200).json({ message: 'Product removed from wishlist', wishlist });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Get wishlist for a user or guest
exports.getWishlist = async (req, res) => {
  const { userId, guestToken } = req.params;

  try {
    if(!userId && !guestToken){
      
      return res.status(400).json({ message: 'userId or guestToken must be provided' });

  }
    // Determine query based on userId or guestToken
    const query = userId ? { userId } : { guestToken };
    const wishlist = await Wishlist.findOne(query).populate('products.productId');

    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    res.status(200).json({ wishlist });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
