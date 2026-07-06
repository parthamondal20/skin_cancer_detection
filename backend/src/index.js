import app from "./app.js";
import pool from "./configs/db.js";
import initDb from "./configs/initDb.js";

const PORT = process.env.PORT || 3000;

pool.query('SELECT NOW()', async (err, res) => {
    if (err) {
        console.error('Failed to connect to DB', err);
        process.exit(1);
    } else {
        console.log('Connected to DB at', res.rows[0].now);

        // Initialize database tables
        await initDb();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
});


