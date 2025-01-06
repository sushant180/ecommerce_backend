// Import required modules
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectDB = require("./src/config/db");
const productRoutes = require("./src/routes/productRoutes");
const categoryRoutes = require("./src/routes/categoryRoutes");
const cartRoutes = require("./src/routes/cartRoutes");
const authRoutes=require("./src/routes/authRoutes");
const { sendEmail } = require('./src/services/sesmailservices');
const colorRoutes = require("./src/routes/colorRoutes");
const wishlistRoutes = require("./src/routes/wishlistRoutes");
const checkoutRoutes = require("./src/routes/checkoutRoutes");
const orderRoutes = require("./src/routes/orderRoutes");
const addressRoutes = require("./src/routes/addressRoutes");
const app = express();
//connect with database
connectDB();
// Use body-parser middleware to parse JSON data

app.use(bodyParser.json());
// app.use(cookieParser());
app.use(cors({ 
    origin: 'http://localhost:3000', // Replace with your React app's domain in production
    credentials: true, 
}));
//auth routes
app.use("/api/auth", authRoutes);
app.use("/api/color", colorRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/order", orderRoutes);
app.post('/send-email', async (req, res) => {
    const { to, subject, body } = req.body;

    try {
        if(to !==null){
            const result = await sendEmail({ to, subject, body });
            res.status(200).json({ message: 'Email sent successfully!', result });
        }
        else{
            res.status(200).json({ message: 'to, subject, body cannot be null', }); 
        }
        
        
    } catch (error) {
        res.status(500).json({ error: 'Failed to send email', details: error.message });
    }
});

//product reutes
app.use("/api/products", productRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/address", addressRoutes);

// mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
//     .then(() => console.log('MongoDB connected successfully'))
//     .catch(err => console.log('MongoDB connection error:', err));

// const bcrypt = require('bcrypt');
// const User = require('../models/User');

// Login Controller
// const login = async (req, res) => {
//   const { email, password } = req.body;
//   try {
//     // Find user by email
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Validate password
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     // Generate tokens
//     const authToken = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: '15m' }
//     );
//     const refreshToken = jwt.sign(
//       { id: user._id },
//       process.env.JWT_REFRESH_SECRET,
//       { expiresIn: '7d' }
//     );

//     // Send tokens
//     res.cookie('authToken', { httpOnly: true, secure: true });
//     res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true });
//     res.status(200).json({ authToken, refreshToken });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Server error", error });
//   }
// };
// Create a MongoClient instance
// const client = new MongoClient(process.env.MONGO_URL, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// });

// Define an async function to connect to MongoDB and insert data
// async function connectMongoDB() {
//     await client.connect();
//     console.log('Connected to MongoDB');
//     return client.db(dbName);
// }

// POST API to insert data into MongoDB
// app.post('/insert', async (req, res) => {
//     try {
//         const db = await connectMongoDB(); // Connect to the database
//         const collection = db.collection('usertable'); // Replace with your collection name

//         const data = req.body; // Get data from the request body
//         const usermodeldata=new User({
//             name:data.name,
//             email:data.email,
//             password:data.password,
//             age:data.age,

//         }


//         );
//         // Insert the data into the collection
//         // await usermodeldata.save();
//         const result = await collection.insertOne(usermodeldata);

//         // Send response back to the client
//         res.status(201).send({ message: 'Data inserted successfully', result: usermodeldata});
//     } catch (error) {
//         console.error('Error inserting data:', error);
//         res.status(500).send({ message: 'Failed to insert data' });
//     }
// });
// app.get('/insert',async(req,res)=>{
//     try{
//         const db = await connectMongoDB(); // Connect to the database
//         const collection = db.collection('usertable'); // Replace with your collection name
//         // const data=collection.get();
//         const data = await collection.find({}).toArray(); 
//         res.status(201).send({
//             result:data
//         });
//     }
//     catch(error){
//         console.error('Error inserting data:', error);
//         res.status(500).send({ message: 'Failed to insert data' });
//     }
   

// });
// app.get('/getuserlist', async (req, res) => {
//     try {
//         const { username, password } = req.body;

//         // Check if the user already exists
//         const existingUser = await User.findOne({ username });
//         if (existingUser) {
//             return res.status(200).json({ message: 'Username already exists' });
//         }

//         // Create a new user
//         const user = new User({ username, password });
//         console.log(user);
//         await user.save();

//         res.status(200).json({ message: 'User registered successfully' });
//     } catch (err) {
//         console.log(err);
//         if (err.code === 11000) {
//             // Duplicate key error for unique fields
//             return res.status(400).json({ message: 'user already exists' });
//         }
//         res.status(500).json({ message: 'Server error', error: err });
//     }
// });
// Register route (for testing purposes, to create a new user)
// app.post('/register', async (req, res) => {
//     try {
//         const db = await connectMongoDB(); 
//         const collection=db.collection();

//         const { username, password } = req.body;

//         // Check if the user already exists
//         const existingUser = await User.findOne({ username });
        
//         if (existingUser) {
//             return res.status(200).json({ message: 'Username already exists' });
//         }

//         // Create a new user
//         const user = new User({ username, password });
//         console.log(user);
//         collection.insertOne()
//         // await user.save();

//         res.status(200).json({ message: 'User registered successfully,Kindly login' });
//     } catch (err) {
//         console.log(err);
//         if (err.code === 11000) {
//             // Duplicate key error for unique fields
//             return res.status(400).json({ message: 'user already exists' });
//         }
//         res.status(500).json({ message: 'Server error', error: err });
//     }
// });

// Login route
// app.post('/login', async (req, res) => {
//     try {
//         const { username, password } = req.body;

//         // Check if the user exists
//         const user = await User.findOne({ username });
//         if (!user) {
//             return res.status(200).json({status:false, message: 'user not register' });
//         }

//         // Check if the password matches
//         const isMatch = await user.comparePassword(password);
//         if (!isMatch) {
//             return res.status(200).json({status:false ,message: 'Invalid username or password' });
//         }
//           console.log("user",user);  // Generate tokens
//     const authToken = jwt.sign(
    
//         { id: user._id,  },
//         process.env.JWT_SECRET,
//         { expiresIn: '15m' }
//       );
//       const refreshToken = jwt.sign(
//         { id: user._id },
//         process.env.JWT_REFRESH_SECRET,
//         { expiresIn: '7d' }
//       );
//   console.log(refreshToken);
//     //   // Send tokens
//     //   res.cookie('authToken', { httpOnly: true, secure: true });
//     //   res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true });
//       res.status(200).json({ authToken, refreshToken });

//         // res.status(200).json({ status:true , message: 'Login successful', userId: user._id });
//     } catch (err) {
//         console.log("error",err);
//         res.status(500).json({ message: 'Server error', error: err });
//     }
// });

// Start the Express server
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
