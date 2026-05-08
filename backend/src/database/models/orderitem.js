'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class orderItem extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // OrderItem belongs to an Order
      this.belongsTo(models.order, {
        foreignKey: 'orderId',
        as: 'order'
      });
      // OrderItem belongs to a Product
      this.belongsTo(models.product, {
        foreignKey: 'productId',
        as: 'product'
      });
    }
  }
  orderItem.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'orderItem',
    tableName: 'orderItems',
    timestamps: true
  });
  return orderItem;
};