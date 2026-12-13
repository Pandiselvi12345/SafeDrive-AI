const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['drowsiness', 'phone', 'seatbelt', 'helmet', 'lane', 'accident', 'emotion'] },
  title: { type: String, required: true },
  description: { type: String },
  severity: { type: String, required: true, enum: ['low', 'medium', 'high', 'critical'] },
  status: { type: String, enum: ['active', 'acknowledged', 'resolved'], default: 'active' },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver' },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  confidence: { type: Number },
  imageUrl: { type: String },
  location: { type: String },
  acknowledgedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  acknowledgedAt: { type: Date },
  resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  resolvedAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
