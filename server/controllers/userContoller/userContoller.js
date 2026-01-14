import asyncHandler from "express-async-handler";
import User from "../../models/userModel.js";
import bcrypt from "bcrypt";
import Otp from "../../models/otpModel.js";
import { sentMail } from "../../utils/sendMail.js";
import PasswordResetToken from "../../models/passwordResetSchema.js";
import crypto from "crypto";
import tokenModel from "../../models/tokenModel.js";
import isEqual from "lodash/isEqual.js";

export const getProfile = asyncHandler(async (req, res) => {
  // console.log(req.headers);
  const user = await User.findById(req.user.id).select("-password -role"); // -password means without password field in user instance

  // Schema --> defines structure
  // Model({query})  --> created from schema gives you find(), create(), findOne() etc It's like ToolBox to Work on DB
  // Query  --> returnd by model methods -> allows chaining select(), sort(), limit() etc
  // Document --> Actual row from mongoDB, has : save(), remove(),matchPassword(), validate etc

  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  res.json({
    success: true,
    user,
  });
});

export const requestPasswordReset = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid User email",
    });
  }

  // delete old reset tokens
  await PasswordResetToken.deleteMany({
    userId: user._id,
  });

  const rawToken = crypto.randomBytes(32).toString("hex");

  const hashedToken = await crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  await PasswordResetToken.create({
    userId: user._id,
    token: hashedToken,
    expiresAt: Date.now() + 15 * 60 * 1000,
  });

  const resetLink = `${process.env.FRONTEND_DOMAIN}/reset-password?token=${rawToken}`;
  // Here we are sending link right so Front-end Must have the Route "/reset-password"
  // That ROute must render the <ResetPassword/> Component.
  // --> Read the token from the URL
  // --> Show new Password + confirm password fields & Call backend "/password/reset" API

  await sentMail(
    user.email,
    "ListX - Reset Your Password",
    `
    <h2>Password Reset</h2>
    <h3> Hi, ${user.email}, </h3>
    <p> You recently requested a password reset for your ListX account.</p>
    <p> To reset your password please click the link below .</p>
    <a href="${resetLink}"> click here to Reset Password </a>

    <p> Note: This link will expires in 15min for security reasons.</p>

    `
  );

  return res.json({
    success: true,
    token: rawToken,
    message: "Password reset link sent!!!",
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;

  const hashedToken = await crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const record = await PasswordResetToken.findOne({
    token: hashedToken,
    expiresAt: { $gt: Date.now() },
  });

  if (!record) {
    return res.status(400).json({
      success: false,
      message: "Token is Invalid or Expired",
    });
  }

  const user = await User.findById(record.userId);

  const lastFivePasswords = user.passwordHistory.slice(-5); // from the last 5 objects it will give
  //[2, 3, 5, 7, 11, 13, 17];
  // -3 --> gives 11, 13, 17 ( array index always moves from left to right.)

  for (const item of lastFivePasswords) {
    const Reused = await bcrypt.compare(newPassword, item.password);
    if (Reused) {
      return res.status(400).json({
        success: false,
        message: "You cannot reuse your last 5 passwords",
      });
    }
  }

  // save current password in history
  user.passwordHistory.push({
    password: user.password,
    changedAt: new Date(),
  });

  // save only last 5 passwords.
  if (user.passwordHistory.length > 5) {
    user.passwordHistory = user.passwordHistory.slice(-5);
  }

  if (await bcrypt.compare(newPassword, user.password)) {
    return res.status(400).json({
      success: false,
      message: "newPassword must not equal to the currentPassword",
    });
  }
  await PasswordResetToken.findByIdAndDelete(record._id);

  user.password = newPassword; // dont hash here agin.

  await user.save();

  await PasswordResetToken.deleteMany({
    userId: user._id,
  });

  return res.json({
    success: true,
    message: "Password reset Successfully...",
  });
});

