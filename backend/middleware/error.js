const ErrorHandler = require("../utils/ErrorHandler");

///////////////////////////////////////
module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";

  //wrong MongoDB-ID
  if (err.name === "CastError") {
    const message = `Resources not found with this id..invalid ${err.path}`;
    err = new ErrorHandler(message, 400);
  }

  //Duplicate key error
  if (err.code === "11000") {
    const message = `Duplicate Key ${Object.keys(err.keyValue)} Entered`;
    err = new ErrorHandler(message, 400);
  }

  //wrong jwt error
  if (err.name === "JsonWebTokenError") {
    const message = `Your url is invalid please try again`;
    err = new ErrorHandler(message, 400);
  }

  //token expired
  if (err.name === "TokenExpiredError") {
    const message = `Your url is Expired please try again`;
    err = new ErrorHandler(message, 400);
  }

  //RESPONSE
  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};
