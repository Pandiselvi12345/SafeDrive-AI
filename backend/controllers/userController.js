const { store } = require('../config/memoryStore');

exports.getAll = async (req, res) => {
  try {
    const users = store.users.map(({ password, ...u }) => u).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  const user = store.users.find(u => u._id === req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { password, ...safe } = user;
  res.json(safe);
};

exports.update = async (req, res) => {
  const idx = store.users.findIndex(u => u._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  store.users[idx] = { ...store.users[idx], ...req.body };
  const { password, ...safe } = store.users[idx];
  res.json({ message: 'User updated', user: safe });
};

exports.remove = async (req, res) => {
  const idx = store.users.findIndex(u => u._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  store.users.splice(idx, 1);
  res.json({ message: 'User deleted' });
};
