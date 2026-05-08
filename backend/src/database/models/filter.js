'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class filter extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      //filter → category
      this.belongsTo(models.Category, {
         foreignKey: "categoryId", 
         as: "category" 
        });
    }
  }
  filter.init({
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      filterName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      filterValue: {
        type: DataTypes.JSON, //array: ['red','blue']
        allowNull: false
      }
  }, {
    sequelize,
    modelName: 'filter',
    tableName: 'filters',
    timestamps: true
  });
  return filter;
};