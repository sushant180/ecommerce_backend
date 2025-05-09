const jwt = require('jsonwebtoken');

const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client();
const Cart = require('../models/cartModel');
const { sendEmail } = require('../services/sesmailservices');
const getEmailTemplate = require('../services/emailTemplate');
const getResetPasswordTemplate=require('../services/resetpasswordemailTemplate');
// User registration controller
exports.register = async (req, res) => {
    try {
      

        const { email, password ,title,firstname , lastname , dob, guestToken} = req.body;
        
        // Check if the user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(200).json({ message: 'Email already exists' });
        }

       
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const dobDate = new Date(dob);
        console.log(dob);
        if (isNaN(dobDate)) {
            return res.status(400).json({ message: 'Invalid date format for DOB' });
        }
        const newUser = new User({ email, password:hashedPassword ,title:title,firstname:firstname,lastname:lastname,dob:
            dobDate});
        await newUser.validate();
        // Save user to MongoDB

        const result = await newUser.save();


        // Generate tokens
        const authToken = jwt.sign(
            { id: result.insertedId },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );
        const refreshToken = jwt.sign(
            { id: result.insertedId },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: '30d' }
        );
      
        // Update refresh token in the database
        await User.updateOne(
            { email },
            { 
                $set: { 
                    refreshToken: refreshToken,
                    tokenIssuedAt: new Date(),
                } 
            }
        );
 // Handle guest cart migration, if applicable
 if (guestToken) {
    await migrateGuestCartToUser(newUser._id, guestToken);
}
        const body = getEmailTemplate(firstname);
        await sendEmail({to: email, subject:'Welcome to Croco Italia!',body: body});
        res.status(200).json({ 
            status: true,
            message: 'User registered successfully', 
            userId: result.insertedId, 
            authToken, 
            refreshToken 
        });
    } catch (err) {
        console.error(err);
        if (err.code === 11000) {
            // Duplicate key error for unique fields
            return res.status(400).json({ message: 'User already exists' });
        }
        res.status(500).json({ message: 'Server error', error: err });
    }
};
exports.checkmailexistation = async (req, res) => {
    try {
         // Assuming a "users" collection

        const { email } = req.body;

        // Check if the user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(200).json({status:true,isuserexist:true, message: 'Email already exists' });
        }

       
     

        res.status(200).json({ 
            status: true,
            isuserexist:false,
            message: 'Email do not exists', 

            
        });
    } catch (err) {
        console.error(err);
        if (err.code === 11000) {
            // Duplicate key error for unique fields
            return res.status(400).json({ message: 'User already exists' });
        }
        res.status(500).json({ message: 'Server error', error: err });
    }
};
// exports.register = async (req, res) => {
//     try {
//         const db = await connectMongoDB(); 
//         const collection = db.collection('users'); // Assuming a "users" collection

//         const { email, password } = req.body;

//         // Check if the user already exists
//         const existingUser = await collection.findOne({ email });
        
//         if (existingUser) {
//             return res.status(200).json({ message: 'email already exists' });
//         }
       
//         const user = new User({email:email, password:password });
      
     
//         // Save user to MongoDB
//         const result = await collection.insertOne(user);
//         const authToken = jwt.sign(
//             { id: result.insertedId },
//             process.env.JWT_SECRET,
//             { expiresIn: '15m' }
//         );
//         const refreshToken = jwt.sign(
//             { id: result.insertedId },
//             process.env.JWT_REFRESH_SECRET,
//             { expiresIn: '30d' }
//         );
       
//         await collection.updateOne(
//             { email },
//             { 
//                 $set: { 
//                     refreshToken: refreshToken,
//                     tokenIssuedAt: new Date()
//                 } 
//             }
//         );
//         res.status(200).json({ status:true,message: 'User registered successfully', userId: result.insertedId,refreshToken:refreshToken,authToken:authToken });
//     } catch (err) {
//         console.log(err);
//         if (err.code === 11000) {
//             // Duplicate key error for unique fields
//             return res.status(400).json({ message: 'User already exists' });
//         }
//         res.status(500).json({ message: 'Server error', error: err });
//     }
// };

// User login controller
exports.login = async (req, res) => {
    try {
        const { email, password ,guestToken} = req.body;

        // const db = await connectMongoDB(); 
        // const collection = db.collection('users');
   console.log(email);
        // Check if the user exists
        const user = await User.findOne({ email });
        console.log(user);
        if (!user) {
            return res.status(200).json({ status: false, message: 'User not registered' });
        }

        // Check if the password matches
        const isMatch = await new User(user).comparePassword(password); // Use the User model methods
        if (!isMatch) {
            return res.status(200).json({ status: false, message: 'Invalid email or password' });
        }

        // Generate tokens
        const authToken = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );
        const refreshToken = jwt.sign(
            { id: user._id },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: '30d' }
        );
        await User.updateOne(
            { email },
            { 
                $set: { 
                    refreshToken: refreshToken,
                    tokenIssuedAt: new Date()
                } 
            }
        );
        if (guestToken) {
            await migrateGuestCartToUser(user._id, guestToken);
        }
        // Send tokens
        res.status(200).json({ status:true,userId:user._id,authToken, refreshToken });
    } catch (err) {
        console.log('Error:', err);
        res.status(500).json({ message: 'Server error', error: err });
    }
};
// Check email existence and send forgot password link
exports.forgotpassword = async (req, res) => {
    try {
        const { email } = req.body;
       console.log(email);
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(200).json({status:true, isuserexist:false,message: 'Email not registered' });
        }

        // Generate a reset token
        const resetToken = jwt.sign(
            { id: user._id },
            process.env.JWT_RESET_SECRET,
            { expiresIn: '1h' }
        );

       

        const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

        const body = getResetPasswordTemplate(user.firstname, resetLink);

        await sendEmail({to: email, subject:'Welcome to Croco Italia!',body: body});

        res.status(200).json({ status:true,message: 'Password reset link sent to your email' });
    } catch (err) {
        console.log('Error:', err);
        res.status(500).json({ message: 'Server error', error: err });
    }
};

