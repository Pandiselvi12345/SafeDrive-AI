const express = require('express');
const router = express.Router();
const { getAll, getById, create, acknowledge, resolve, remove, getStats } = require('../controllers/alertController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/stats', getStats);
router.get('/', getAll);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id/acknowledge', acknowledge);
router.put('/:id/resolve', resolve);
router.delete('/:id', remove);

module.exports = router;
