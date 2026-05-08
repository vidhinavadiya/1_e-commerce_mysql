const { User, Category, subCategory, product } = require('../database/models');

class ProductRepository {
    //create product
    static async createProduct(productData) {
        return await product.create(
            productData
        );
    }
    //check category id
    static async findCategoryById(categoryId) {
        return await Category.findByPk(
            categoryId
        );
    }
    //check subcategory id
    static async findSubCategoryById(subCategoryId) {
        return await subCategory.findByPk(
            subCategoryId
        );
    }
    //get all product
    static async findProducts() {
        return await product.findAll({
            include: [{
                model: Category,
                as: 'categories',
                attributes: ['id','name','description']
            },
        {
            model: subCategory,
            as: 'subcategories',
            attributes: ['id', 'name','description']
        }]
        });
    }
    //get by id product
    //update product
    static async findById(productId) {
        return await product.findByPk(
            productId
        );
    }
    //update product
    static async updateById(productId, productData) {
        return await product.update(productData, {
            where: { id : productId }
        });
    }
    //delete product
    static async deleteById(productId) {
        return await product.destroy({
            where: { id : productId }
        });
    }
}

module.exports = ProductRepository;




