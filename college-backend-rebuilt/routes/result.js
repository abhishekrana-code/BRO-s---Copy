const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getStudentResults, addResult } = require('../controllers/resultController');

const isFaculty = (req, res, next) => {
  if (req.user.role !== 'faculty') {
    return res.status(403).json({ message: 'Not authorized. Faculty only.' });
  }
  next();
};

router.get('/', protect, getStudentResults);
router.post('/', protect, isFaculty, addResult);

module.exports = router;
