const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        type: {
            type: String,
            required: true,
            enum: ["Apartment", "Villa", "House", "Plot"]
        },

        area: {
            type: Number,
            required: true,
            min: 0
        },

        bedrooms: {
            type: Number,
            default: 0,
            min: 0
        },

        bathrooms: {
            type: Number,
            default: 0,
            min: 0
        },

        images: {
            type: [String],
            default: []
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Property = mongoose.model(
    "Property",
    propertySchema
);

module.exports = Property;