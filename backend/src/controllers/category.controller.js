const CategoryService = require('../services/category.service');

class CategoryController {
    //create category
    static async createCategory(req, res) {
        try {
            const categoryData = req.body;
            const category = await CategoryService.create(
                categoryData
            );
            return await res.status(201).json({ 
                success: true, 
                message: 'category created successfully', 
                category
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }
    //get all category
    static async getAllCategories(req, res) {
        try {
            const category = await CategoryService.getAllCategory();
            return await res.status(200).json({ 
                success: true, 
                message: 'categories fetched successfully', 
                category
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }
    //get by id category
    static async getCategoryById(req, res) {
        try {
            const categoryId = req.params.id;
            const category = await CategoryService.getById(
                categoryId
            );
            return await res.status(200).json({ 
                success: true, 
                message: 'category fetched successfully', 
                category
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message
            });
        }
    }
    //update category
    static async update(req, res) {
        try {
            const categoryId = req.params.id;
            const categoryData = req.body;
            const category = await CategoryService.updateByCategory(
                categoryId, 
                categoryData
            );
            return await res.status(200).json({ 
                success: true, 
                message: 'category updated successfully', 
                category
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message
            });
        }
    }
    //delete category
    static async delete(req, res) {
        try {
            const categoryId = req.params.id;
            const category = await CategoryService.deleteCategory(
                categoryId
            );
            return await res.status(200).json({ 
                success: true, 
                message: 'category deleted successfully', 
                category
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }
}

module.exports = CategoryController;