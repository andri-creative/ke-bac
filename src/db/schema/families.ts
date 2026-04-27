import { pgTable, serial, varchar, timestamp } from "drizzle-orm/pg-core"

export const families = pgTable('families', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 100 }),
    createdAt: timestamp('created_at').defaultNow(),
})
