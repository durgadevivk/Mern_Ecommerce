
const mongoose = require('mongoose');
const dns = require('dns');

const { MONGODB_URI } = require('./utils/config.js');
const PORT = process.env.PORT || 10000;
const app = require('./app');

// Configure DNS
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');

        // Start server after successful connection
        const server = app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on('error', (error) => {
            console.error('Error starting server:', error.message);
        });
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error.message);
        process.exit(1);
    });
