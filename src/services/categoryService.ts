import { db } from "../config/db";
import { categories } from "../db/schema/categories";
import { eq } from "drizzle-orm";
import { families } from "../db/schema/families";
import { customers } from "../db/schema/customers";

export async function getAllCategories() {
    return await db.select({
        id: categories.id,
        name: categories.name,
        type: categories.type,
        isActive: categories.isActive,
        createdAt: categories.createdAt,
        family: {
            id: families.id,
            name: families.name
        },
        customer: {
            id: customers.id,
            name: customers.name
        }
    })
    .from(categories)
    .leftJoin(families, eq(categories.familyId, families.id))
    .leftJoin(customers, eq(categories.customerId, customers.id));
}

export async function getCategoryById(id: number) {
    const result = await db.select({
        id: categories.id,
        name: categories.name,
        type: categories.type,
        isActive: categories.isActive,
        createdAt: categories.createdAt,
        family: {
            id: families.id,
            name: families.name
        },
        customer: {
            id: customers.id,
            name: customers.name
        }
    })
    .from(categories)
    .leftJoin(families, eq(categories.familyId, families.id))
    .leftJoin(customers, eq(categories.customerId, customers.id))
    .where(eq(categories.id, id));
    return result[0];
}

export async function createCategory(data: any) {
    const result = await db.insert(categories).values(data).returning();
    return result[0];
}

export async function updateCategory(id: number, data: any) {
    const result = await db.update(categories)
        .set(data)
        .where(eq(categories.id, id))
        .returning();
    return result[0];
}

export async function deleteCategory(id: number) {
    const result = await db.delete(categories)
        .where(eq(categories.id, id))
        .returning();
    return result[0];
}
