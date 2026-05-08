const express = require('express');
const router = express.Router();
const CartController = require('../controllers/cart.controller');
const AuthMiddleware = require('../middlewares/auth.middleware');

router.post(
    '/create-cart',
    AuthMiddleware(['user']),
    CartController.createCart
);

router.get(
    '/fetch-cart',
    AuthMiddleware(['user']),
    CartController.getAllCarts
);

router.put(
    '/update-cart/:id',
    AuthMiddleware(['user']),
    CartController.update
);

router.delete(
    '/delete-cart/:id',
    AuthMiddleware(['user']),
    CartController.delete
);

module.exports = router;