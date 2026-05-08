const CategoryRepository = require('../repositories/category.repository');

class CategoryService {
    //create category
    static async create(categoryData) {
        const { name, description } = categoryData;
        if (!name || !description) {
            throw new Error("name and description are required");
        }
        const existing = await CategoryRepository.findByName(
            name
        );
        if (existing) {
            throw new Error("category already existing");  
        }
        return await CategoryRepository.createCategory(
            categoryData
        );
    }
    //get all category
    static async getAllCategory() {
        const category = await CategoryRepository.findCategories();
        if (category.length === 0) {
            throw new Error("category not found");
        }
        return { category };
    }
    //get by id category
    static async getById(categoryId) {
        const category =  await CategoryRepository.findById(
            categoryId
        );
        if (!category) {
            throw new Error("category not found");
        }
        return { 
            category 
        };
    }
    //update category
    static async updateByCategory(categoryId, categoryData) {
        const category = await CategoryRepository.findById(
            categoryId
        );
        if (!category) {
            throw new Error("category not found");
        }
        await CategoryRepository.updateById(
            categoryId, 
            categoryData
        );
        const updateCategory = await CategoryRepository.findById(
            categoryId
        );
        return { 
            updateCategory 
        };
    }
    //delete category
    static async deleteCategory(categoryId) {
        const deletedRows = await CategoryRepository.deleteById(
            categoryId
        );
        if (deletedRows === 0) {
            throw new Error("category not found or already deleted");
        }
    }
}

module.exports = CategoryService;