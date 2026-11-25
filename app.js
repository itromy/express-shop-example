const express = require('express');
const bodyParser = require('body-parser');
const rootDir = require('./utils/rootDir');
const path = require('node:path');
const app = express();

const adminRoutes = require('./routes/adminRoutes');
const startRoute = require('./routes/startRoute');
//const shopRoutes = require('./routes/shop');

app.use(bodyParser.urlencoded({extended: false}));

app.use(express.static(path.join(rootDir, 'public')));

app.use('/admin', adminRoutes);
app.use(startRoute);
//app.use(shopRoutes);

app.use('/', (req, res) => {
  res.sendFile(path.join(rootDir, 'views', '404.html'));
});

app.listen(3000);