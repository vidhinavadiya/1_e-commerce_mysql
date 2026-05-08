const express = require('express');
const router = express.Router();
const SubCategoryController = require('../controllers/subcategory.controller');
const AuthMiddleware = require('../middlewares/auth.middleware');

router.post(
    '/create-subcategory', 
    AuthMiddleware(['admin']), 
    SubCategoryController.createSubCategory
);

router.get(
    '/fetch-subcategory',
    AuthMiddleware(['admin','user']),
    SubCategoryController.getAllSubCategories
);

router.get(
    '/fetch-subcategory/:id',
    AuthMiddleware(['admin','user']),
    SubCategoryController.getSubCategoryById
);

router.put(
    '/update-subcategory/:id',
    AuthMiddleware(['admin']),
    SubCategoryController.update
);

router.delete(
    '/delete-subcategory/:id',
    AuthMiddleware(['admin']),
    SubCategoryController.delete
);

module.exports = router;