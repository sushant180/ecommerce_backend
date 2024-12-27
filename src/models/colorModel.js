const mongoose = require("mongoose");

// Define the Color schema
const colorSchema = new mongoose.Schema({
    primaryName: {
        type: String,
        required: true,
        trim: true,  // Removes any whitespace from the beginning and end of the string
        unique: true  // Ensures all primary color names are unique
    },
    descriptiveName: {
        type: String,
        required: false,
        trim: true
    },
    hexValue: {
        type: String,
        required: true,
        match: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,  // Regex to validate hex color codes
        unique: true  // Ensures all hex values are unique
    }
}, {
    timestamps: true  // Automatically adds createdAt and updatedAt timestamps
});

// Create and export the Color model
module.exports = mongoose.model("Color", colorSchema);