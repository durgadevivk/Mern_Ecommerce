
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../utils/config');
const User = require('../models/user');

// AUTHENTICATION MIDDLEWARE
const isAuthenticated = async (req, res, next) => {

    try {
        // Get token from HTTP-only cookie
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: 'User is not authenticated'
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(token, JWT_SECRET);

        // Find user in MongoDB
        const user = await User.findById(decoded.userId)
            .select('-password');

        if (!user || !user.isActive) {
            return res.status(401).json({
                message: 'Invalid user'
            });
        }

        // Store user details in request
        req.user = user;
        req.userId = user._id;

        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};


// ROLE-BASED AUTHORIZATION MIDDLEWARE
const allowRoles = (...roles) => {

    return (req, res, next) => {

        // Check authentication
        if (!req.user) {
            return res.status(401).json({
                message: 'Authentication required'
            });
        }

        // Check user role
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: 'Access forbidden'
            });
        }

        next();
    };
};


module.exports = {
    isAuthenticated,
    allowRoles
};
