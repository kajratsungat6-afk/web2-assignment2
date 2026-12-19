const express = require('express');
const pageController = require('../controllers/pageController');

const router = express.Router();

router.get('/', pageController.getHome);
router.get('/about', pageController.getAbout);

module.exports = router;
