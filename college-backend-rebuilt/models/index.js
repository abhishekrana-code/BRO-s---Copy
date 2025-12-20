const sequelize = require('../config/database');
const Admin = require('./Admin');
const Student = require('./Student');
const Faculty = require('./Faculty');
const Subject = require('./Subject');
const Notice = require('./Notice');
const Timetable = require('./Timetable');
const Attendance = require('./Attendance');
const Result = require('./Result');

const models = {
  Admin,
  Student,
  Faculty,
  Subject,
  Notice,
  Timetable,
  Attendance,
  Result
};

Result.belongsTo(Student, { foreignKey: 'studentId' });
Student.hasMany(Result, { foreignKey: 'studentId' });

Attendance.belongsTo(Student, { foreignKey: 'studentId' });
Student.hasMany(Attendance, { foreignKey: 'studentId' });

Timetable.belongsTo(Subject, { foreignKey: 'subjectCode', targetKey: 'code' });
Subject.hasMany(Timetable, { foreignKey: 'subjectCode', sourceKey: 'code' });

Timetable.belongsTo(Faculty, { foreignKey: 'facultyUsername', targetKey: 'username' });
Faculty.hasMany(Timetable, { foreignKey: 'facultyUsername', sourceKey: 'username' });

const syncDb = async () => {
  await sequelize.sync({ alter: true });
  console.log("All models were synchronized successfully.");
};

module.exports = {
  ...models,
  syncDb
};
