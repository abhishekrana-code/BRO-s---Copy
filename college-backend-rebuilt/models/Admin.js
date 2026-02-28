const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Admin = sequelize.define('admins', {
  username: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: 'unique_username' // Explicit index name
  },
  name: { type: DataTypes.STRING, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
});

module.exports = Admin;
