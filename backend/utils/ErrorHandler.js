// backend/utils/errorHandler.js

function ErrorHandler(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;

  // Optional: capture stack trace like in class-based version
  Error.captureStackTrace(error, ErrorHandler);

  return error;
}

module.exports = ErrorHandler;
