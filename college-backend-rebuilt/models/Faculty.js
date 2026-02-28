const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Faculty = sequelize.define('Faculty', {
  username: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: 'unique_faculty_username' 
  },
  password: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
});

module.exports = Faculty;
