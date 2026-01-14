import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";

const authCheck = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.status(401).json({
      success: false,
      message: "No token provided",
    });
  }

  // get token only, remove Bearer
  const token = authHeader.split(" ")[1];

  try {
    //verify token and decode
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach user info to user
    req.user = { id: decoded.id };

    // Middle ware verifies the token and attach the user with ID so, later controller fetch user from DB
    next(); // continue to next controller
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token is expired",
      });
    } // if "TokenExpiredError" catch it and return new res, Else any other error pass to ErrorHandler middleware with "next(error)"
    next(error);
  }
});

export default authCheck;
