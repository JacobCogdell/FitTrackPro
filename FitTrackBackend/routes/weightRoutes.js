import express from "express";
import {
  createWeight,
  getWeights,
} from "../controllers/weightController.js";

const router = express.Router();

router.get("/:userId", getWeights);
router.post("/", createWeight);

export default router;