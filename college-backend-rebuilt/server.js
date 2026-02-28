require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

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
