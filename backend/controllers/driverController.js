const { store, newId, populateDriver, populateVehicle } = require('../config/memoryStore');

const withRefs = (driver) => ({
  ...driver,
  vehicle: driver.vehicle ? populateVehicle(driver.vehicle) : null,
});

exports.getAll = async (req, res) => {
  try {
    const { search, status } = req.query;
    let list = store.drivers.map(withRefs);
    if (status) list = list.filter(d => d.status === status);
    if (search) list = list.filter(d =>
      d.name?.toLowerCase().includes(search.toLowerCase()) ||
      d.license?.toLowerCase().includes(search.toLowerCase()) ||
      d.phone?.includes(search)
    );
    res.json({ drivers: list, total: list.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  const driver = store.drivers.find(d => d._id === req.params.id);
  if (!driver) return res.status(404).json({ message: 'Driver not found' });
  res.json(withRefs(driver));
};

exports.create = async (req, res) => {
  try {
    const driver = { _id: newId('drivers'), ...req.body, safetyScore: 100, totalAlerts: 0, createdAt: new Date() };
    store.drivers.push(driver);
    res.status(201).json({ message: 'Driver created', driver });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  const idx = store.drivers.findIndex(d => d._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Driver not found' });
  store.drivers[idx] = { ...store.drivers[idx], ...req.body };
  res.json({ message: 'Driver updated', driver: withRefs(store.drivers[idx]) });
};

exports.remove = async (req, res) => {
  const idx = store.drivers.findIndex(d => d._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Driver not found' });
  store.drivers.splice(idx, 1);
  res.json({ message: 'Driver deleted' });
};

exports.getStats = async (req, res) => {
  const total = store.drivers.length;
  const active = store.drivers.filter(d => d.status === 'active').length;
  const inactive = store.drivers.filter(d => d.status === 'inactive').length;
  const avg = store.drivers.reduce((s, d) => s + (d.safetyScore || 0), 0) / (total || 1);
  res.json({ total, active, inactive, avgScore: avg.toFixed(1) });
};