export const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Both passwords are required",
    });
  }

  const user = await User.findById(req.user.id);
  const isMatch = await bcrypt.compare(currentPassword, user.password);
  // bycrypt compare funtion compares the hash password

  if (!isMatch) {
    return res.status(400).json({ message: "Old password not matched" });
  }

  const lastFivePasswords = user.passwordHistory.slice(-5); // from the last 5 objects it will give
  //[2, 3, 5, 7, 11, 13, 17];
  // -3 --> gives 11, 13, 17 ( array index always moves from left to right.)

  for (const item of lastFivePasswords) {
    const Reused = await bcrypt.compare(newPassword, item.password);
    if (Reused) {
      return res.status(400).json({
        success: false,
        message: "You cannot reuse your last 5 passwords",
      });
    }
  }

  // save current password in history
  user.passwordHistory.push({
    password: user.password,
    changedAt: new Date(),
  });

  // save only last 5 passwords.
  if (user.passwordHistory.length > 5) {
    user.passwordHistory = user.passwordHistory.slice(-5);
  }

  if (await bcrypt.compare(newPassword, user.password)) {
    return res.status(400).json({
      success: false,
      message: "newPassword must not equal to the currentPassword",
    });
  }

  user.password = newPassword;
  // Dont hash again here because we already hashing "before save pre hook" we are using in schema.
  // If you hash here it will get hashed by two times.
  await user.save();

  res.status(200).json({
    success: true,
    message: "Password updated successfully.",
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User not found!",
    });
  }

  const allowFields = [
    "name",
    "email",
    "timeZone",
    "notificationPreferences",
    "accountabilityPartnerEmail",
  ];

  const changedFields = [];

  allowFields.forEach((field) => {
    if (!Object.prototype.hasOwnProperty.call(req.body, field)) return;

    const newValue = req.body[field];
    const oldValue = user[field]; // mongooese sub document
    // old value may look same but it has prototypes, getters, setters, prototype chain etc
    // So if we use JSON.stringfy + JSON.Parse it will removes functions, prototypes, setters etc gives only plain objects.
    // now it is equal front end {email:true} and backend {email:true} now lodash compares correctly

    const isChanged =
      typeof newValue === "object" && newValue !== null
        ? !isEqual(
            JSON.parse(JSON.stringify(newValue)),
            JSON.parse(JSON.stringify(oldValue))
          )
        : !Object.is(newValue, oldValue);

    if (isChanged) {
      changedFields.push(field);
    }
  });

  if (changedFields.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Modify the values & click update",
    });
  }

  changedFields.forEach((field) => {
    user[field] = req.body[field];
  });

  if (changedFields.includes("email")) {
    user.emailVerified = false;
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: "profile updated successfully",
  });
});

export const requestVerifyEmail = asyncHandler(async (req, res) => {
  const { id } = req.user;

  const user = await User.findById(id);

  const rawToken = crypto.randomBytes(32).toString("hex");

  const hashedToken = await crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  // delete old verify tokens
  await tokenModel.deleteMany({
    userId: user._id,
  });

  await tokenModel.create({
    userId: user._id,
    token: hashedToken,
    expiresAt: Date.now() + 5 * 60 * 1000,
  });

  const resetLink = `${process.env.FRONTEND_DOMAIN}/verify-email?token=${rawToken}`;
  // Here we are sending link right so Front-end Must have the Route "/verify-email"
  // That ROute must render the <verify-email/> Component.
  // --> Read the token from the URL

  await sentMail(
    user.email,
    "ListX - Verify Your Email",
    `
    <h2> Verify Your Email</h2>
    <h3> Hi, ${user.email}, </h3>
    <p> You recently requested to verify email for your ListX account.</p>
    <p> To verify your email please click the link below .</p>
    <a href="${resetLink}"> click here to verify Email </a>

    <quote> Note: This link will expires in 5min for security reasons.</quote>

    `
  );

  return res.json({
    success: true,
    token: rawToken,
    message: "Email Verification link sent!!!",
  });
});

export const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.query;

  const hashedToken = await crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const record = await tokenModel.findOne({
    token: hashedToken,
    expiresAt: {
      $gt: Date.now(),
    },
  });

  if (!record) {
    return res.status(400).json({
      success: false,
      message: "Token is Invalid or Expired",
    });
  }

  const user = await User.findById(record.userId);

  await tokenModel.deleteMany({
    userId: user._id,
  });

  user.emailVerified = true;
  await user.save();

  return res.status(200).json({
    success: false,
    message: "Email verified Successfully",
  });
});

// export const requestPasswordChangeOtp = async (req, res) => {
//   const { password: oldPassword } = req.body;

//   const user = await User.findById(req.user.id);
//   const isMatch = await bcrypt.compare(oldPassword, user.password);
//   if (!isMatch) {
//     return res.status(400).json({ message: "Old password not matched" });
//   }

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();

//   await Otp.create({
//     userId: req.user.id,
//     otp,
//     type: "password_change",
//     expiresAt: Date.now() + 10 * 60 * 1000, //minutes * sec * millisec
//   });

//   const link = `${process.env.FRONTEND_DOMAIN}/change-password?otp=${otp}`;

//   await sentMail(
//     user.email,
//     "PASSWORD UPDATE OTP",
//     `
//     <p>Your otp for password update is <b>${otp}</b></p>
//     <p>Click the link below to change password...</p>
//     <a href="${link}" target="_blank">Change password</a>
//     `
//   );

