const SubCategoryService = require('../services/subcategory.service');

class SubCategoryController {
    //create subcategory
    static async createSubCategory(req, res) {
        try {
            const subCategoryData = req.body;
            const subCategory = await SubCategoryService.create(
                subCategoryData
            );
            return await res.status(201).json({ 
                success: true, 
                message: 'subcategory created successfully', 
                subCategory
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //get all subcategory
    static async getAllSubCategories(req, res) {
        try {
            const subCategory = await SubCategoryService.getAllSubCategory();
            return await res.status(200).json({
                success: true,
                message: 'subcategories fetched successfully',
                subCategory
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
    //get by id subcategory
    static async getSubCategoryById(req, res) {
        try {
            const subCategoryId = req.params.id;
            const subCategory = await SubCategoryService.getById(
                subCategoryId
            );
            return await res.status(200).json({
                success: true,
                message: 'subcategory fetched succefully',
                subCategory
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
    //update subcategory
    static async update(req, res) {
        try {
            const subCategoryId = req.params.id;
            const subCategoryData = req.body;
            const subCategory = await SubCategoryService.updateBySubCategory(
                subCategoryId,
                subCategoryData
            );
            return await res.status(200).json({
                success: true,
                message: 'subcategory updated succefully',
                subCategory
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
    //delete subcategory
    static async delete(req, res) {
        try {
            const subCategoryId = req.params.id;
            const subCategory = await SubCategoryService.deleteSubCategory(
                subCategoryId
            );
            return await res.status(200).json({
                success: true,
                message: 'subcategory deleted successfully',
                subCategory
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

module.exports = SubCategoryController;


// class AuthController {
//   constructor() {
//     this.userService = new UserService();
//   }

//   login = async (req) => {
//     try {
//       const { email, password } = req.body;

//       const isExists = await this.userService.getUserByEmail(email);
//       if (!isExists) {
//         return validationError(0, "Invalid email.", {});
//       }
//       if (!(await bcryptCompare(password, isExists.password))) {
//         return badRequest("Invalid email or password.");
//       }
//       const User = await this.userService.getUserById(isExists.id);

//       const prepareTokenData = {
//         userId: User.id,
//         roleId: User.userRole.role_id,
//         email: User.email,
//         mobileNo: User.mobile_no,
//       };
//       const token = await generateToken(prepareTokenData);
//       const prepareResponse = {
//         token,
//         userDetails: User,
//       };
//       return successResponse(1, "Login successfully!", prepareResponse);
//     } catch (error) {
//       const errMessage = typeof error == "string" ? error : error.message;
//       return serverError(0, messages.internalServerError, {}, errMessage);
//     }
//   };