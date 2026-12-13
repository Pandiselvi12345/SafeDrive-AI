const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  regNo: { type: String, required: true, unique: true, uppercase: true },
  type: { type: String, required: true, enum: ['Car', 'Truck', 'Bus', 'Van', 'Bike', 'Other'] },
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver' },
  status: { type: String, enum: ['active', 'inactive', 'maintenance'], default: 'active' },
  fuelLevel: { type: Number, default: 100, min: 0, max: 100 },
  mileage: { type: Number, default: 0 },
  lastService: { type: Date },
  insuranceExpiry: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
