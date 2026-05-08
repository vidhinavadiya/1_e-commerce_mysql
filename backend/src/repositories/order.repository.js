const { order, orderItem, cart, product, sequelize } = require('../database/models');

class OrderRepository {
    static async createOrderWithItems(userId, totalAmount, paymentMethod, cartItems) {
        const t = await sequelize.transaction();
        try {
            //create order
            const newOrder = await order.create({
                userId,
                totalAmount,
                paymentMethod,
                status: 'pending'
            }, { transaction: t });

            //order item create
            const orderItemsData = cartItems.map(item => ({
                orderId: newOrder.id,
                productId: item.productId,
                quantity: item.quantity,
                price: item.products.price
            }));

            await orderItem.bulkCreate(orderItemsData, { transaction: t });

            //update stock
            for (const item of cartItems) {
                await product.decrement('stock', {
                    by: item.quantity,
                    where: { id: item.productId },
                    transaction: t
                });
            }

            //remove cart
            await cart.destroy({ 
                where: { 
                    userId 
                }, 
                transaction: t });

            await t.commit();
            return newOrder;
        } catch (error) {
            await t.rollback();
            throw error;
        }
    }

    static async getOrderHistory(userId) {
        return await order.findAll({
            where: { userId },
            include: [{
                model: orderItem,
                as: 'items',
                include: [{ 
                    model: product, 
                    as: 'product', 
                    attributes: ['name', 'imageUrl'] 
                }]
            }],
            order: [['createdAt', 'DESC']]
        });
    }
}

module.exports = OrderRepository;