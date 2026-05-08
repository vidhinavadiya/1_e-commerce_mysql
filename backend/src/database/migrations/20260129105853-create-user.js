'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: {
        allowNull: false, //null value store nahi karta
        autoIncrement: true, // numeric ID 1, 2, 3
        primaryKey: true, // unique id 
        type: Sequelize.INTEGER  //whole number ke liye
      },
      username: {
        type: Sequelize.STRING, //varchar - short length text ke liye
        allowNull: false
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true, // unique email
        validate: {  
          isEmail: true //email format valid hona chiye
        }
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false
      },
      role: {
        type: Sequelize.ENUM('user','admin'), //fixed value ke liye
        allowNull: false,
        defaultValue: 'user' //by default value store karega
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE, //date/time store karega
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Users'); 
  }
};