import { pgTable, serial, integer, varchar, timestamp, pgEnum } from "drizzle-orm/pg-core"
import { families } from "./families"
import { customers } from "./customers"

export const invitationStatusEnum = pgEnum('invitation_status', ['pending', 'accepted', 'rejected'])

export const familyInvitations = pgTable('family_invitations', {
    id: serial('id').primaryKey(),
    familyId: integer('family_id').notNull().references(() => families.id, { onDelete: 'cascade' }),
    inviterId: integer('inviter_id').notNull().references(() => customers.id, { onDelete: 'cascade' }),
    receiverEmail: varchar('receiver_email', { length: 255 }).notNull(),
    status: invitationStatusEnum('status').default('pending'),
    createdAt: timestamp('created_at').defaultNow(),
})
