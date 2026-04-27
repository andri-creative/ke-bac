import { pgTable, serial, varchar, timestamp, boolean, pgEnum, index, integer } from "drizzle-orm/pg-core"
import { families } from "./families"

export const providerEnum = pgEnum('provider_type', ['email', 'google', 'apple'])

export const customers = pgTable('customers', {
    id: serial('id').primaryKey(),
    familyId: integer('family_id').references(() => families.id, { onDelete: 'set null' }),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).unique(),
    phone: varchar('phone', { length: 20 }).unique(),
    password: varchar('password', { length: 255 }),
    googleId: varchar('google_id', { length: 255 }).unique(),
    appleId: varchar('apple_id', { length: 255 }).unique(),
    avatar: varchar('avatar', { length: 255 }),
    provider: providerEnum('provider'),
    deviceToken: varchar('device_token', { length: 255 }),
    isActive: boolean('is_active').default(true),
    lastLogin: timestamp('last_login'),
    createdAt: timestamp('created_at').defaultNow(),
}, (table) => {
    return {
        emailIdx: index('idx_customers_email').on(table.email),
        googleIdx: index('idx_customers_google').on(table.googleId),
        appleIdx: index('idx_customers_apple').on(table.appleId),
    }
})