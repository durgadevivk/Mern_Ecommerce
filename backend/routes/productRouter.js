
const express = require('express');
const router = express.Router();

const {
  createProduct,getAllProducts,getProductById,updateProduct,deleteProduct
} = require('../controllers/productController');

const {
  isAuthenticated,
  allowRoles
} = require('../middleware/authMiddleware');


// Get all products (Public)
router.get('/', getAllProducts);

// Get single product (Public)
router.get('/:id', getProductById);

// Create product (Seller/Admin)
router.post(
  '/',
  isAuthenticated,
  allowRoles('seller', 'admin'),
  createProduct
);

// Update product (Seller/Admin)
router.put(
  '/:id',
  isAuthenticated,
  allowRoles('seller', 'admin'),
  updateProduct
);

// Delete product (Seller/Admin)
 router.delete(
   '/:id',
   isAuthenticated,
   allowRoles('seller', 'admin'),
   deleteProduct
 );

module.exports = router;
