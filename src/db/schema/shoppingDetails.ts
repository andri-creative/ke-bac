import { pgTable, serial, integer, varchar, decimal } from "drizzle-orm/pg-core"
import { expenses } from "./expenses"

export const shoppingDetails = pgTable('shopping_details', {
    id: serial('id').primaryKey(),
    expenseId: integer('expense_id').notNull().references(() => expenses.id, { onDelete: 'cascade' }),
    itemName: varchar('item_name', { length: 200 }).notNull(),
    quantity: integer('quantity').default(1).notNull(),
    price: decimal('price', { precision: 15, scale: 2 }).notNull(),
    total: decimal('total', { precision: 15, scale: 2 }).notNull(),
})
