const { store, newId, populateDriver, populateVehicle } = require('../config/memoryStore');

const withRefs = (alert) => ({
  ...alert,
  driver: alert.driver ? populateDriver(alert.driver) : null,
  vehicle: alert.vehicle ? populateVehicle(alert.vehicle) : null,
});

exports.getAll = async (req, res) => {
  try {
    const { status, severity } = req.query;
    let list = [...store.alerts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (status) list = list.filter(a => a.status === status);
    if (severity) list = list.filter(a => a.severity === severity);
    res.json({ alerts: list.map(withRefs), total: list.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  const alert = store.alerts.find(a => a._id === req.params.id);
  if (!alert) return res.status(404).json({ message: 'Alert not found' });
  res.json(withRefs(alert));
};

exports.create = async (req, res) => {
  try {
    const alert = { _id: newId('alerts'), ...req.body, status: 'active', createdAt: new Date() };
    store.alerts.push(alert);
    if (alert.driver) {
      const driver = store.drivers.find(d => d._id === String(alert.driver));
      if (driver) driver.totalAlerts = (driver.totalAlerts || 0) + 1;
    }
    res.status(201).json({ message: 'Alert created', alert });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.acknowledge = async (req, res) => {
  const alert = store.alerts.find(a => a._id === req.params.id);
  if (!alert) return res.status(404).json({ message: 'Alert not found' });
  alert.status = 'acknowledged';
  alert.acknowledgedAt = new Date();
  res.json({ message: 'Alert acknowledged', alert: withRefs(alert) });
};

exports.resolve = async (req, res) => {
  const alert = store.alerts.find(a => a._id === req.params.id);
  if (!alert) return res.status(404).json({ message: 'Alert not found' });
  alert.status = 'resolved';
  alert.resolvedAt = new Date();
  res.json({ message: 'Alert resolved', alert: withRefs(alert) });
};

exports.remove = async (req, res) => {
  const idx = store.alerts.findIndex(a => a._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Alert not found' });
  store.alerts.splice(idx, 1);
  res.json({ message: 'Alert deleted' });
};

exports.getStats = async (req, res) => {
  const total = store.alerts.length;
  const active = store.alerts.filter(a => a.status === 'active').length;
  const critical = store.alerts.filter(a => a.severity === 'critical' && a.status === 'active').length;
  const resolved = store.alerts.filter(a => a.status === 'resolved').length;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const todayCount = store.alerts.filter(a => new Date(a.createdAt) >= today).length;
  res.json({ total, active, critical, resolved, today: todayCount });
};
