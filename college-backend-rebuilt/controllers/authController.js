const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Admin, Faculty, Student } = require('../models');

exports.login = async (req, res) => {
  const { username, password, role } = req.body;

  let user;

  if (role === 'admin') user = await Admin.findOne({ where: { username } });
  if (role === 'faculty') user = await Faculty.findOne({ where: { username } });
  if (role === 'student') user = await Student.findOne({ where: { username } });

  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { id: user.id, role, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  res.json({
    token,
    role,
    studentId: role === 'student' ? user.id : null,
  });
};
