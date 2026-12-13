const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['weekly', 'monthly', 'quarterly', 'incident', 'custom'], required: true },
  status: { type: String, enum: ['generating', 'ready', 'failed'], default: 'generating' },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  totalAlerts: { type: Number, default: 0 },
  safetyScore: { type: Number, default: 0 },
  totalDrivers: { type: Number, default: 0 },
  fileUrl: { type: String },
  generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
