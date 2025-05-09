
// const { Pool } = require('pg');
// require('dotenv').config();

// // PostgreSQL connection string
// const PG_URI = process.env.PG_URI;

// // Function to connect to PostgreSQL
// const connectDB = async () => {
//     try {
//         const pool = new Pool({
//             connectionString: PG_URI,
//         });

//         // Test the connection
//         const client = await pool.connect();
//         console.log("PostgreSQL connected successfully...");

//         // Release the client
//         client.release();

//         // Return the pool for future queries
//         return pool;
//     } 
//     catch (error) {
//         console.error("Error connecting to PostgreSQL:", error.message);
//         process.exit(1); // Exit the process if the connection fails
//     }
// };

// module.exports = connectDB;

const mongoose = require('mongoose');
const { MongoClient } = require('mongodb');
require('dotenv').config();

// MongoDB connection string
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://croco:Crocodatabase@cluster0.x4sc7.mongodb.net/Backend_croco";

// Function to connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connected successfully...");
    } 
    catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        process.exit(1); // Exit the process if the connection fails
    }
};
module.exports = 
    connectDB;
 

