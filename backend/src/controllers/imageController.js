/**
 * Image Controller
 * Handles image upload and forwards to FastAPI prediction server.
 */

import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import { v2 as cloudinary } from "cloudinary";
import pool from "../configs/db.js";

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://localhost:8000";

// Configure Cloudinary if credentials are present in env
const isCloudinaryConfigured = 
    process.env.CLOUDINARY_CLOUD_NAME && 
    process.env.CLOUDINARY_API_KEY && 
    process.env.CLOUDINARY_API_SECRET;

if (isCloudinaryConfigured) {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    console.log("☁️ Cloudinary configured successfully");
} else {
    console.warn("⚠️ Cloudinary not configured. Falling back to local Base64 storage in database.");
}

const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No image file provided. Please upload an image.",
            });
        }

        const { originalname, mimetype, size, path: filePath } = req.file;

        // Forward the image to the FastAPI prediction server
        const formData = new FormData();
        formData.append("file", fs.createReadStream(filePath), {
            filename: originalname,
            contentType: mimetype,
        });

        const aiResponse = await axios.post(
            `${AI_SERVICE_URL}/predict`,
            formData,
            {
                headers: {
                    ...formData.getHeaders(),
                },
                timeout: 30000, // 30 second timeout for prediction
            }
        );

        const prediction = aiResponse.data.prediction;
        const allPredictions = aiResponse.data.all_predictions;

        // Upload to Cloudinary or fallback to Base64
        let imageUrl = null;
        if (isCloudinaryConfigured) {
            try {
                const uploadResult = await cloudinary.uploader.upload(filePath, {
                    folder: "skin_cancer_detection",
                });
                imageUrl = uploadResult.secure_url;
            } catch (clError) {
                console.error("Cloudinary upload failed, falling back to base64:", clError.message);
            }
        }

        if (!imageUrl) {
            try {
                const fileBuffer = fs.readFileSync(filePath);
                imageUrl = `data:${mimetype};base64,${fileBuffer.toString("base64")}`;
            } catch (fsError) {
                console.error("Failed to convert image to base64:", fsError.message);
            }
        }

        // Clean up the uploaded file after prediction & upload
        fs.unlink(filePath, (err) => {
            if (err) console.error("Failed to delete temp file:", err);
        });

        // Save prediction to database
        try {
            await pool.query(
                `INSERT INTO predictions 
                    (user_id, image_name, image_url, class_name, class_code, confidence, risk, risk_level, color, description, action, all_predictions)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
                [
                    req.user.id,
                    originalname,
                    imageUrl,
                    prediction.class_name,
                    prediction.class_code,
                    prediction.confidence,
                    prediction.risk,
                    prediction.risk_level,
                    prediction.color,
                    prediction.description,
                    prediction.action,
                    JSON.stringify(allPredictions),
                ]
            );
        } catch (dbError) {
            console.error("Failed to save prediction to DB:", dbError.message);
            // Don't fail the request — the user still gets their result
        }

        // Return the prediction results
        return res.status(200).json({
            success: true,
            message: "Analysis complete",
            data: {
                originalName: originalname,
                mimeType: mimetype,
                size: size,
                imageUrl: imageUrl,
                prediction: prediction,
                allPredictions: allPredictions,
            },
        });
    } catch (error) {
        // Clean up file on error
        if (req.file?.path) {
            fs.unlink(req.file.path, () => {});
        }

        // Handle specific error from AI service
        if (error.code === "ECONNREFUSED") {
            console.error("AI service unavailable:", error.message);
            return res.status(503).json({
                success: false,
                message: "AI prediction service is not running. Please start the FastAPI server.",
            });
        }

        if (error.response) {
            // AI service returned an error
            console.error("AI service error:", error.response.data);
            return res.status(error.response.status).json({
                success: false,
                message: error.response.data?.detail || "AI prediction failed.",
            });
        }

        console.error("Image upload error:", error);
        return res.status(500).json({
            success: false,
            message: "An error occurred while processing the image.",
        });
    }
};

export { uploadImage };
