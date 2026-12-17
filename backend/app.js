
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();

// Import routes
const authRouter = require('./routes/authRouter');
const productRouter = require('./routes/productRouter');
const cartRouter = require('./routes/CartRouter');
const orderRouter = require('./routes/orderRouter');
const paymentRouter=require('./routes/paymentRouter')
//const adminRouter = require('./routes/adminRouter');

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Test route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'MERN E-commerce API is running'
    });
});

// API routes
 app.use('/api/v1/auth', authRouter);
 
 app.use('/api/v1/products', productRouter);
 app.use('/api/v1/cart', cartRouter);
 app.use('/api/v1/orders', orderRouter);
 app.use('/api/v1/pay',paymentRouter)
 //app.use('/api/v1/admin', adminRouter);

// 404 route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    });
});

module.exports = app;
