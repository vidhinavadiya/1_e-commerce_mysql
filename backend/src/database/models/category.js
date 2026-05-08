'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Category extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // category -> subcategory
      this.hasMany(models.subCategory, {
        foreignKey: "categoryId",
        as: "subcategories"
      });
      //category -> product (one-to-many)
      this.hasMany(models.product, {
        foreignKey: "categoryId",
        as: "products"
      });
      this.hasMany(models.filter, {
         foreignKey: "categoryId", 
         as: "filters" 
      });
    }
  }
  Category.init({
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
      description: {
        type: DataTypes.TEXT,
        allowNull: false
      }
  }, {
    sequelize,
    modelName: 'Category',
    tableName: 'categories',
    timestamps: true
  });
  return Category;
};