// Reset password
exports.resetPassword = async (req, res) => {
    try {
        const { resetToken, newPassword } = req.body;

        // Verify the reset token
        const decoded = jwt.verify(resetToken, process.env.JWT_RESET_SECRET);
       
     

        // Hash the new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update the user's password
        await User.updateOne(
            { _id: decoded.id },
            { $set: { password: hashedPassword } }
        );

        res.status(200).json({ status:true,message: 'Password reset successfully' });
    } catch (err) {
        console.log('Error:', err);
        res.status(500).json({ message: 'Invalid or reset link has been expired', error: err });
    }
};


// Google Authentication Endpoint
exports.googleauth= async (req, res) => {
  const { credential,guestToken } = req.body;

  if (!credential) {
    return res.status(400).json({ status:false,error: 'Missing credential or client_id' });
  }

  try {
    // Verify the ID token with Google's API
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_AUTH_CLIENT_ID,
    });
    const payload = ticket.getPayload();

    const { email, given_name, family_name } = payload;

    // Check if the user already exists in the database
    
    let user = await User.findOne({ email });
    if (!user) {
      // Create a new user if they don't exist
    const newUser = new User(
        { email:email,firstname:given_name,lastname:family_name,authSource:"google"

        });
   
    // Save user to MongoDB
    const result = await newUser.save();

    }
  
    // Generate tokens
    const authToken = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '15m' }
    );
    const refreshToken = jwt.sign(
        { id: user._id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: '30d' }
    );
  
    // Update refresh token in the database
    await User.updateOne(
        { email },
        { 
            $set: { 
                refreshToken: refreshToken,
                tokenIssuedAt: new Date(),
            } 
        }
    );
    if (guestToken) {
        await migrateGuestCartToUser(user._id, guestToken);
    }
    // Send the token and user details as JSON (React prefers JSON responses)
    res.status(200).json({ status:true,userId:user._id,authToken, refreshToken });
  } catch (err) {
    console.error('Error during Google Authentication:', err);
    res.status(500).json({ error: 'Authentication failed', details: err.message });
  }
};
//for auth token validation
exports.validateAuthToken = (req, res) => {
    const { token } = req.body;
  
    if (!token) {
      return res.status(400).json({ valid: false, message: "Token is required." });
    }
  
    try {
     
      jwt.verify(token, process.env.JWT_SECRET);
      return res.status(200).json({ valid: true });
    } catch (err) {
      return res.status(401).json({ valid: false, message: "Token expired or invalid." });
    }
  };
//get new auth token 
exports.refreshAuthToken = async (req, res) => {
    const { refreshToken } = req.body;
  
    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token is required." });
    }
    
  
    try {
        const user = await User.findOne({ refreshToken });
  console.log("try oser",user);
    if (!user) {
      return res.status(401).json({ message: "Invalid refresh token." });
    }
  
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
      console.log("try oser",decoded);
      if (!decoded) {
        return res.status(401).json({ message: "Invalid refresh token." });
      }
      // Generate a new auth token
      const newAuthToken = jwt.sign(
        { id: decoded.id }, // Payload
        process.env.JWT_SECRET, // JWT secret key
        { expiresIn: "15m" } // Token expiry
      );
  
      return res.status(200).json({ authToken: newAuthToken });
    } catch (err) {
      return res.status(401).json({ message: "Invalid or expired refresh token." });
    }
  };
const migrateGuestCartToUser = async (userId, guestToken) => {
    const guestCart = await Cart.findOne({ guestToken, status: 'Active' });

    if (guestCart) {
        let userCart = await Cart.findOne({ user: userId, status: 'Active' });

        if (userCart) {
            // Merge items from guest cart into user's cart
            guestCart.items.forEach((guestItem) => {
                const existingItemIndex = userCart.items.findIndex(
                    (item) => item.product.toString() === guestItem.product.toString() && item.size === guestItem.size
                );

                if (existingItemIndex > -1) {
                    userCart.items[existingItemIndex].quantity += guestItem.quantity;
                } else {
                    userCart.items.push(guestItem);
                }
            });

            await userCart.save();
        } else {
            // Assign the guest cart to the user
            guestCart.user = userId;
            guestCart.guestToken = null;
            await guestCart.save();
        }

        // Remove the guest cart after migration
        await Cart.deleteOne({ guestToken });
    }
};
