const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  memberName: { type: String, required: true },
  checkInDate: { type: Date, required: true },
  checkInTime: { type: String, required: true }
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
