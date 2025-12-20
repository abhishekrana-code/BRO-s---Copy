const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getAttendance, submitAttendance } = require('../controllers/attendanceController');

const isFaculty = (req, res, next) => {
  if (req.user.role !== 'faculty') {
    return res.status(403).json({ message: 'Not authorized. Faculty only.' });
  }
  next();
};

router.use(protect, isFaculty);

router.get('/', getAttendance);
router.post('/', submitAttendance);

module.exports = router;
