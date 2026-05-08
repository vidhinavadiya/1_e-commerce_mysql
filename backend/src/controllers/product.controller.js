const ProductService = require('../services/product.service');

class ProductController {
    //create product
    static async createProduct(req, res) {
        try {
            const productData = { ...req.body,
                subCategoryId: req.body.subCategoryId || req.body.subcategoryId,
                imageUrl: req.file ? req.file.path : null,
                userId: req.user.id || req.user.userId
            };
            const product = await ProductService.create(
                productData
            );
            return await res.status(201).json({
                success: true,
                message: 'product created successfully',
                product
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //get all product
    static async getAllProducts(req, res) {
        try {
            const product = await ProductService.getAllProduct();
            return await res.status(200).json({
                success: true,
                message: 'all product fetched successfully',
                product
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
    //get by id product
    static async getProductById(req, res) {
        try {
            const productId = req.params.id;
            const product = await ProductService.getById(
                productId
            );
            return await res.status(200).json({
                success: true,
                message: 'product fetched successfully',
                product
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
    //update product
    static async update(req, res) {
        try {
            const productId = req.params.id;
            const productData = {
                ...req.body,
                imageUrl: req.file ? req.file.path : undefined
            };
            const product = await ProductService.updateByProduct(
                productId,
                productData
            );
            return await res.status(200).json({
                success: true,
                message: 'product updated successfully',
                product
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
    //delete product
    static async delete(req, res) {
        try {
            const productId = req.params.id;
            const product = await ProductService.deleteProduct(
                productId
            );
            return await res.status(200).json({
                success: true,
                message: 'product deleted successfully',
                product
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = ProductController;