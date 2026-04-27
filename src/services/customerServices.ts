import { db } from "../config/db";
import { customers } from "../db";
import { formatDateTime } from "../utils/format";
import { eq } from "drizzle-orm";

export const customersColumns = {
    id: customers.id,
    familyId: customers.familyId,
    name: customers.name,
    email: customers.email,
    phone: customers.phone,
    googleId: customers.googleId,
    appleId: customers.appleId,
    avatar: customers.avatar,
    provider: customers.provider,
    isActive: customers.isActive,
    lastLogin: customers.lastLogin,
    createdAt: customers.createdAt,
}


export const getAllCustomer = async () => {
    const data = await db.select(customersColumns).from(customers)

    return data.map(customer => ({
        ...customer,
        lastLogin: customer.lastLogin ? formatDateTime(customer.lastLogin) : '-',
        createdAt: customer.createdAt ? formatDateTime(customer.createdAt) : '-',
    }))
}

export const getByIdCustomer = async (id: number) => {
    const data = await db.select(customersColumns).from(customers).where(eq(customers.id, id))

    return data.map(customer => ({
        ...customer,
        lastLogin: customer.lastLogin ? formatDateTime(customer.lastLogin) : '-',
        createdAt: customer.createdAt ? formatDateTime(customer.createdAt) : '-',
    }))
}