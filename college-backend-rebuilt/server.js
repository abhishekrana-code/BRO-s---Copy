const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/student', require('./routes/student'));
app.use('/api/faculty', require('./routes/faculty'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/notices', require('./routes/notice'));
app.use('/api/results', require('./routes/result'));
app.use('/api/subjects', require('./routes/subject'));
app.use('/api/timetables', require('./routes/timetable'));

// --- TEMPORARY DEBUG ROUTE ---
const { Admin } = require('./models');
const bcrypt = require('bcryptjs');
app.get('/api/fix-admin', async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash('admin', 10);
    const [admin, created] = await Admin.findOrCreate({
      where: { username: 'admin' },
      defaults: { password: hashedPassword }
    });

    if (!created) {
      admin.password = hashedPassword;
      await admin.save();
      res.send('Admin user updated. Password is: admin');
    } else {
      res.send('Admin user created. Password is: admin');
    }
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});
// -----------------------------

app.get('/', (req, res) => {
  res.send('Backend server is running');
});

const PORT = process.env.PORT || 5000;

const { syncDb } = require('./models');
const seedAdmin = require('./seed');

sequelize.authenticate()
  .then(() => {
    console.log('Database connected...');
    syncDb().then(() => {
      seedAdmin();
    });
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  })
  .catch(err => {
    console.log('Error: ' + err);
  });
