import express from "express";
import {
  createNutrition,
  getNutrition,
} from "../controllers/nutritionController.js";

const router = express.Router();

router.get("/:userId", getNutrition);
router.post("/", createNutrition);

export default router;