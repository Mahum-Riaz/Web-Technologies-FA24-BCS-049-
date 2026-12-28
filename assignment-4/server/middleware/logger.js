// Custom middleware: logs every incoming HTTP request.
module.exports = (req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.originalUrl}`);
  next();
};
