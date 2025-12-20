const { Timetable, Subject, Faculty } = require('../models');

exports.getTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findAll({
      order: [['day', 'ASC'], ['time', 'ASC']],
    });
    res.json(timetable);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.createTimetable = async (req, res) => {
  const { day, subjectCode, time, facultyUsername } = req.body;
  try {
    // Validate if subject and faculty exist
    const subjectExists = await Subject.findOne({ where: { code: subjectCode } });
    if (!subjectExists) {
      return res.status(400).json({ message: 'Subject not found' });
    }
    const facultyExists = await Faculty.findOne({ where: { username: facultyUsername } });
     if (!facultyExists) {
      return res.status(400).json({ message: 'Faculty not found' });
    }

    const entry = await Timetable.create({ day, subjectCode, time, facultyUsername });
    res.status(201).json(entry);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteTimetable = async (req, res) => {
  try {
    const entry = await Timetable.findByPk(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Timetable entry not found' });
    }
    await entry.destroy();
    res.json({ message: 'Timetable entry removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
