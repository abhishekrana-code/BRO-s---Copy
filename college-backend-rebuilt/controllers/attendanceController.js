const { Attendance, Student } = require('../models');

exports.getAttendance = async (req, res) => {
  const { subject, date } = req.query;
  if (!subject || !date) {
    return res.status(400).json({ message: 'Subject and date are required' });
  }

  try {
    const attendanceRecords = await Attendance.findAll({
      where: { subject, date },
      include: [{ model: Student, attributes: ['name', 'rollNo'] }],
    });
    res.json(attendanceRecords);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.submitAttendance = async (req, res) => {
  const { records, subject, date } = req.body;

  if (!records || !subject || !date) {
    return res.status(400).json({ message: 'Records, subject, and date are required' });
  }

  try {
    const transaction = await Attendance.sequelize.transaction();
    const results = [];

    for (const record of records) {
      const { studentId, status } = record;
      
      const [attendance, created] = await Attendance.findOrCreate({
        where: { studentId, subject, date },
        defaults: { status },
        transaction,
      });

      if (!created) {
        attendance.status = status;
        await attendance.save({ transaction });
      }
      results.push(attendance);
    }

    await transaction.commit();
    res.status(201).json(results);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
