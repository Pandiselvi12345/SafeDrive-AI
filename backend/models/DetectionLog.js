const mongoose = require('mongoose');

const detectionLogSchema = new mongoose.Schema({
  type: { type: String, required: true },
  confidence: { type: Number },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver' },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  imageUrl: { type: String },
  processed: { type: Boolean, default: false },
  alertCreated: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('DetectionLog', detectionLogSchema);
