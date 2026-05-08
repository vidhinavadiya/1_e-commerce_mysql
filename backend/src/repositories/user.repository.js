const { User } = require('../database/models');

class UserRepository {
    //register , login
    static async findByEmail(email) {
        return await User.findOne({
            where: { 
                email 
            }
        });
    }
    //create
    static async createUser(userData) {
        return await User.create(
            userData
        );
    }
    //get all user
    static async findAllUsers() {
        return await User.findAll();
    }
    //get by id user
    //update user
    static async findById(userId) {
        return await User.findByPk(
            userId
        );
    }
    //update user
    static async updateById(userId, userData) {
        return await User.update(userData, {
            where: { 
                id : userId 
            }
        });
    }
    //delete user
    static async deleteById(userId) {
        return await User.destroy({
            where: { 
                id : userId 
            }
        });
    }
}

module.exports = UserRepository;