const CategoryController = require('../controllers/category.controller');
const express = require('express');
const router = express.Router();
const AuthMiddleware = require('../middlewares/auth.middleware');

router.post(
    '/create',
    AuthMiddleware(['admin']),
    CategoryController.createCategory
);
router.get(
    '/fetch-category',
    AuthMiddleware(['admin','user']),
    CategoryController.getAllCategories
);
router.get(
    '/fetch-category/:id',
    AuthMiddleware(['admin']),
    CategoryController.getCategoryById
);
router.put(
    '/update/:id',
    AuthMiddleware(['admin']),
    CategoryController.update
);
router.delete(
    '/delete/:id',
    AuthMiddleware(['admin']),
    CategoryController.delete
);

module.exports = router;