'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class cart extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // cart -> user (Many-to-One)
      this.belongsTo(models.User, {
        foreignKey: "userId",
        as: "users",
      });
      //cart -> product (many-to-one)
      this.belongsTo(models.product, {
        foreignKey: "productId",
        as: "products"
      });
    }
  }
  cart.init({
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
        }
      },
      productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'products',
          key: 'id'
        }
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
      },
      totalPrice: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
      }
  }, {
    sequelize,
    modelName: 'cart',
    tableName: 'carts',
    timestamps: true
  });
  return cart;
};