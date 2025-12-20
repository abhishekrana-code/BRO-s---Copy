const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getTimetable, createTimetable, deleteTimetable } = require('../controllers/timetableController');

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized. Admin only.' });
  }
  next();
};

router.get('/', protect, getTimetable);
router.post('/', protect, isAdmin, createTimetable);
router.delete('/:id', protect, isAdmin, deleteTimetable);

module.exports = router;
