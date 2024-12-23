const jwt = require('jsonwebtoken');
const { connectMongoDB } = require('../config/db');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
// User registration controller
exports.register = async (req, res) => {
    try {
        const db = await connectMongoDB(); 
        const collection = db.collection('users'); // Assuming a "users" collection

        const { email, password } = req.body;

        // Check if the user already exists
        const existingUser = await collection.findOne({ email });
        if (existingUser) {
            return res.status(200).json({ message: 'Email already exists' });
        }

        // Create a new User instance to use the model's pre-save middleware for hashing
        // Trigger model validation (if needed)
       
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new User({ email, password:hashedPassword });
        await newUser.validate();
        // Save user to MongoDB
        const result = await collection.insertOne(
            newUser
        );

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
        await collection.updateOne(
            { email },
            { 
                $set: { 
                    refreshToken: refreshToken,
                    tokenIssuedAt: new Date(),
                } 
            }
        );

        res.status(200).json({ 
            status: true,
            message: 'User registered successfully, kindly login', 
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
        const { email, password } = req.body;

        const db = await connectMongoDB(); 
        const collection = db.collection('users');
   console.log(email);
        // Check if the user exists
        const user = await collection.findOne({ email });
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
        await collection.updateOne(
            { email },
            { 
                $set: { 
                    refreshToken: refreshToken,
                    tokenIssuedAt: new Date()
                } 
            }
        );
        // Send tokens
        res.status(200).json({ status:true,userId:user._id,authToken, refreshToken });
    } catch (err) {
        console.log('Error:', err);
        res.status(500).json({ message: 'Server error', error: err });
    }
};
