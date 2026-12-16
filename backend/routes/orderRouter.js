const express = require('express');
const router = express.Router();

const {
    createOrder,getMyOrders,getOrderById
} = require('../controllers/orderController');

const { isAuthenticated, allowRoles } = require('../middleware/authMiddleware');

// Create a new order
router.post('/', isAuthenticated, createOrder);

// Get logged-in user's orders
router.get('/my-orders', isAuthenticated, getMyOrders);

// Get order by ID
router.get('/:id', isAuthenticated, getOrderById);


module.exports = router;