const mongoose = require('mongoose');

// 1. SCHEMA - Structure of the data
const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50
    },
    last_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    gender: {
        type: String,
        required: true
    },
    ip_address: {
        type: String,
        required: true
    }
});


// 2. MODEL - Used to perform CRUD operations
const User = mongoose.model('User', userSchema);

module.exports = User;