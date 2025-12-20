const { Result, Student } = require('../models');

exports.getStudentResults = async (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Not authorized' });
  }

  try {
    const results = await Result.findAll({ where: { studentId: req.user.id } });
    res.json(results);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.addResult = async (req, res) => {
  const { studentId, subject, marks } = req.body;
  try {
    const student = await Student.findByPk(studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const result = await Result.create({ studentId, subject, marks });
    res.status(201).json(result);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
