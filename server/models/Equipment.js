const mongoose = require('mongoose');

const EquipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  purchaseDate: { type: Date, required: true },
  maintenanceDate: { type: Date, required: true },
  status: { type: String, default: 'Good' } // 'Good' or 'Needs Service'
});

module.exports = mongoose.model('Equipment', EquipmentSchema);
