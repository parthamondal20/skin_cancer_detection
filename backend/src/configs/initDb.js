import pool from "./db.js";

/**
 * Initialize database tables.
 * Creates the `users` and `predictions` tables if they don't already exist.
 */
const initDb = async () => {
    const createUsersTable = `
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
        );
    `;

    const createPredictionsTable = `
        CREATE TABLE IF NOT EXISTS predictions (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            image_name VARCHAR(255),
            image_url TEXT,
            class_name VARCHAR(100) NOT NULL,
            class_code VARCHAR(20) NOT NULL,
            confidence REAL NOT NULL,
            risk VARCHAR(50),
            risk_level VARCHAR(20),
            color VARCHAR(10),
            description TEXT,
            action TEXT,
            all_predictions JSONB,
            created_at TIMESTAMP DEFAULT NOW()
        );
    `;

    try {
        await pool.query(createUsersTable);
        await pool.query(createPredictionsTable);
        
        // Dynamic migration for existing DB schemas
        try {
            await pool.query(`ALTER TABLE predictions ADD COLUMN IF NOT EXISTS image_url TEXT;`);
        } catch (alterError) {
            console.log("ℹ️ image_url column check completed");
        }
        
        console.log("✅ Database tables initialized");
    } catch (error) {
        console.error("❌ Failed to initialize database tables:", error.message);
        throw error;
    }
};

export default initDb;

