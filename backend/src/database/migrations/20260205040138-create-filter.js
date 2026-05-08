'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('filters', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      categoryId: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      filterName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      filterValue: {
        type: Sequelize.JSON, //array: ['red','blue']
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      }
    });
    // Migration mein add karein
    await queryInterface.addIndex('filters', ['categoryId']);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('filters');
  }
};