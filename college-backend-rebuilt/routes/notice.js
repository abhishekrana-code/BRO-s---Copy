const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getAllNotices, createNotice, deleteNotice } = require('../controllers/noticeController');

const isAdminOrFaculty = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.role !== 'faculty') {
    return res.status(403).json({ message: 'Not authorized. Admin or Faculty only.' });
  }
  next();
};

router.get('/', getAllNotices);
router.post('/', protect, isAdminOrFaculty, createNotice);
router.delete('/:id', protect, isAdminOrFaculty, deleteNotice);

module.exports = router;
