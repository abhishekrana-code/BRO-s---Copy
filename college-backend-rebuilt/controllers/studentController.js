const {
  Student,
  Subject,
  Timetable,
  Result,
  Faculty,
  Notice,
} = require("../models");

exports.getProfile = async (req, res) => {
  const student = await Student.findByPk(req.params.id, {
    attributes: { exclude: ["password"] },
  });
  res.json(student);
};

exports.getSubjects = async (req, res) => {
  const subjects = await Subject.findAll();
  res.json(subjects);
};

exports.getTimetable = async (req, res) => {
  const timetable = await Timetable.findAll();
  res.json(timetable);
};

exports.getResults = async (req, res) => {
  const results = await Result.findAll({ where: { studentId: req.params.id } });
  res.json(results);
};

exports.getFaculty = async (req, res) => {
  const faculty = await Faculty.findAll({
    attributes: { exclude: ["password"] },
  });
  res.json(faculty);
};

exports.getNotices = async (req, res) => {
  const notices = await Notice.findAll({
    where: { role: ["student", "all"] },
  });
  res.json(notices);
};

exports.getDashboardStats = async (req, res) => {
  try {
    const { id: studentId } = req.user; // Get student ID from authenticated user

    // Count enrolled subjects (assuming subjects are tied to results or attendance for now)
    const enrolledSubjectsCount = await Result.count({
      distinct: true,
      col: 'subject',
      where: { studentId }
    });

    // Calculate attendance percentage
    const totalAttendanceRecords = await Attendance.count({ where: { studentId } });
    const presentAttendanceRecords = await Attendance.count({ where: { studentId, status: 'present' } });
    const attendancePercentage = totalAttendanceRecords > 0 ?
      (presentAttendanceRecords / totalAttendanceRecords) * 100 : 0;

    // Count results published
    const resultsPublishedCount = await Result.count({ where: { studentId } });

    // Count notices for student
    const noticesCount = await Notice.count({
      where: { role: ['all', 'student'] }
    });

    res.json({
      enrolledSubjects: enrolledSubjectsCount,
      attendancePercentage: attendancePercentage.toFixed(2),
      resultsPublished: resultsPublishedCount,
      notices: noticesCount
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
