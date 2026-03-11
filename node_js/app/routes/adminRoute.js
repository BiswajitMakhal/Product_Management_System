const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const ProductImage = require('../utils/productImage');

router.get('/', adminController.getDashboard);

router.get('/categories', adminController.getCategories);
router.post('/categories', adminController.addCategory);
router.post('/categories/delete/:id', adminController.deleteCategory);

router.get('/products', adminController.getProducts);
router.post('/products', ProductImage.single('image'), adminController.addProduct);
router.post('/products/delete/:id', adminController.deleteProduct);


// Product Edit Routes
router.get('/products/edit/:id', adminController.getEditProduct);
router.post('/products/edit/:id', ProductImage.single('image'), adminController.updateProduct);

module.exports = router;