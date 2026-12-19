const renderView = require('../utils/renderView');

// GET /search?q=arsenal - query parameter
exports.search = (req, res) => {
  const q = req.query.q;

  // q must exist and must not be empty
  if (typeof q !== 'string' || q.trim() === '') {
    return renderView(res, 'message.html', {
      title: 'Error 400',
      text: 'Query parameter "q" is required, e.g. /search?q=arsenal',
    }, 400);
  }

  renderView(res, 'search.html', { q: q.trim() });
};

// GET /item/:id - route parameter
exports.getItem = (req, res) => {
  renderView(res, 'item.html', { id: req.params.id });
};
