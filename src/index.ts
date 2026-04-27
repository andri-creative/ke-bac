import app from "./app";
import dotenv from "dotenv";
import { db } from "./config/db";
import { sql } from "drizzle-orm";

dotenv.config();

const PORT = process.env.PORT || 3030;

async function startServer() {
    try {
        await db.execute(sql`SELECT 1`);
        console.log("✅ Database connected successfully");

        app.listen(Number(PORT), () => {
            console.log(`🚀Server is running http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Database connection failed:", error);
        process.exit(1);
    }
}

if (process.env.NODE_ENV !== "production") {
    startServer();
}

export default app;