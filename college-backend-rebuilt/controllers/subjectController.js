const { Subject } = require('../models');

exports.getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.findAll({ order: [['name', 'ASC']] });
    res.json(subjects);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.createSubject = async (req, res) => {
  const { name, code } = req.body;
  try {
    const subject = await Subject.create({ name, code });
    res.status(201).json(subject);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findByPk(req.params.id);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }
    await subject.destroy();
    res.json({ message: 'Subject removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
