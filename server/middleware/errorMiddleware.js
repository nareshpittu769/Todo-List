// --> MIDDLEWARE is just function it will execute in middle of "Request & Response"

// OVER RIDING THE "DEFAULT ERROR HANDLER MIDDLEWARE"
// for default error handler "err" will comes in first place as paramenters
const errorHandler = (err, req, res, next) => {
  // it is middleware right so, the error-status(res.status()),
  // we are "sending as response" in the Controler will come into this middleware "Express will catch autometically"
  const statusCode = res.statusCode ? res.statusCode : 500;

  res.status(statusCode);

  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

export { errorHandler };
