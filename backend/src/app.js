import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import imageRoutes from "./routes/imageRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";

const app = express();
dotenv.config();
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use(limiter);
app.use(cors({
    origin: "*"
}));
app.use(express.json());

// Routes
app.use("/api/image", imageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/history", historyRoutes);

export default app;