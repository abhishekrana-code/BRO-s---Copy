const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { addAttendance, addNotice, updateTimetable, getDashboardStats } = require('../controllers/facultyController');

const isFaculty = (req, res, next) => {
  if (req.user.role !== 'faculty') {
    return res.status(403).json({ message: 'Not authorized. Faculty only.' });
  }
  next();
};

router.use(protect, isFaculty);

router.get('/dashboard', getDashboardStats);

router.post('/attendance', addAttendance);
router.post('/notices', addNotice);
router.post('/timetable', updateTimetable);

module.exports = router;
