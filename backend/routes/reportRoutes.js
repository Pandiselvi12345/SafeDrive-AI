const express = require('express');
const router = express.Router();
const { getAll, generate, getById, download, remove } = require('../controllers/reportController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/', getAll);
router.post('/generate', generate);
router.get('/:id/download', download);
router.get('/:id', getById);
router.delete('/:id', remove);

module.exports = router;
