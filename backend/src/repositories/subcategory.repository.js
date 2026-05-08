const { subCategory, Category } = require('../database/models');

class SubCategoryRepository {
    //subcategory
    static async findByName(name) {
        return await subCategory.findOne({
            where: { name }
        });
    }
    //create subcategory
    static async createSubCategory(subCategoryData) {
        return await subCategory.create(
            subCategoryData
        );
    }
    // check category id
    static async findCategoryById(categoryId) {
        return await Category.findByPk(
            categoryId
        );
    }
    //get all subcategory
    static async findSubCategories() {
        return await subCategory.findAll({
            include: [{
                model: Category,
                as: 'categories',
                attributes: ['id', 'name', 'description']
            }]
        });
    }
    //get by id subcategory
    //update subcategory
    static async findById(subCategoryId) {
        return await subCategory.findByPk(
            subCategoryId
        );
    }
    //update subcategory
    static async updateById(subCategoryId, subCategoryData) {
        return await subCategory.update(subCategoryData, {
            where: { id : subCategoryId }
        });
    }
    //delete subcategory
    static async deleteById(subCategoryId) {
        return await subCategory.destroy({
            where: { id: subCategoryId }
        });
    }
}

module.exports = SubCategoryRepository;



// const {
//   db: { EventCategory },
// } = require("../db/models");
// const { getPagination } = require("../utils/common.util");
// class EventCategoryRepository {
//   findById = async (id) => {
//     return await EventCategory.findByPk(id);
//   };
//   findOne = async (option) => {
//     // console.log(option);
//     return await EventCategory.findOne(option);
//   };
//   findAll = async (
//     { currentPage = 1, pageSize = 10, ...options },
//     unscoped = false
//   ) => {
//     return await getPagination(EventCategory, currentPage, pageSize, options);
//   };

//   update = async (requestData, options) => {
//     return await EventCategory.update(requestData, options);
//   };

//   create = async (requestPayload, transaction = null) => {
//     return transaction
//       ? await EventCategory.create(requestPayload, { transaction })
//       : await EventCategory.create(requestPayload);
//   };

//   bulkCreate = async (requestPayload, transaction = null) => {
//     return transaction
//       ? await EventCategory.bulkCreate(requestPayload, { transaction })
//       : await EventCategory.bulkCreate(requestPayload);
//   };

//   destroy = async (options) => {
//     return await EventCategory.destroy(options);
//   };

//   restore = async (options) => {
//     return await EventCategory.restore(options);
//   };
// }
// module.exports = new EventCategoryRepository();
