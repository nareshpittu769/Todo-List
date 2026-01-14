import express from "express";
import {
  getProfile,
  requestVerifyEmail,
  updatePassword,
  updateProfile,
  verifyEmail,
} from "../../controllers/userContoller/userContoller.js";

const router = express.Router();

router.get("/profile/myprofile", getProfile);
router.post("/profile/update-password",updatePassword)
router.post("/profile/update-profile",updateProfile)
router.post('/email/requestVerify-email',requestVerifyEmail)
router.post('/email/verify-email',verifyEmail)


// router.post("/email/update-email/request-otp", requestEmailChangeOtp);
// router.post("/email/update-email/verify-otp", verifyEmailChangeOtp);
// router.post("/password/forget-password/request-otp", requestForgot_passwordOtp);
// router.post("/password/forget-password/verify-otp", verifyResetPasswordOtp);

export default router;
