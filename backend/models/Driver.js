const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true },
  email: { type: String },
  license: { type: String, required: true, unique: true },
  licenseExpiry: { type: Date },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  safetyScore: { type: Number, default: 100, min: 0, max: 100 },
  totalAlerts: { type: Number, default: 0 },
  status: { type: String, enum: ['active', 'inactive', 'on-leave'], default: 'active' },
  avatar: { type: String },
  joinedDate: { type: Date, default: Date.now },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Driver', driverSchema);
