// models/Product.js

const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    stock: { type: Number, required: true },
    status: { type: String, default: 'Active' },
    imageUrl: { type: String }, // <-- ADD THIS
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Links to the Vendor (User model)
});

module.exports = mongoose.model('Product', ProductSchema);