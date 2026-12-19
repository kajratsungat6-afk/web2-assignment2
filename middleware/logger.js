// Custom middleware: log HTTP method + URL of every request.
function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next(); // pass control to the next middleware / route
}

module.exports = logger;
