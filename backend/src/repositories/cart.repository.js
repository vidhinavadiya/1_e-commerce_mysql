const { cart, product } = require('../database/models');

class CartRepository {
    // create cart
    static async findProductId(productId) {
        return await product.findByPk(productId);
    }
    //create cart
    static async findByCart(userId, productId) {
        return await cart.findOne({
            where: {
                userId,
                productId
            }
        });
    }
    //create cart
    static async createCart(cartData) {
        return await cart.create(
            cartData
        );
    }
    //get cart
    static async findCarts(userId) {
        return await cart.findAll({
            where: { userId },
            include: [{
                model: product,
                as: "products"
            }]
        });
    }
    //check product id
    static async findProductById(productId) {
        return await product.findByPk(
            productId
        );
    }
    //update cart
    static async findById(cartId) {
        return await cart.findByPk(
            cartId
        );
    }
    //update user
    static async updateById(cartId, cartData) {
        return await cart.update(cartData, {
            where: { 
                id : cartId
            }
        });
    }
    //delete user
    static async deleteById(cartId) {
        return await cart.destroy({
            where: { 
                id : cartId
            }
        });
    }

}

module.exports = CartRepository;