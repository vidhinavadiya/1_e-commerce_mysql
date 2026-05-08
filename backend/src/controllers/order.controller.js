const OrderService = require('../services/order.service');

class OrderController {
    static async checkout(req, res) {
        try {
            const userId = req.user.id;
            const { paymentMethod } = req.body;

            const result = await OrderService.placeOrder(userId, paymentMethod);

            return res.status(201).json({
                success: true,
                message: 'order successfully placed!',
                order: result
            });
        } catch (error) {
            console.error(error);
            return res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getMyOrders(req, res) {
        try {
            const userId = req.user.id;
            const orders = await OrderService.getHistory(userId);
            return res.status(200).json({
                success: true,
                orders
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = OrderController;