//   res.json({
//     success: true,
//     message: "Otp sent to your email successfully",
//     link,
//   });
// };

// export const verifyPassowrdOtp = async (req, res) => {
//   const { otp, newPassword } = req.body; // newPassword key/property should be there while sending

//   const record = await Otp.findOne({
//     userId: req.user.id,
//     otp,
//     type: "password_change",
//     expiresAt: { $gt: Date.now() },
//   });

//   if (!record) {
//     return res.status(400).json({
//       success: false,
//       message: "invalid otp or expired!!!",
//     });
//   }

//   const user = User.findById(req.user.id);
//   user.password = await bcrypt.hash(newPassword, 10);
//   await user.save();

//   await Otp.deleteMany({
//     userId: req.user.id,
//     type: "password_change",
//   }); // delete many because we dont know how many times otps are sent to user email

//   res.status(200).json({
//     success: true,
//     message: "password updated successfully..",
//   });
// };

// export const requestEmailChangeOtp = async (req, res) => {
//   const { newEmail } = req.body;

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();
//   await Otp.create({
//     userId: req.user.id,
//     otp,
//     type: "email_change",
//     newEmail,
//     expiresAt: Date.now() + 10 * 60 * 1000,
//   });

//   const link = `${process.env.FRONTEND_DOMAIN}/verify-email?otp=${otp}&newEmail=${newEmail}`;

//   await sentMail(
//     newEmail,
//     "EMAIL CHANGE OTP",
//     `
//     <p>Your otp to change your email is <b>${otp}</b></p>
//     <p>Click the link below to verify email...</p>
//     <a href="${link}" target="_blank">Verify Email</a>
//     `
//   );

//   res.json({
//     success: true,
//     message: "Otp sent to your new email successfully.",
//   });
// };

// export const verifyEmailChangeOtp = async (req, res) => {
//   const { otp, newEmail } = req.body;

//   const record = await Otp.findOne({
//     userId: req.user.id,
//     otp,
//     type: "email_change",
//     newEmail,
//     expiresAt: { $gt: Date.now() },
//   });

//   if (!record) {
//     return res.status(400).json({
//       success: false,
//       message: "Invalid otp or expired!!!",
//     });
//   }

//   await User.findByIdAndUpdate(req.user.id, {
//     email: newEmail,
//   });

//   await Otp.deleteMany({
//     userId: req.user.id,
//     type: "email_change",
//   });

//   res.json({
//     success: true,
//     message: "Email updated successfully..",
//   });
// };

// export const requestForgot_passwordOtp = asyncHandler(async (req, res) => {
//   const { email } = req.body;

//   const user = await User.findOne({ email });

//   if (!user) {
//     return res.status(400).json({
//       success: false,
//       message: "User not found",
//     });
//   }

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();

//   const hashedOtp = await bcrypt.hash(otp, 10);

//   await Otp.create({
//     userId: user._id,
//     otp: hashedOtp,
//     type: "forgot_password",
//     expiresAt: Date.now() + 10 * 60 * 1000,
//   });

//   const link = `${process.env.FRONTEND_DOMAIN}/reset-password?otp=${otp}&id=${user._id}`;

//   await sentMail(
//     email,
//     "RESET PASSWORD OTP",
//     `
//     <p>Your otp to resetting your password is <b>${otp}</b></p>
//     <p>Click the link below to reset password...</p>
//     <a href="${link}" target="_blank">Reset Password</a>
//     `
//   );

//   res.json({
//     success: true,
//     message: "OTP sent to your email",
//   });
// });

// export const verifyResetPasswordOtp = async (req, res) => {
//   const { email, otp, newPassword } = req.body;

//   const record = await Otp.findOne({
//     userId: req.user.id,
//     type: "forgot_password",
//     expiresAt: {
//       $gt: Date.now(),
//     },
//   });

//   // if (!record) {
//   //   return res.status(400).json({
//   //     success: false,
//   //     message: "Invalid Otp or Expired",
//   //   });
//   // }

//   const isOtpValid = await bcrypt.compare(otp, record.otp);

//   if (!isOtpValid) {
//     return res.status(400).json({
//       success: false,
//       message: "Invalid Otp or Expired !!",
//     });
//   }

//   const user = await User.findById(req.user.id);

//   user.password = await bcrypt.hash(newPassword, 10);
//   await user.save();

//   await Otp.deleteMany({
//     userId: req.user.id,
//     type: "forgot_password",
//   });

//   res.json({
//     success: true,
//     message: "Password reset done successfully",
//   });
// };
