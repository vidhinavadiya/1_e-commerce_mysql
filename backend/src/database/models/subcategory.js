'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class subCategory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // subcategory → category
      this.belongsTo(models.Category, {
        foreignKey: "categoryId",
        as: "categories",
      });
      // subCategory → subCategory  - parentId (self -relation)
      this.belongsTo(models.subCategory, {
        foreignKey: "parentId",
        as: "parent",
      });
      this.hasMany(models.subCategory, {
        foreignKey: "parentId",
        as: "children",
      });
      //subcategory -> product (one-to-many)
      this.hasMany(models.product, {
        foreignKey: "subCategoryId",
        as: "products"
      });
    }
  }

  subCategory.init({
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      description: {
        type: DataTypes.STRING,
        allowNull: false
      },
      parentId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
      }
  }, {
    sequelize,
    modelName: 'subCategory',
    tableName: 'subcategories',
    timestamps: true
  });
  return subCategory;
};