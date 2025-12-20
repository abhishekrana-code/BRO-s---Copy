const { Student, Faculty, Subject, Timetable, Notice, Admin } = require('../models');
const bcrypt = require('bcryptjs');

exports.getDashboardStats = async (req, res) => {
  try {
    const studentCount = await Student.count();
    const facultyCount = await Faculty.count();
    const subjectCount = await Subject.count();

    res.json({
      students: studentCount,
      faculty: facultyCount,
      subjects: subjectCount,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getStudents = async (req, res) => {
  const students = await Student.findAll({ attributes: { exclude: ['password'] } });
  res.json(students);
};

exports.createStudent = async (req, res) => {
  const { username, password, name, rollNo } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const student = await Student.create({ username, password: hash, name, rollNo });
  res.status(201).json(student);
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    await student.destroy();
    res.json({ message: 'Student removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getFaculties = async (req, res) => {
  const faculties = await Faculty.findAll({ attributes: { exclude: ['password'] } });
  res.json(faculties);
};

exports.createFaculty = async (req, res) => {
  const { username, password, name } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const faculty = await Faculty.create({ username, password: hash, name });
  res.status(201).json(faculty);
};

exports.deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByPk(req.params.id);
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    await faculty.destroy();
    res.json({ message: 'Faculty removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.createSubject = async (req, res) => {
  const { name, code } = req.body;
  const subject = await Subject.create({ name, code });
  res.json(subject);
};

exports.createTimetable = async (req, res) => {
  const timetable = await Timetable.create(req.body);
  res.json(timetable);
};

exports.createNotice = async (req, res) => {
  const notice = await Notice.create(req.body);
  res.json(notice);
};

exports.createAdmin = async (req, res) => {
  const { username, password, name } = req.body;
  try {
    const existingAdmin = await Admin.findOne({ where: { username } });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Username already exists' });
    }
    const hash = await bcrypt.hash(password, 10);
    const admin = await Admin.create({ username, password: hash, name });
    res.status(201).json(admin);
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ message: err.errors[0].message });
    }
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
