const multer = require('multer');
const ProductRepository = require('../repositories/product.repository');

class ProductService {
    //create product
    static async create(productData) {
        const { name, title, 
            description, price, 
            stock, sku, imageUrl, 
            categoryId, subCategoryId } = productData;
        if (!name || !title || !description || price === undefined ||
            stock === undefined || !sku || !imageUrl || !categoryId || 
            !subCategoryId ) {
            throw new Error("all are required");
        }
        if (price <= 0) {  //price kabih o yaa negative nahi honi chiye.
            throw new Error("Price must be greater than zero");
        }
        //check category exist
        const category = await ProductRepository.findCategoryById(
            categoryId
        );
        if (!category) {
            throw new Error("category not found");
        }
        //check subcategory exist
        const subCategory = await ProductRepository.findSubCategoryById(
            subCategoryId
        );
        if (!subCategory) {
            throw new Error("subcategory not found");
        }
        return await ProductRepository.createProduct(
            productData
        );
    }
    //get all product
    static async getAllProduct() {
        const product = await ProductRepository.findProducts();
        if (product.length === 0) {
            throw new Error("product not found");
        }
        return {
            product
        }
    }
    //get by id product
    static async getById(productId) {
        const product = await ProductRepository.findById(
            productId
        );
        if (!product) {
            throw new Error("product not found");
        }
        return {
            product
        };
    }
    //update product
    static async updateByProduct(productId, productData) {
        const product = await ProductRepository.findById(
            productId
        );
        if (!product) {
            throw new Error("product not found");
        }
        //check category id exist
        if(productData.categoryId) {
            const category = await ProductRepository.findCategoryById(
                productData.categoryId
            );
            if (!category) {
                throw new Error("invalid category");
            }
        }
        //check subcategory id exist
        if(productData.subCategoryId) {
            const subCategory = await ProductRepository.findSubCategoryById(
                productData.subCategoryId
            );
            if (!subCategory) {
                throw new Error("invalid subcategory");
            }
        }
        //image
        if (!productData.imageUrl) {
            productData.imageUrl = product.imageUrl;
        }
        await ProductRepository.updateById(
            productId,
            productData
        );
        const updateProduct = await ProductRepository.findById(
            productId
        );
        return {
            updateProduct
        };
    }
    //delete product
    static async deleteProduct(productId) {
        const product = await ProductRepository.deleteById(
            productId
        );
        if (!product) {
            throw new Error("product not found");
        }
        return {
            product
        };
    }   
}

module.exports = ProductService;

