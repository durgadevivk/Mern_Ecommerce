
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// CREATE RAZORPAY PAYMENT ORDER
const createPaymentOrder = async (req, res) => {
    try {
        const { orderId } = req.body;

        // Find order belonging to logged-in user
        const order = await Order.findOne({
            _id: orderId,
            user: req.userId
        });

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        // Check payment method
        if (order.paymentMethod !== 'RAZORPAY') {
            return res.status(400).json({
                message: 'This order is not a Razorpay order'
            });
        }

        // Prevent duplicate payment
        if (order.paymentStatus === 'PAID') {
            return res.status(400).json({
                message: 'Payment already completed'
            });
        }

        // Create Razorpay order
        const razorpayOrder = await razorpay.orders.create({
            amount: Math.round(order.totalAmount * 100),
            currency: 'INR',
            receipt: `order_${order._id}`
        });

        // Save Razorpay order ID in MongoDB
        order.razorpayOrderId = razorpayOrder.id;
        await order.save();

        return res.status(201).json({
            message: 'Razorpay order created successfully',
            razorpayOrder
        });

    } catch (error) {
        console.error('Create Payment Error:', error);

        return res.status(500).json({
            message: 'Failed to create payment order',
            error: error.message
        });
    }
};


// VERIFY RAZORPAY PAYMENT
const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        // Validate required fields
        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({
                message: 'Missing payment verification details'
            });
        }

        // Find order belonging to logged-in user
        const order = await Order.findOne({
            razorpayOrderId: razorpay_order_id,
            user: req.userId
        });

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        if (order.paymentStatus === 'PAID') {
            return res.status(400).json({
                message: 'Payment already verified'
            });
        }

        // Generate expected signature
        const generatedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest('hex');

        // Verify signature
        const isValid = generatedSignature === razorpay_signature;

        if (!isValid) {
            order.paymentStatus = 'FAILED';
            await order.save();

            return res.status(400).json({
                message: 'Invalid payment signature'
            });
        }

        // Update order after successful verification
        order.paymentStatus = 'PAID';
        order.paymentId = razorpay_payment_id;

        await order.save();

        return res.status(200).json({
            message: 'Payment verified successfully',
            order
        });

    } catch (error) {
        console.error('Verify Payment Error:', error);

        return res.status(500).json({
            message: 'Payment verification failed',
            error: error.message
        });
    }
};


module.exports = {
    createPaymentOrder,
    verifyPayment
};
