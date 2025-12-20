const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getStudents,
  createStudent,
  deleteStudent,
  getFaculties,
  createFaculty,
  deleteFaculty,
  createSubject,
  createTimetable,
  createNotice,
  createAdmin,
  getDashboardStats,
} = require('../controllers/adminController');

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized. Admin only.' });
  }
  next();
};

router.use(protect, isAdmin);

router.get('/dashboard', getDashboardStats);

router.get('/students', getStudents);
router.post('/students', createStudent);
router.delete('/students/:id', deleteStudent);

router.get('/faculty', getFaculties);
router.post('/faculty', createFaculty);
router.delete('/faculty/:id', deleteFaculty);

router.post('/subjects', createSubject);
router.post('/timetable', createTimetable);
router.post('/notices', createNotice);
router.post('/admins', createAdmin);

module.exports = router;
