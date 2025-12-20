const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Student = require('./Student');

const Attendance = sequelize.define('Attendance', {
  studentId: { type: DataTypes.INTEGER, allowNull: false },
  subject: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  status: { type: DataTypes.STRING, allowNull: false }, // present/absent
});

Attendance.belongsTo(Student, { foreignKey: 'studentId' });

module.exports = Attendance;
