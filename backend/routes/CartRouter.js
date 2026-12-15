
const express = require('express');
const router = express.Router();

const {
  addToCart,getCart,updateCartItem,removeFromCart,clearCart
 
} = require('../controllers/cartController');

const { isAuthenticated, allowRoles } = require('../middleware/authMiddleware');

// All cart routes require customer authentication
router.use(isAuthenticated, allowRoles('customer'));

// Add product to cart
router.post('/add', addToCart);

// Get logged-in customer's cart
router.get('/', getCart);

// Update product quantity
router.put('/:productId', updateCartItem);

// Remove product from cart
router.delete('/remove/:productId', removeFromCart);

// Clear entire cart
router.delete('/clear', clearCart);

module.exports = router;
