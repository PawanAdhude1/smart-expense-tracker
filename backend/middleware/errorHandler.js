
// ============================================================
// notFound: catches requests to URLs that match NO route.
// Must be registered AFTER all real routes in server.js.
// ============================================================
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

// ============================================================
// errorHandler: the central place where ALL errors become JSON.
// Express recognizes four parameters as error middleware.
// ============================================================
const errorHandler = (err, req, res, next) => {
  // Log the error for the developer
  console.error('ERROR:', err.message);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Something went wrong on the server',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = { notFound, errorHandler };
