const CartRepository = require('../repositories/cart.repository');

class CartService {
    //create cart
    static async create(cartData) {
        const { userId, productId, quantity } = cartData;
        if (!userId || !productId || !quantity) {
            throw new Error("all are requied");
        }
        //check product existing
        const product = await CartRepository.findProductId(productId);
        if (!product) {
            throw new Error("product not found");
        }
        if (product.stock < quantity) {  // jitna product me stock available hoga itna hii add hoo sakta hai .
            throw new Error(`Only ${product.stock} items available in stock`);
        }
        //check prodcut already in cart
        const cartItem = await CartRepository.findByCart(userId, productId);
        //quantity
        if (cartItem) {
            cartItem.quantity += quantity;
            cartItem.totalPrice = cartItem.quantity * product.price;
            await cartItem.save();
            return { cartItem };
        }
        //add new entry
        return await CartRepository.createCart({
            userId,
            productId,
            quantity,
            totalPrice: product.price * quantity
        });

    }
    //get cart
    static async getAllCart(userId) {
        const cart = await CartRepository.findCarts(userId);
        if (cart.length === 0) {
            throw new Error("no items found in cart");
        }
        return { cart };
    }
    //update cart
    static async updateByCart(cartId, cartData) {
        const cartItem = await CartRepository.findById(cartId);
        if (!cartItem) {
            throw new Error("cart item not found");
        }
        let productId = cartItem.productId;
        //check product id exist
        if(cartData.productId) {
            const product = await CartRepository.findProductById(
                cartData.productId
            );
            if (!product) {
                throw new Error("invalid product");
            }
        productId = cartData.productId;
        }
        // product nikaalo (price ke liye)
        const product = await CartRepository.findProductById(productId);

        // quantity decide karo
        const quantity = cartData.quantity ?? cartItem.quantity;

        // totalPrice calculate
        cartData.totalPrice = quantity * product.price;
        //update
        await CartRepository.updateById(
            cartId, cartData
        );
        const updateCart = await CartRepository.findById(cartId);
        return { updateCart };
    }
    //delete cart
    static async deleteCart(cartId) {
        const cart = await CartRepository.deleteById(
            cartId
        );
        if (!cart) {
            throw new Error("cart not found");
        }
        return {
            cart
        };
    } 
}

module.exports = CartService;