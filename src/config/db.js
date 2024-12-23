const { MongoClient } = require('mongodb');
require('dotenv').config();
const client = new MongoClient(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const dbName = process.env.DB_NAME || 'defaultDbName';

let dbInstance = null; 


async function connectMongoDB() {
    try {
        if (!dbInstance) { 
            await client.connect();
            console.log('Connected to MongoDB');
            dbInstance = client.db(dbName);
        }
        return dbInstance;
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error; 
    }
}


async function closeMongoDB() {
    try {
        if (client.isConnected()) {
            await client.close();
            console.log('MongoDB connection closed');
        }
    } catch (error) {
        console.error('Error closing MongoDB connection:', error);
    }
}

module.exports = {
    connectMongoDB,
    closeMongoDB,
};
