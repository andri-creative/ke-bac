import { pgTable, serial, integer, varchar, timestamp, boolean, pgEnum } from "drizzle-orm/pg-core"
import { customers } from "./customers"
import { families } from "./families"

export const categoryTypeEnum = pgEnum('category_type', ['income', 'expense'])

export const categories = pgTable('categories', {
    id: serial('id').primaryKey(),
    familyId: integer('family_id').references(() => families.id, { onDelete: 'cascade' }),
    customerId: integer('customer_id').references(() => customers.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 100 }).notNull(),
    type: categoryTypeEnum('type').notNull(),
    isActive: boolean('is_active').default(true),
    createdAt: timestamp('created_at').defaultNow(),
})
