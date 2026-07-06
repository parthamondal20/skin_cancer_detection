/**
 * History Controller
 * Handles fetching and deleting prediction history for authenticated users.
 */

import pool from "../configs/db.js";

/**
 * GET /api/history
 * Fetch all predictions for the authenticated user, ordered by most recent.
 */
export const getHistory = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, image_name, image_url, class_name, class_code, confidence, risk, risk_level, color, description, action, all_predictions, created_at
             FROM predictions
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [req.user.id]
        );
        res.status(200).json({
            success: true,
            data: {
                predictions: result.rows,
                count: result.rows.length,
            },
        });
    } catch (error) {
        console.error("Get history error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch prediction history.",
        });
    }
};

/**
 * DELETE /api/history/:id
 * Delete a specific prediction by ID (only if it belongs to the authenticated user).
 */
export const deletePrediction = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM predictions WHERE id = $1 AND user_id = $2 RETURNING id",
            [id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Prediction not found.",
            });
        }

        res.status(200).json({
            success: true,
            message: "Prediction deleted successfully.",
        });
    } catch (error) {
        console.error("Delete prediction error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to delete prediction.",
        });
    }
};

/**
 * DELETE /api/history
 * Delete all predictions for the authenticated user.
 */
export const clearHistory = async (req, res) => {
    try {
        await pool.query(
            "DELETE FROM predictions WHERE user_id = $1",
            [req.user.id]
        );

        res.status(200).json({
            success: true,
            message: "All prediction history cleared.",
        });
    } catch (error) {
        console.error("Clear history error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to clear history.",
        });
    }
};
