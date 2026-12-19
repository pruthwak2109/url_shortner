const mongoose = require('mongoose');

// Define URL structure
const urlSchema = new mongoose.Schema({

    url: {
        type: String,
        required: true
    },

    shortCode: {
        type: String,
        required: true,
        unique: true
    },

    accessCount: {
        type: Number,
        default: 0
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

// Create Model
const URL = mongoose.model('URL', urlSchema);

// Export Model
module.exports = URL;