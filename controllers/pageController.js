const path = require('path');

const viewPath = (name) => path.join(__dirname, '..', 'views', name);

exports.getHome = (req, res) => {
  res.sendFile(viewPath('index.html'));
};

exports.getAbout = (req, res) => {
  res.sendFile(viewPath('about.html'));
};
