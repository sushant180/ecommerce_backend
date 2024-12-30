const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define the User schema
const userSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true
    },
    firstname: {
        type: String,
        trim: true
    },
    dob: {
        type: Date,
        
        validate: {
            validator: function (value) {
                return value <= new Date(); // Ensure no future dates
            },
            message: 'Date of birth cannot be in the future',
        },
    },
    lastname: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'],
    },
    
    password: {
        type: String,
        required: false,
    },
    authSource: { type: String, default: 'self' },
    phone: {
        type: String,
    },

    role: {
        type: String,
        enum: ['customer', 'admin'],
        default: 'customer'
    },

    shippingAddress: {
        street: { type: String },
        city: { type: String },
        postalCode: { type: String},
        country: { type: String}
    },
  // JWT Token fields
  refreshToken: { // Store the latest refresh token
    type: String,
    default: null
},

tokenIssuedAt: { // Track when the token was issued
    type: Date,
    default: null
},
    billingAddress: {
        street: { type: String },
        city: { type: String },
        postalCode: { type: String },
        country: { type: String }
    },

    settings: {
        language: { type: String, default: 'en' },
        currency: { type: String, default: 'INR' },
        notificationsEnabled: { type: Boolean, default: true }
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Pre-save middleware to hash the password before saving to the database
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// Method to compare entered password with the hashed password in the database
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};


const User = mongoose.model('User', userSchema);

module.exports = User;
