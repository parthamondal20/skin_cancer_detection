import { Router } from "express";
import { register, login, getMe } from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// POST /api/auth/register — Create a new account
router.post("/register", register);

// POST /api/auth/login — Sign in with email and password
router.post("/login", login);

// GET /api/auth/me — Get current user profile (protected)
router.get("/me", authMiddleware, getMe);

export default router;
