const mongoose = require('mongoose');

const ClassSchema = new mongoose.Schema({
  className: { type: String, required: true },
  trainer: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  maxMembers: { type: Number, required: true },
  enrolledMembers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Member' }]
});

module.exports = mongoose.model('Class', ClassSchema);
