import express from "express";
const router = express.Router();
import {
  getGoal,
  setGoal,
  updateGoal,
  deleteGoal,
} from "../../controllers/goalController/goalController.js";

// same route "/" so we can chain both routes
router.route("/").get(getGoal).post(setGoal);

// same route "/:id" so we can chain both routes
router.put("/:id", updateGoal);

router.delete("/:id", deleteGoal);

export default router;
