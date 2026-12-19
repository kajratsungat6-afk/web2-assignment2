const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);                                            
app.use(express.static(path.join(__dirname, 'public')));      
app.use(express.urlencoded({ extended: true }));              


app.use('/', pageRoutes);
app.use('/', contactRoutes);
app.use('/', searchRoutes);


app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});


app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('500 - Internal Server Error');
});

app.listen(PORT, () => {
  console.log(`Premier Pulse is running at http://localhost:${PORT}`);
});
