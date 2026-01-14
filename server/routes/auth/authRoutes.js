import express from "express";
import {
  registerUser,
  logoutUser,
  loginUser,
  refreshToken,
} from "../../controllers/authController/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);
router.post("/refresh", refreshToken);

export default router;
