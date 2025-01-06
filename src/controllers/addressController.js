// controllers/addressConroller.js
const Cart = require('../models/AddressModel'); //
const User = require('../models/User');
const Address = require('../models/AddressModel');
// save a new address for user
exports.addaddress = async (req, res) => {
    try {
        const {
          userId,
          firstName,
          lastName,
          addressLine1,
          area,
          district,
          city,
          state,
          zipCode,
          country,
          isPrimary,
          isBusiness,
          contactPhoneNumber,
          additionalContactNumber,
        } = req.body;
    
        // Check if user exists
        const user = await User.findById(userId);
        if (!user) {
          return res.status(404).json({ status:false,message: "User not found" });
        }
    
        // Save address
        const address = new Address({
          userId,
          firstName,
          lastName,
          addressLine1,
          area,
          district,
          city,
          state,
          zipCode,
          country,
          isPrimary,
          isBusiness,
          contactPhoneNumber,
          additionalContactNumber,
        });
    
        if (isPrimary) {
          // Set other addresses of this user to non-primary
          await Address.updateMany({ userId, isPrimary: true }, { isPrimary: false });
        }
    
        await address.save();
    
        res.status(201).json({ message: "Address saved successfully", address });
      } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error saving address", error });
      }
};

// Get all saved addresses of a user
exports.getAllAddresses = async (req, res) => {
    try {
      const { userId } = req.query;
  console.log(userId);
      // Fetch all addresses for the user
      const addresses = await Address.find({ userId });
  
      if (!addresses.length) {
        return res.status(404).json({ status: false, message: "No addresses found for this user" });
      }
  
      res.status(200).json({ status: true, addresses });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Error fetching addresses", error });
    }
  };

  // Get an address by ID
  exports.getAddressById = async (req, res) => {
    try {
      const { id } = req.query;
  
      // Fetch address by ID
      const address = await Address.findById(id);
  
      if (!address) {
        return res.status(404).json({ status: false, message: "Address not found" });
      }
  
      res.status(200).json({ status: true, address });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Error fetching address", error });
    }
  };