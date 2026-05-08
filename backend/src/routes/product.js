const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/product.controller');
const AuthMiddleware = require('../middlewares/auth.middleware');
const upload = require('../middlewares/image.middleware');

router.post(
    '/create-product',
    AuthMiddleware(['admin']),
    upload.single('imageUrl'),
    ProductController.createProduct
);

router.get(
    '/fetch-product',
    AuthMiddleware(['admin','user']),
    ProductController.getAllProducts
);

router.get(
    '/fetch-product/:id',
    AuthMiddleware(['admin']),
    ProductController.getProductById
);

router.put(
    '/update-product/:id',
    AuthMiddleware(['admin']),
    upload.single('imageUrl'),
    ProductController.update
);

router.delete(
    '/delete-product/:id',
    AuthMiddleware(['admin']),
    ProductController.delete
);

module.exports = router;