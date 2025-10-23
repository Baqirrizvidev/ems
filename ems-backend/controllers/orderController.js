// controllers/orderController.js

const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Create a new order (register for an event)
// @route   POST /api/orders
exports.createOrder = async (req, res) => {
    try {
        const { eventId, ticketType, totalPrice } = req.body;
        const userId = req.user.id;

        // Check if the event exists
        const event = await Product.findById(eventId);
        if (!event) {
            return res.status(404).json({ msg: 'Event not found' });
        }

        const newOrder = new Order({
            user: userId,
            event: eventId,
            ticketType,
            totalPrice
        });

        const order = await newOrder.save();
        res.status(201).json(order);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get orders for the logged-in user
// @route   GET /api/orders/my-orders
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id })
            .populate('event', 'name imageUrl') // Populate with event name and image
            .sort({ orderDate: -1 }); // Show newest orders first
            
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};