import { pgTable, serial, integer, varchar, timestamp, decimal, text } from "drizzle-orm/pg-core"
import { customers } from "./customers"
import { categories } from "./categories"
import { families } from "./families"

export const expenses = pgTable('expenses', {
    id: serial('id').primaryKey(),
    familyId: integer('family_id').references(() => families.id, { onDelete: 'cascade' }),
    customerId: integer('customer_id').notNull().references(() => customers.id, { onDelete: 'cascade' }),
    categoryId: integer('category_id').notNull().references(() => categories.id, { onDelete: 'cascade' }),
    amount: decimal('amount', { precision: 15, scale: 2 }).notNull(),
    description: text('description'),
    date: timestamp('date').defaultNow().notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})
