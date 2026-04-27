import { pgTable, serial, integer, timestamp, boolean, unique, index } from "drizzle-orm/pg-core"
import { users } from "./users"
import { roles } from "./roles"

export const userRoles = pgTable('user_roles', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    roleId: integer('role_id').notNull().references(() => roles.id, { onDelete: 'cascade' }),
    assignedBy: integer('assigned_by').references(() => users.id),
    assignedAt: timestamp('assigned_at').defaultNow(),
    expiresAt: timestamp('expires_at'),
    isActive: boolean('is_active').default(true),
}, (table) => {
    return {
        unq: unique().on(table.userId, table.roleId),
        userIdIdx: index('idx_user_roles_user').on(table.userId),
        roleIdIdx: index('idx_user_roles_role').on(table.roleId),
    }
})  