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

// Export the connection function


// 
// require('dotenv').config();
// const client = new MongoClient(process.env.MONGO_URL, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// });

// const dbName = process.env.DB_NAME || 'defaultDbName';

// let dbInstance = null; 


// async function connectMongoDB() {
//     try {
//         if (!dbInstance) { 
//             // await client.connect();
//             // console.log('Connected to MongoDB');
//             dbInstance = client.db(dbName);
//         }
//         return dbInstance;
//     } catch (error) {
//         console.error('Error connecting to MongoDB:', error);
//         throw error; 
//     }
// }


// async function closeMongoDB() {
//     try {
//         if (client.isConnected()) {
//             await client.close();
//             console.log('MongoDB connection closed');
//         }
//     } catch (error) {
//         console.error('Error closing MongoDB connection:', error);
//     }
// }

module.exports = 
    connectDB;
    // connectMongoDB,
    // closeMongoDB,

