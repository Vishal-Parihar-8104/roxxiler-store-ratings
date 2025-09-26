const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const auth = require('../middleware/auth');
const permit = require('../middleware/role');

router.post('/', auth, permit('USER'), ratingController.submitRating);

module.exports = router;
