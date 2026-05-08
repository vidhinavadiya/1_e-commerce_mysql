const express = require('express');
const router = express.Router();
const FilterController = require('../controllers/filter.controller');
const AuthMiddleware = require('../middlewares/auth.middleware');

router.post(
    '/create-filter',
    AuthMiddleware(['admin']),
    FilterController.createFilter
);

router.get(
    '/fetch-filter',
    AuthMiddleware(['admin','user']),
    FilterController.getAllFilters
);

router.get(
    '/fetch-filter/:id',
    AuthMiddleware(['admin','user']),
    FilterController.getFilterById
);

router.get(
    '/fetch-category/:id',
    AuthMiddleware(['admin']),
    FilterController.getFilterByCategory
);

router.put(
    '/update-filter/:id',
    AuthMiddleware(['admin']),
    FilterController.update
);

router.delete(
    '/delete-filter/:id',
    AuthMiddleware(['admin']),
    FilterController.delete
);

module.exports = router;