const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Timetable = sequelize.define('Timetable', {
  day: { type: DataTypes.STRING, allowNull: false },
  subjectCode: { type: DataTypes.STRING, allowNull: false },
  time: { type: DataTypes.STRING, allowNull: false },
  facultyUsername: { type: DataTypes.STRING, allowNull: false },
});

module.exports = Timetable;
