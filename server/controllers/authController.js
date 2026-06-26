const Admin = require('../models/Admin');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // In a real app we'd use bcrypt and JWT
    const searchEmail = email.toLowerCase();
    const admin = await Admin.findOne({ email: searchEmail });
    if (!admin) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    if (admin.password !== password) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    res.json({ message: 'Login successful', email: admin.email });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const searchEmail = email.toLowerCase();
    
    const existingAdmin = await Admin.findOne({ email: searchEmail });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const newAdmin = new Admin({ email: searchEmail, password });
    await newAdmin.save();

    res.status(201).json({ message: 'Registration successful', email: newAdmin.email });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
