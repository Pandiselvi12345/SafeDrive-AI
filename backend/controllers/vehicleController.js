const { store, newId, populateDriver, populateVehicle } = require('../config/memoryStore');

const withRefs = (vehicle) => ({
  ...vehicle,
  driver: vehicle.driver ? populateDriver(vehicle.driver) : null,
});

exports.getAll = async (req, res) => {
  try {
    const { search, status } = req.query;
    let list = store.vehicles.map(withRefs);
    if (status) list = list.filter(v => v.status === status);
    if (search) list = list.filter(v =>
      v.regNo?.toLowerCase().includes(search.toLowerCase()) ||
      v.make?.toLowerCase().includes(search.toLowerCase()) ||
      v.driver?.name?.toLowerCase().includes(search.toLowerCase())
    );
    res.json({ vehicles: list, total: list.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  const vehicle = store.vehicles.find(v => v._id === req.params.id);
  if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
  res.json(withRefs(vehicle));
};

exports.create = async (req, res) => {
  try {
    const exists = store.vehicles.find(v => v.regNo === req.body.regNo?.toUpperCase());
    if (exists) return res.status(400).json({ message: 'Registration number already exists' });
    const vehicle = { _id: newId('vehicles'), ...req.body, regNo: req.body.regNo?.toUpperCase(), fuelLevel: 100, mileage: 0, createdAt: new Date() };
    store.vehicles.push(vehicle);
    res.status(201).json({ message: 'Vehicle created', vehicle });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  const idx = store.vehicles.findIndex(v => v._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Vehicle not found' });
  store.vehicles[idx] = { ...store.vehicles[idx], ...req.body };
  res.json({ message: 'Vehicle updated', vehicle: withRefs(store.vehicles[idx]) });
};

exports.remove = async (req, res) => {
  const idx = store.vehicles.findIndex(v => v._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Vehicle not found' });
  store.vehicles.splice(idx, 1);
  res.json({ message: 'Vehicle deleted' });
};
