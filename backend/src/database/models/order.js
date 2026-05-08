'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class order extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    this.hasMany(models.orderItem, {
      foreignKey: 'orderId',
      as: 'items'
    });
    this.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'user'
    });
    }
  }
  order.init({
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { 
          model: 'Users', 
          key: 'id' 
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      totalAmount: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: 'pending'
      },
      paymentMethod: {
        type: DataTypes.STRING,
        defaultValue: 'COD'
      },
  }, {
    sequelize,
    modelName: 'order',
    tableName: 'orders',
    timestamps: true
  });
  return order;
};