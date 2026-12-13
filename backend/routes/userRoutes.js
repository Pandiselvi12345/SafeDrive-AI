const express = require('express');
const router = express.Router();
const { getAll, getById, update, remove } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/', adminOnly, getAll);
router.get('/:id', getById);
router.put('/:id', update);
router.delete('/:id', adminOnly, remove);

module.exports = router;
