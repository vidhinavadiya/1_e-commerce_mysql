'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class product extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // Product → Category (Many-to-One)
      this.belongsTo(models.Category, {
        foreignKey: "categoryId",
        as: "categories",
      });
      // Product → subCategory (Many-to-One)
      this.belongsTo(models.subCategory, {
        foreignKey: "subCategoryId",
        as: "subcategories",
      });
      // Product → user (Many-to-One)
      this.belongsTo(models.User, {
        foreignKey: "userId",
        as: "users",
      });
      //prodcut -> cart (many-to-one)
      this.hasMany(models.cart, {
        foreignKey: 'productId',
        as: 'carts'
      });
    }
  }
  product.init({
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      title: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      price: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
      },
      stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      sku: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
      },
      imageUrl: {
        type: DataTypes.STRING,
        allowNull: false
      },
      categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      subCategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: true
      }
  }, {
    sequelize,
    modelName: 'product',
    tableName: 'products',
    timestamps: true
  });
  return product;
};