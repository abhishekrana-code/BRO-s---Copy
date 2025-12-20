const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getAllSubjects, createSubject, deleteSubject } = require('../controllers/subjectController');

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized. Admin only.' });
  }
  next();
};

router.get('/', protect, getAllSubjects);
router.post('/', protect, isAdmin, createSubject);
router.delete('/:id', protect, isAdmin, deleteSubject);

module.exports = router;
