const express = require('express');
const path = require('node:path');
const rootDir = require('../utils/rootDir');

const router = express.Router();

// GET /admin/add-product
router.get('/add-product', (req, res, next) => {
  res.sendFile(path.join(rootDir, 'views', 'admin', 'add-product.html'));
});

// POST /admin/add-product
router.post('/add-product', (req, res, next) => {
  console.log(req.body);
  res.redirect('/admin/add-product');
});

module.exports = router;
