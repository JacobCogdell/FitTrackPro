import express from "express";
import {
  getGoal,
  saveGoal,
} from "../controllers/goalController.js";

const router = express.Router();

router.get("/:userId", getGoal);
router.post("/", saveGoal);

export default router;