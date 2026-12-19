const express = require('express');
const searchController = require('../controllers/searchController');

const router = express.Router();

router.get('/search', searchController.search);
router.get('/item/:id', searchController.getItem);

module.exports = router;
