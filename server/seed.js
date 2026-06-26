require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const connectDB = require('./config/db');

const seedAdmin = async () => {
  await connectDB();
  
  try {
    const existingAdmin = await Admin.findOne({ email: 'admin@gym.com' });
    if (!existingAdmin) {
      await Admin.create({
        email: 'admin@gym.com',
        password: 'admin' // In a real app, hash this!
      });
      console.log('Seed: Admin user created (admin@gym.com / admin)');
    } else {
      console.log('Seed: Admin already exists.');
    }
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedAdmin();
