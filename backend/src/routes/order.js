const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/order.controller');
const AuthMiddleware = require('../middlewares/auth.middleware');

router.post(
    '/checkout', 
    AuthMiddleware(['user']), 
    OrderController.checkout
);

router.get(
    '/my-orders', 
    AuthMiddleware(['user']), 
    OrderController.getMyOrders
);

module.exports = router;