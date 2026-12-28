const mongoose = require("mongoose");

// 1. Define User Schema
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6
        },

        resetPasswordToken: {
            type: String,
            default: null
        },

        resetPasswordExpiry: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

// 2. Create User Model
const User = mongoose.model("User", userSchema);

// 3. Export Model
module.exports = User;