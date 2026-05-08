const OrderRepository = require('../repositories/order.repository');
const CartRepository = require('../repositories/cart.repository');

class OrderService {
    static async placeOrder(userId, paymentMethod) {
        //user cart check
        const cartItems = await CartRepository.findCarts(userId);
        if (!cartItems || cartItems.length === 0) {
            throw new Error("cart empty!");
        }

        //total calculation or stock available check
        let totalAmount = 0;
        for (const item of cartItems) {
            if (item.products.stock < item.quantity) {
                throw new Error(`Product ${item.products.name} out of stock !`);
            }
            totalAmount += item.quantity * item.products.price;
        }

        //order process
        return await OrderRepository.createOrderWithItems(
            userId,
            totalAmount,
            paymentMethod,
            cartItems
        );
    }
    static async getHistory(userId) {
        return await OrderRepository.getOrderHistory(userId);
    }
}

module.exports = OrderService;