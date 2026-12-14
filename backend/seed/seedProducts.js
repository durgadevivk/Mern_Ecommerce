

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('../models/Product');
const products = require('./productSeed');

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('MongoDB connected successfully');

    const insertedProducts = await Product.insertMany(products);

    console.log(
      `${insertedProducts.length} products inserted successfully`
    );

  } catch (error) {
    console.error('Error seeding products:', error.message);

  } finally {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  }
};

seedProducts();

