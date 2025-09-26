const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');
const permit = require('../middleware/role');

router.get('/', auth, permit('ADMIN'), userController.getUsers);
router.post('/', auth, permit('ADMIN'), userController.addUser);

module.exports = router;
