const { Category } = require('../database/models');

class CategoryRepository {
    //category
    static async findByName(name) {
        return await Category.findOne({
            where: { name }
        });
    }
    //create category
    static async createCategory(categoryData) {
        return await Category.create(
            categoryData
        );
    }
    //get all category
    static async findCategories() {
        return await Category.findAll();
    }
    //get by id category
    //update caegory
    static async findById(categoryId) {
        return await Category.findByPk(
            categoryId
        );
    }
    //update category
    static async updateById(categoryId, categoryData) {
        return await Category.update(categoryData, {
            where: { id : categoryId }
        });
    }
    //delete category
    static async deleteById(categoryId) {
        return await Category.destroy({
            where: { id : categoryId }
        });
    }
}

module.exports = CategoryRepository;