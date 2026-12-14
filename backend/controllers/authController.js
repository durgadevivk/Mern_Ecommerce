
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const {
    SALT_ROUNDS,
    JWT_SECRET,
    ENV
} = require('../utils/config');

const authController = {

    // REGISTER USER
    register: async (req, res) => {
        try {

            const { name, email, password } = req.body;

            // Validate required fields
            if (!name || !email || !password) {
                return res.status(400).json({
                    message: 'Name, email and password are required'
                });
            }

            if (password.length < 6) {
                return res.status(400).json({
                    message: 'Password must be at least 6 characters'
                });
            }

            // Normalize email
            const normalizedEmail = email.trim().toLowerCase();

            // Check existing user
            const existingUser = await User.findOne({
                email: normalizedEmail
            });

            if (existingUser) {
                return res.status(409).json({
                    message: 'User already exists'
                });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(
                password,
                Number(SALT_ROUNDS)
            );

            // Create new user
            const newUser = await User.create({
                name: name.trim(),
                email: normalizedEmail,
                password: hashedPassword,
                role: 'customer'
            });

            return res.status(201).json({
                message: 'User registered successfully',
                userId: newUser._id
            });

        } catch (error) {
            console.error('REGISTER ERROR:', error);

            return res.status(500).json({
                message: 'Registration failed'
            });
        }
    },


    // LOGIN USER
    login: async (req, res) => {
        try {

            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({
                    message: 'Email and password are required'
                });
            }

            // Find user
            const user = await User.findOne({
                email: email.trim().toLowerCase()
            });

            if (!user || !user.isActive) {
                return res.status(401).json({
                    message: 'Invalid credentials'
                });
            }

            // Compare password
            const passwordMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!passwordMatch) {
                return res.status(401).json({
                    message: 'Invalid credentials'
                });
            }

            // Generate JWT
            const token = jwt.sign(
                {
                    userId: user._id
                },
                JWT_SECRET,
                {
                    expiresIn: '1h'
                }
            );

            // Store JWT in HTTP-only cookie
            res.cookie('token', token, {
                httpOnly: true,
                secure: ENV === 'production',
                sameSite: ENV === 'production' ? 'none' : 'lax',
                maxAge: 60 * 60 * 1000,
                path: '/'
            });

            return res.status(200).json({
                message: 'User logged in successfully'
            });

        } catch (error) {
            console.error('LOGIN ERROR:', error);

            return res.status(500).json({
                message: 'Login failed'
            });
        }
    },


    // GET LOGGED-IN USER PROFILE
    me: async (req, res) => {
        try {

            return res.status(200).json({
                message: 'User profile fetched successfully',
                user: req.user
            });

        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    },


    // LOGOUT USER
    logout: async (req, res) => {
        try {

            res.clearCookie('token', {
                httpOnly: true,
                secure: ENV === 'production',
                sameSite: ENV === 'production' ? 'none' : 'lax',
                path: '/'
            });

            return res.status(200).json({
                message: 'User logged out successfully'
            });

        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

};

module.exports = authController;
