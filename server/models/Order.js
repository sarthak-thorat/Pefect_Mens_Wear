const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false }, // Optional for guest checkout if needed
    customerDetails: {
        name: { type: String, required: true },
        email: { type: String, required: true },
        address: { type: String, required: true },
        phone: { type: String, required: true },
    },
    orderItems: [
        {
            name: { type: String, required: true },
            qty: { type: Number, required: true },
            image: { type: String, required: true },
            price: { type: Number, required: true },
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        }
    ],
    totalPrice: { type: Number, required: true },
    status: { type: String, required: true, default: 'Placement' }, // Placement, Shipped, Delivered
    isPaid: { type: Boolean, required: true, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
