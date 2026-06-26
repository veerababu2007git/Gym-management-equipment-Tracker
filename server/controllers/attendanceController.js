const Attendance = require('../models/Attendance');
const Member = require('../models/Member');

exports.getAttendance = async (req, res) => {
  try {
    const records = await Attendance.find().sort({ checkInDate: -1, checkInTime: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addAttendance = async (req, res) => {
  try {
    const { memberId } = req.body;
    
    // Simulate check-in using memberId (which represents scanning the QR code)
    const member = await Member.findById(memberId);
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    const now = new Date();
    const newRecord = new Attendance({
      memberId: member._id,
      memberName: member.name,
      checkInDate: now,
      checkInTime: now.toLocaleTimeString()
    });

    const savedRecord = await newRecord.save();
    res.status(201).json(savedRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
