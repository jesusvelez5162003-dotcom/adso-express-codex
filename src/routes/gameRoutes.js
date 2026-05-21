const express = require('express');
const gameController = require('../controllers/gameController');

const router = express.Router();

router.get('/', gameController.getGameInfo);
router.get('/gallery', gameController.getGallery);
router.get('/platforms', gameController.getPlatforms);
router.get('/early-access', gameController.getEarlyAccess);

module.exports = router;
