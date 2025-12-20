const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getProfile,
  getSubjects,
  getTimetable,
  getResults,
  getFaculty,
  getNotices,
  getDashboardStats,
} = require('../controllers/studentController');

router.use(protect);

router.get('/dashboard', getDashboardStats);

router.get('/profile/:id', getProfile);
router.get('/subjects', getSubjects);
router.get('/timetable', getTimetable);
router.get('/results/:id', getResults);
router.get('/faculty', getFaculty);
router.get('/notices', getNotices);

module.exports = router;
