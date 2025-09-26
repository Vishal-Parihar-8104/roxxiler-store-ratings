const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const auth = require('../middleware/auth');
const permit = require('../middleware/role');

router.post('/', auth, permit('ADMIN'), storeController.addStore);
router.get('/', auth, storeController.getStores);

module.exports = router;
