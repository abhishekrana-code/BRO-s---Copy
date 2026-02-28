const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Subject = sequelize.define('Subject', {
  name: { type: DataTypes.STRING, allowNull: false },
  code: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: 'unique_subject_code' 
  },
});

module.exports = Subject;
