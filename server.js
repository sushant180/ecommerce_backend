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
const contentRoutes = require("./src/routes/contentRoutes");
const userRoutes = require("./src/routes/userProfileRoutes");
const path = require('path');
const app = express();
const pool = connectDB(); // Connect to PostgreSQL and return the pool instance

// Middleware to pass the pool to all routes
app.use((req, res, next) => {
    req.db = pool;
    next();
});

// connectDB();
// Use body-parser middleware to parse JSON data

app.use(bodyParser.json());
// app.use(cookieParser());
const allowedOrigins = [
    'https://dummyhosting.crocoitalia.com', // Production
    'http://localhost:3000',               // Development
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (e.g., mobile apps or curl requests)
        if (!origin) return callback(null, true);

        if (allowedOrigins.includes(origin)) {
            callback(null, true); // Allow the origin
        } else {
            callback(new Error('Not allowed by CORS')); // Reject the origin
        }
    },
    credentials: true, // Enable sending cookies and authorization headers
}));
//auth routes
app.use("/api/auth", authRoutes);
app.use("/api/color", colorRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/get-user",userRoutes);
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

app.use("/api/content", contentRoutes);

// Serve static files
// const uploadsPath = path.join(__dirname, 'uploads');
// console.log('Serving static files from:', uploadsPath);
// app.use('/uploads', express.static(uploadsPath));
// Start the Express server
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
