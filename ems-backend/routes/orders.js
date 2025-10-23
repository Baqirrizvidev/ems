// routes/orders.js

const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders } = require('../controllers/orderController');
const authMiddleware = require('../middleware/auth');

// Both routes are protected and require a logged-in user
router.post('/', authMiddleware, createOrder);
router.get('/my-orders', authMiddleware, getMyOrders);

module.exports = router;