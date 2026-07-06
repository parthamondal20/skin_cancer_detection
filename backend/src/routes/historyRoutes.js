import { Router } from "express";
import { getHistory, deletePrediction, clearHistory } from "../controllers/historyController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// All history routes require authentication
router.use(authMiddleware);

// GET /api/history — Get user's prediction history
router.get("/", getHistory);

// DELETE /api/history/:id — Delete a specific prediction
router.delete("/:id", deletePrediction);

// DELETE /api/history — Clear all prediction history
router.delete("/", clearHistory);

export default router;
