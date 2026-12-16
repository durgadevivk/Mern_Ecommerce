const express = require('express');
const router = express.Router();

const {
    createOrder
} = require('../controllers/orderController');

const { isAuthenticated, allowRoles } = require('../middleware/authMiddleware');

// Create a new order
router.post('/', isAuthenticated, createOrder);


module.exports = router;