import asyncHandler from "express-async-handler";
import User from "../../models/userModel.js";
import { genarateToken } from "../../utils/genarateToken.js";
import jwt from "jsonwebtoken";

export const registerUser = asyncHandler(async function (req, res) {
  // we are using asynchandler here because we don't want to manually write try-catch, Async-Await And call next(err) block every time
  // soo by asyncHandler it will create own "try-catch" & error autometically pass it to express error handler middleware by "next(err)"
  // here "asyncHanlder" handles errors globally by "custom ErrorHandler middleware". without writing try and catch everytime.
  const {
    name,
    email,
    password,
    timeZone,
    notificationPreferences,
    accountabilityPartnerEmail,
  } = req.body;
  // console.log(req.body);  req.body is JS object

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("please fill all fields");  
    // here this error autometically catch by "express-async-handler" and pass it express error handler middleware.
    // See Above for the function we use "async" So it autometically retuns promise. So we must use try-catch & Async-await.
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("user already exists");
  }

  const user = await User.create({
    name,
    email,
    password,
    notificationPreferences,
    accountabilityPartnerEmail,
    timeZone,
  });

  res.status(201).json({
    success: true,
    message: "Registration success",
  });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const { accessToken, refreshToken } = await genarateToken(user._id);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 3 * 24 * 60 * 60 * 1000,  // Browser keeps the cookie 3days only, Even the refresh token valid till 7 days.
  });

  res.json({
    success: true,
    message: "login success",
    accessToken,
    user: {
      id: user._id,
      name: user.name,
    },
  });
});

export const logoutUser = asyncHandler(async (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: false,
  });

  res.json({
    success: true,
    message: "user logged out successfully",
  });
});

export const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;

  if (!token) {
    return res.status(401).json({
      message: "No refresh token found",
    });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err)
      return res.status(403).json({
        message: "Invalid refresh Token",
      });

      return user
  });
  // console.log(decoded);

  const user = await User.findOne({ _id: decoded.id });

  const accessToken = jwt.sign({ id: decoded.id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });

  res.json({
    accessToken,
    user,
    message: "token refreshed successfully..",
  });
});
