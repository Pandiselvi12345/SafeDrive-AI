const bcrypt = require('bcryptjs');
const { generateToken } = require('../config/jwt');
const { store, newId } = require('../config/memoryStore');

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    if (store.users.find(u => u.email === email)) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    const hash = await bcrypt.hash(password, 12);
    const user = { _id: newId('users'), name, email, password: hash, phone, role: role || 'admin', isActive: true, createdAt: new Date() };
    store.users.push(user);
    const token = generateToken(user._id);
    res.status(201).json({ message: 'Registration successful', token, user: { _id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const user = store.users.find(u => u.email === email);
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid email or password' });
    const token = generateToken(user._id);
    res.json({ message: 'Login successful', token, user: { _id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProfile = async (req, res) => {
  const user = store.users.find(u => u._id === req.user._id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { password, ...safe } = user;
  res.json(safe);
};

exports.updateProfile = async (req, res) => {
  const idx = store.users.findIndex(u => u._id === req.user._id);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  store.users[idx] = { ...store.users[idx], ...req.body };
  const { password, ...safe } = store.users[idx];
  res.json({ message: 'Profile updated', user: safe });
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = store.users.find(u => u._id === req.user._id);
    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) return res.status(400).json({ message: 'Current password is incorrect' });
    user.password = await bcrypt.hash(newPassword, 12);
    res.json({ message: 'Password changed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
