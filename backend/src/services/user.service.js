const UserRepository = require('../repositories/user.repository');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

class UserService {
    //register user
    static async register(userData) {
        const { username, email, password, role } = userData;
        if (!username || !email || !password) { // ! = value exist nahi karti
            throw new Error("username, email, password are required..!");
        }
        const existing = await UserRepository.findByEmail(email);
        if (existing) {  //value exist karti hai
            throw new Error("email already existing..!");
        }
        const hashedpassword = await bcrypt.hash(password, 10);
        const user = await UserRepository.createUser({
            username, 
            email, 
            password: hashedpassword, 
            role: role || 'user'
        });
        const token = jwt.sign({ 
            id: user.id, role: user.role 
        }, process.env.JWT_SECRET,{ expiresIn: '7d' });

        return { 
            user, 
            token 
        };
    }
    //login user
    static async login(userData) {
        const { email, password } = userData;
        if (!email || !password) {
            throw new Error("email or password are required..!");
        }
        //check existing user
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new Error("invalid email");
        }
        //compare password
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            throw new Error("invalid password");
        }
        //generate token
        const token = jwt.sign({ 
            id: user.id, role: user.role 
        }, process.env.JWT_SECRET,{ expiresIn: '7d' });

        return { 
            user, 
            token 
        };
    }
    //get all user
    static async getAllUser() {
        const user = await UserRepository.findAllUsers();
        if (user.length === 0) {  //array - result mila lekin empty list hai ( Array aaya → length check)
            throw new Error("user not found");
        }
        return { user };
    }
    //get by id user
    static async getById(userId) {
        const user = await UserRepository.findById(
            userId
        );
        if (!user) {  //single object - database se kuch bhi nahi mila (null) ( Object aaya → null check)
            throw new Error("user not found");
        }
        return { 
            user 
        };
    }
    //update user
    static async updateById(userId, userData) {
        // password update handle
        if (userData.password) {
            userData.password = await bcrypt.hash(userData.password, 10);
        }
        const user = await UserRepository.findById(
            userId
        );
        if (!user) {
            throw new Error("user not found");
        }
        await UserRepository.updateById(
            userId, 
            userData
        );
        const updateUser = await UserRepository.findById(
            userId
        );
        return { 
            updateUser 
        };
    }
    //delete user
    static async deleteUser(userId) {
        const deletedRows = await UserRepository.deleteById(
            userId
        );
        if (deletedRows === 0) {
            throw new Error("user not found or already deleted");
        }
    }
}

module.exports = UserService;