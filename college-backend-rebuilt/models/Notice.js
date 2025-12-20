const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Notice = sequelize.define('Notice', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  role: { type: DataTypes.STRING, allowNull: false }, // admin/faculty/student
});

module.exports = Notice;
