import { config } from 'dotenv';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { users } from './src/db/schema/users';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

config();

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString);
const db = drizzle(client);

async function seed() {
    console.log('⏳ Seeding database...');

    const email = 'admin@ke.co.id';
    const password = 'admin';
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await db.select().from(users).where(eq(users.email, email));

    if (existingUser.length === 0) {
        await db.insert(users).values({
            name: 'Admin',
            email: email,
            password: hashedPassword,
            phone: '08123456789',
        });
        console.log('✅ Admin user created.');
    } else {
        await db.update(users).set({ password: hashedPassword }).where(eq(users.email, email));
        console.log('✅ Admin user password updated.');
    }

    await client.end();
}

seed().catch((err) => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
});
