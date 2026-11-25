const express = require('express');
const path = require('node:path');
const rootDir = require('../utils/rootDir');

const router = express.Router();

// GET / – Startseite
router.get('/', (req, res, next) => {
  res.sendFile(path.join(rootDir, 'views', 'start.html'));
});

module.exports = router;
