// Unknown route: answer with JSON instead of the default HTML page.
exports.notFound = (req, res) => {
  res
    .status(404)
    .json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Last stop for any error that a route or middleware passes on
// (Express 5 also forwards errors thrown inside async handlers).
// eslint-disable-next-line no-unused-vars
exports.errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    message: err.message || "Something went wrong",
  });
};
