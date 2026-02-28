const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define('Student', {
  username: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: 'unique_student_username' 
  },
  password: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  rollNo: { type: DataTypes.STRING, allowNull: false },
});

module.exports = Student;
