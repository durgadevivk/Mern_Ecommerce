const Order = require('../models/Order');
const Cart = require('../models/Cart');

// 1. Create a new order
const createOrder = async (req, res) => {
    try {
        const userId = req.userId;

        const {
            shippingAddress,
            paymentMethod
        } = req.body;

        // Validate request
        if (!shippingAddress || !paymentMethod) {
            return res.status(400).json({
                message: 'Shipping address and payment method are required'
            });
        }

        if (!['COD', 'RAZORPAY'].includes(paymentMethod)) {
            return res.status(400).json({
                message: 'Invalid payment method'
            });
        }

        // Find user's cart
        const cart = await Cart.findOne({ user: userId })
            .populate('items.product');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: 'Your cart is empty'
            });
        }

        // Prepare order items
        const orderItems = cart.items.map(item => ({
            product: item.product._id,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity
        }));

        // Calculate total amount on backend
        const totalAmount = orderItems.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        // Create order
        const order = await Order.create({
            user: userId,
            items: orderItems,
            totalAmount,
            shippingAddress,
            paymentMethod,
            paymentStatus: 'PENDING',
            orderStatus: 'PLACED'
        });

        // Clear cart after order creation
        cart.items = [];
        await cart.save();

        return res.status(201).json({
            message: 'Order placed successfully',
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Error creating order',
            error: error.message
        });
    }
};
// Get all orders of logged-in user
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.userId })
            .populate('items.product')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: 'Orders fetched successfully',
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch orders',
            error: error.message
        });
    }
};
// Get single order by ID
const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await Order.findOne({
            _id: id,
            user: req.userId
        }).populate('items.product');

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        res.status(200).json({
            message: 'Order fetched successfully',
            order
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch order',
            error: error.message
        });
    }
};
module.exports = {
    createOrder,getMyOrders,getOrderById
};