const SubCategoryRepository = require('../repositories/subcategory.repository');

class SubCategoryService {
    //create subcategory
    static async create(subCategoryData) {
        const { name, description, categoryId } = subCategoryData;
        if (!name || !description || !categoryId) {
            throw new Error("name and description and categoryId are required");
        }
        const existing = await SubCategoryRepository.findByName(name);
        if (existing) {
            throw new Error("subcategory already existing");
        }
        const category = await SubCategoryRepository.findCategoryById(
            categoryId
        );
        if (!category) {
            throw new Error("category not found");
        }
        return await SubCategoryRepository.createSubCategory(
            subCategoryData
        );
    }
    //get all subctegory
    static async getAllSubCategory() {
        const subCategory = await SubCategoryRepository.findSubCategories();
        if (subCategory.length === 0) {
            throw new Error("subcategory not found");
        }
        return { subCategory };
    }
    //get by id subcategory
    static async getById(subCategoryId) {
        const subCategory =  await SubCategoryRepository.findById(
            subCategoryId
        );
        if (!subCategory) {
            throw new Error("subcategory not found");
        }   
        return { 
            subCategory 
        };
    }
    //update subcategory
    static async updateBySubCategory(subCategoryId, subCategoryData) {
        const subCategory = await SubCategoryRepository.findById(
            subCategoryId
        );
        if (!subCategory) {
            throw new Error("subcategory not found");
        }
        //check category id exist
        if(subCategoryData.categoryId) {
            const category = await SubCategoryRepository.findCategoryById(
                subCategoryData.categoryId
            );
            if (!category) {
                throw new Error("invalid categoryId");
            }
        }
        await SubCategoryRepository.updateById(
            subCategoryId, 
            subCategoryData
        );
        const updateSubCategory = await SubCategoryRepository.findById(
            subCategoryId
        );
        return {
            updateSubCategory
        };
    }
    //delete subcategory
    static async deleteSubCategory(subCategoryId) {
        const deletedRows = await SubCategoryRepository.deleteById(
            subCategoryId
        );
        if (deletedRows === 0) {
            throw new Error("subcategory not found or already deleted");
        }
    }
}

module.exports = SubCategoryService;

