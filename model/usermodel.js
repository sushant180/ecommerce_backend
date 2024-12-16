// models/User.js
const mongoose = require('mongoose');

// Define the User schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true, // Trims whitespace
    },
    email: {
        type: String,
        required: true,
        unique: true, // Ensures email is unique
        trim: true,
        lowercase: true, // Converts email to lowercase
        match: [/.+\@.+\..+/, 'Please fill a valid email address'], // Email validation
    },
    password: {
        type: String,
        required: true,
        minlength: 6, // Minimum length of password
    },
    age: {
        type: Number,
        default: 18, // Default value if age is not provided
        min: 0, // Ensures age cannot be negative
    },
    createdAt: {
        type: Date,
        default: Date.now, // Automatically set creation date
    },
});

// Compile the schema into a model
const User = mongoose.model('User', userSchema);

// Export the model
module.exports = User;
