const CartService = require('../services/cart.service');

class CartController {
    //create cart
    static async createCart(req, res) {
        try {
            const cartData = { ...req.body,
                userId: req.user.id || req.user.userId,// from auth middleware
                productId: req.body.productId,
                quantity: req.body.quantity
            };
            const newItem = await CartService.create(
                cartData
            );
            return await res.status(201).json({
                success: true,
                message: 'prodcut added to cart successfully',
                newItem
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //get cart
    static async getAllCarts(req, res) {
        try {
            const userId = req.user.id || req.user.userId;
            const cart = await CartService.getAllCart(userId);
            return await res.status(200).json({
                success: true,
                message: 'cart fetched successfully',
                cart
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //update cart
    static async update(req, res) {
        try {
            const cartId = req.params.id;
            const cartData = req.body;
            const cart = await CartService.updateByCart(cartId, cartData);
            return await res.status(200).json({
                success: true,
                message: 'cart item updated successfully',
                cart
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //delete cart
    static async delete(req, res) {
        try {
            const cartId = req.params.id;
            const cart = await CartService.deleteCart(
                cartId
            );
            return await res.status(200).json({
                success: true,
                message: 'cart deleted successfully',
                cart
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

module.exports = CartController;