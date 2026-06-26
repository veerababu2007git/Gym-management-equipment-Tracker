const mongoose = require('mongoose');

const MemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  membershipPlan: { type: String, required: true },
  joinDate: { type: Date, required: true },
  expiryDate: { type: Date, required: true },
  qrCode: { type: String }, // Data URL of the generated QR code
  status: { type: String, default: 'Active' }
});

module.exports = mongoose.model('Member', MemberSchema);
