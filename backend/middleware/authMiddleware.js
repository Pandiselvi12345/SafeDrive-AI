const { verifyToken } = require('../config/jwt');
const { store } = require('../config/memoryStore');

exports.protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Not authorized, no token' });
    const decoded = verifyToken(token);
    const user = store.users.find(u => u._id === String(decoded.id));
    if (!user) return res.status(401).json({ message: 'User not found' });
    const { password, ...safe } = user;
    req.user = safe;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalid or expired' });
  }
};

exports.adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
  next();
};
