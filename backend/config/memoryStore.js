const bcrypt = require('bcryptjs');

// In-memory store
const store = {
  users: [],
  drivers: [],
  vehicles: [],
  alerts: [],
  reports: [],
  idCounters: { users: 1, drivers: 1, vehicles: 1, alerts: 1, reports: 1 },
};

const newId = (col) => String(store.idCounters[col]++);

let seeded = false;

const seedAdmin = async () => {
  if (seeded) return;
  seeded = true;
  const hash = await bcrypt.hash('Admin@123', 10);
  store.users.push({
    _id: '1',
    name: 'Admin User',
    email: 'admin@safedrive.ai',
    password: hash,
    phone: '+91 9876543210',
    role: 'admin',
    isActive: true,
    createdAt: new Date(),
  });
  store.idCounters.users = 2;

  // Seed demo drivers
  const drivers = [
    { _id: '1', name: 'Ravi Kumar', phone: '+91 9876543210', email: 'ravi@example.com', license: 'TN1234567890', safetyScore: 72, totalAlerts: 8, status: 'active', vehicle: '1' },
    { _id: '2', name: 'Priya Singh', phone: '+91 9876543211', email: 'priya@example.com', license: 'TN2345678901', safetyScore: 88, totalAlerts: 3, status: 'active', vehicle: '2' },
    { _id: '3', name: 'Arjun Mehta', phone: '+91 9876543212', email: 'arjun@example.com', license: 'TN3456789012', safetyScore: 65, totalAlerts: 12, status: 'inactive', vehicle: null },
    { _id: '4', name: 'Sunita Rao', phone: '+91 9876543213', email: 'sunita@example.com', license: 'TN4567890123', safetyScore: 91, totalAlerts: 1, status: 'active', vehicle: '4' },
    { _id: '5', name: 'Kiran Patel', phone: '+91 9876543214', email: 'kiran@example.com', license: 'TN5678901234', safetyScore: 78, totalAlerts: 5, status: 'active', vehicle: '5' },
  ];
  store.drivers.push(...drivers);
  store.idCounters.drivers = 6;

  // Seed demo vehicles
  const vehicles = [
    { _id: '1', regNo: 'TN01AB1234', type: 'Truck', make: 'Tata', model: 'Prima', year: 2022, driver: '1', status: 'active', fuelLevel: 78, mileage: 45230 },
    { _id: '2', regNo: 'TN02CD5678', type: 'Bus', make: 'Ashok Leyland', model: 'Viking', year: 2021, driver: '2', status: 'active', fuelLevel: 45, mileage: 89120 },
    { _id: '3', regNo: 'TN03EF9012', type: 'Car', make: 'Maruti', model: 'Swift', year: 2023, driver: '3', status: 'maintenance', fuelLevel: 20, mileage: 12450 },
    { _id: '4', regNo: 'TN04GH3456', type: 'Van', make: 'Force', model: 'Traveller', year: 2020, driver: '4', status: 'active', fuelLevel: 92, mileage: 67890 },
    { _id: '5', regNo: 'TN05IJ7890', type: 'Truck', make: 'Mahindra', model: 'Blazo', year: 2022, driver: '5', status: 'inactive', fuelLevel: 55, mileage: 34560 },
  ];
  store.vehicles.push(...vehicles);
  store.idCounters.vehicles = 6;

  // Seed demo alerts
  const alerts = [
    { _id: '1', type: 'drowsiness', title: 'Drowsiness Detected', driver: '1', vehicle: '1', severity: 'critical', status: 'active', description: 'Driver showing signs of fatigue.', confidence: 0.92, createdAt: new Date() },
    { _id: '2', type: 'phone', title: 'Phone Usage Detected', driver: '2', vehicle: '2', severity: 'high', status: 'acknowledged', description: 'Driver using mobile phone while driving.', confidence: 0.87, createdAt: new Date(Date.now() - 900000) },
    { _id: '3', type: 'seatbelt', title: 'Seatbelt Not Worn', driver: '3', vehicle: '3', severity: 'medium', status: 'resolved', description: 'Driver not wearing seatbelt.', confidence: 0.95, createdAt: new Date(Date.now() - 1800000) },
    { _id: '4', type: 'accident', title: 'Accident Detected', driver: '4', vehicle: '4', severity: 'critical', status: 'active', description: 'Possible collision detected.', confidence: 0.88, createdAt: new Date(Date.now() - 3600000) },
    { _id: '5', type: 'drowsiness', title: 'Drowsiness Detected', driver: '5', vehicle: '5', severity: 'high', status: 'active', description: 'Driver eyes closing frequently.', confidence: 0.91, createdAt: new Date(Date.now() - 7200000) },
  ];
  store.alerts.push(...alerts);
  store.idCounters.alerts = 6;

  // Seed demo reports
  const reports = [
    { _id: '1', title: 'Weekly Safety Report', type: 'weekly', createdAt: new Date('2026-07-01'), status: 'ready', totalAlerts: 42, safetyScore: 84, totalDrivers: 5, startDate: new Date('2026-06-24'), endDate: new Date('2026-07-01'), generatedBy: '1' },
    { _id: '2', title: 'Monthly Driver Analysis', type: 'monthly', createdAt: new Date('2026-06-30'), status: 'ready', totalAlerts: 187, safetyScore: 79, totalDrivers: 5, startDate: new Date('2026-06-01'), endDate: new Date('2026-06-30'), generatedBy: '1' },
  ];
  store.reports.push(...reports);
  store.idCounters.reports = 3;

  console.log('✅ Demo data seeded successfully');
};

seedAdmin();

// Helper to populate driver/vehicle refs
const populateDriver = (driverId) => store.drivers.find(d => d._id === String(driverId)) || null;
const populateVehicle = (vehicleId) => store.vehicles.find(v => v._id === String(vehicleId)) || null;

module.exports = { store, newId, populateDriver, populateVehicle, seedAdmin };
