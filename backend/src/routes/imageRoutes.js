/**
 * Image Routes
 * Defines API endpoints for image operations.
 */

import { Router } from "express";
import upload from "../middlewares/upload.js";
import { uploadImage } from "../controllers/imageController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// POST /api/image/upload — Upload an image for analysis (Protected)
router.post("/upload", authMiddleware, upload.single("image"), uploadImage);

export default router;
