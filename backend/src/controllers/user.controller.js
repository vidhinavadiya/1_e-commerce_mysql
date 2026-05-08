const UserService = require('../services/user.service');

class UserController {
    //register
    static async register(req, res) {
        try {
            const userData = req.body;
            const user = await UserService.register(
                userData
            );
            return await res.status(201).json({ 
                success: true, 
                message: 'user registered successfully', 
                user
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }
    //login
    static async login(req, res) {
        try {
            const userData = req.body;
            const user = await UserService.login(
                userData
            );
            return await res.status(200).json({ 
                success: true, 
                message: 'user login succefully', 
                user
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }
    //get all user
    static async getUsers(req, res) {
        try {
            const users = await UserService.getAllUser();
            return await res.status(200).json({ 
                success: true, 
                message: 'get all user fetched successfully', 
                users
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }
    //get by id user
    static async getUserById(req, res) {
        try {
            // console.log("req.userId:", req.userId);
            const userId = req.params.id;
            const user = await UserService.getById(
                userId
            );
            return await res.status(200).json({ 
                success: true, 
                message: 'get user fetched successfully', 
                user
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }
    //update user
    static async update(req, res) {
        try {
            const userId = req.params.id;
            const userData = req.body;
            const user = await UserService.updateById(
                userId, 
                userData
            );
            return await res.status(200).json({ 
                success: true, 
                message: 'user updated successfully', 
                user
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }
    //delete user
    static async delete(req, res) {
        try {
            const userId = req.params.id;
            const user = await UserService.deleteUser(
                userId
            );
            return await res.status(200).json({ 
                success: true, 
                message: 'user deleted successfully', 
                user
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

module.exports = UserController;