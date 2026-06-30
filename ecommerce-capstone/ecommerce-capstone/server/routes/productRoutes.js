const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');
const {
  validate,
  productValidationRules,
} = require('../middleware/validationMiddleware');

router.get('/categories', getCategories);
router.get('/', getProducts);
router.get('/:id', getProductById);

router.post('/', protect, admin, productValidationRules, validate, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;
