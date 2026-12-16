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

module.exports = {
    createOrder
};