const fs = require('fs/promises');
const path = require('path');

// Escape user input so it is shown as text and cannot inject HTML/JS (XSS protection).
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Read an HTML file from views/, replace {{name}} placeholders with escaped values, send it.
async function renderView(res, viewName, vars = {}, status = 200) {
  const filePath = path.join(__dirname, '..', 'views', viewName);
  const template = await fs.readFile(filePath, 'utf8');
  const html = template.replace(/\{\{(\w+)\}\}/g, (match, key) => escapeHtml(vars[key] ?? ''));
  res.status(status).type('html').send(html);
}

module.exports = renderView;
