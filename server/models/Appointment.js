const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
    {
        // Property being viewed
        property: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Property",
            required: true
        },

        // Logged-in user (optional for guests)
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        // Guest information
        guestName: {
            type: String,
            trim: true
        },

        guestEmail: {
            type: String,
            lowercase: true,
            trim: true
        },

        guestPhone: {
            type: String,
            trim: true
        },

        // Requested viewing date
        viewingDate: {
            type: Date,
            required: true
        },

        // Appointment status
        status: {
            type: String,
            enum: ["pending", "confirmed", "cancelled"],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

const Appointment = mongoose.model(
    "Appointment",
    appointmentSchema
);

module.exports = Appointment;