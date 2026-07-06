/**
 * API Service
 * Handles all HTTP requests to the backend.
 */

import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_BASE_URL,
});

// Interceptor: Automatically attach JWT token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

/**
 * Upload an image for skin cancer analysis.
 * @param {File} imageFile - The image file to upload
 * @returns {Promise} - The API response
 */
export const uploadImageForAnalysis = async (imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await api.post("/image/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

/**
 * Register a new user.
 * @param {string} name - User's full name
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise} - { success, data: { user, token } }
 */
export const registerUser = async (name, email, password) => {
    const response = await api.post("/auth/register", { name, email, password });
    return response.data;
};

/**
 * Login with email and password.
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise} - { success, data: { user, token } }
 */
export const loginUser = async (email, password) => {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
};

/**
 * Get the currently authenticated user's profile.
 * @returns {Promise} - { success, data: { user } }
 */
export const getMe = async () => {
    const response = await api.get("/auth/me");
    return response.data;
};

/**
 * Get the user's prediction history.
 * @returns {Promise} - { success, data: { predictions, count } }
 */
export const getHistory = async () => {
    const response = await api.get("/history");
    return response.data;
};

/**
 * Delete a specific prediction from history.
 * @param {number} id - Prediction ID
 * @returns {Promise}
 */
export const deletePrediction = async (id) => {
    const response = await api.delete(`/history/${id}`);
    return response.data;
};

/**
 * Clear all prediction history.
 * @returns {Promise}
 */
export const clearHistory = async () => {
    const response = await api.delete("/history");
    return response.data;
};

export default api;
