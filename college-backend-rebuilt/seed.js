const bcrypt = require('bcryptjs');
const { Admin } = require('./models');

const seedAdmin = async () => {
  try {
    const adminExists = await Admin.findOne({ where: { username: 'admin' } });

    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin', 10);
      await Admin.create({
        username: 'admin',
        name: 'System Admin', // Added required name field
        password: hashedPassword,
      });
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }
  } catch (error) {
    console.error('Error seeding admin user:', error);
  }
};

module.exports = seedAdmin;
