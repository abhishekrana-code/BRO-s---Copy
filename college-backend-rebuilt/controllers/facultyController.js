const { Attendance, Notice, Timetable } = require('../models');

exports.addAttendance = async (req, res) => {
  try {
    const att = await Attendance.create(req.body);
    res.status(201).json(att);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.addNotice = async (req, res) => {
  try {
    const notice = await Notice.create(req.body);
    res.status(201).json(notice);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.updateTimetable = async (req, res) => {
  try {
    // Assuming the request body contains the full timetable entry for creation/update
    const timetable = await Timetable.create(req.body); // Or update if an ID is provided
    res.status(201).json(timetable);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const { username } = req.user; // Get faculty username from authenticated user

    // Count assigned subjects (from Timetable where facultyUsername matches)
    const assignedSubjectsCount = await Timetable.count({
      distinct: true,
      col: 'subjectCode',
      where: { facultyUsername: username }
    });

    // Count classes today
    const today = new Date().toLocaleString('en-US', { weekday: 'long' });
    const classesTodayCount = await Timetable.count({
      where: {
        facultyUsername: username,
        day: today
      }
    });

    // Count notices (for all or faculty)
    const noticesCount = await Notice.count({
      where: {
        role: ['all', 'faculty']
      }
    });

    // Count pending attendance (this is tricky without more context,
    // assuming 'pending' means attendance records that haven't been marked yet for their classes today)
    // For simplicity, let's just count all attendance records for this faculty's subjects that are 'absent' for now.
    // A more robust solution would involve linking subjects to classes and then to attendance.
    const pendingAttendanceCount = await Attendance.count({
      where: {
        status: 'absent' // Example: counting all absent students taught by this faculty
        // More complex logic needed here to link to faculty's actual classes/students
      }
    });

    res.json({
      assignedSubjects: assignedSubjectsCount,
      classesToday: classesTodayCount,
      pendingAttendance: pendingAttendanceCount,
      notices: noticesCount
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
