import { config } from 'dotenv';
import postgres from 'postgres';

config();

const sql = postgres(process.env.DATABASE_URL!);

async function main() {
    console.log("⏳ Sedang membersihkan database...");
    try {
        // Menghapus semua tabel di schema public
        await sql`DROP SCHEMA public CASCADE;`;
        await sql`CREATE SCHEMA public;`;
        await sql`GRANT ALL ON SCHEMA public TO postgres;`;
        await sql`GRANT ALL ON SCHEMA public TO public;`;
        console.log("✅ Database berhasil dibersihkan!");
    } catch (err) {
        console.error("❌ Gagal membersihkan database:", err);
    } finally {
        await sql.end();
    }
}

main();
