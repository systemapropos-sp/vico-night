import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { categories, products } from "@db/schema";

export const menuRouter = createRouter({
  // Public: Get all categories
  categories: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(categories).orderBy(categories.sortOrder);
  }),

  // Public: Get all available products
  products: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(products)
      .where(eq(products.isAvailable, true))
      .orderBy(products.categoryId, products.name);
  }),

  // Public: Get products by category
  productsByCategory: publicQuery
    .input(z.object({ categoryId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(products)
        .where(
          and(
            eq(products.categoryId, input.categoryId),
            eq(products.isAvailable, true)
          )
        )
        .orderBy(products.name);
    }),

  // Admin: Create product
  createProduct: adminQuery
    .input(
      z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        price: z.string().or(z.number()),
        imageUrl: z.string().optional(),
        categoryId: z.number(),
        isPopular: z.boolean().default(false),
        isAvailable: z.boolean().default(true),
        spiceLevel: z.number().min(0).max(3).default(0),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const priceStr =
        typeof input.price === "number" ? input.price.toFixed(2) : input.price;
      const result = await db.insert(products).values({
        ...input,
        price: priceStr,
      }).$returningId();
      return { id: result[0].id, ...input, price: priceStr };
    }),

  // Admin: Update product
  updateProduct: adminQuery
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).optional(),
        description: z.string().optional(),
        price: z.string().or(z.number()).optional(),
        imageUrl: z.string().optional(),
        categoryId: z.number().optional(),
        isPopular: z.boolean().optional(),
        isAvailable: z.boolean().optional(),
        spiceLevel: z.number().min(0).max(3).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      const updateData: Record<string, unknown> = { ...data };
      if (data.price !== undefined) {
        updateData.price =
          typeof data.price === "number" ? data.price.toFixed(2) : data.price;
      }
      await db
        .update(products)
        .set(updateData)
        .where(eq(products.id, id));
      return { id, ...updateData };
    }),

  // Admin: Delete product
  deleteProduct: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(products).where(eq(products.id, input.id));
      return { success: true };
    }),

  // Admin: Toggle product availability
  toggleProductAvailability: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const [product] = await db
        .select()
        .from(products)
        .where(eq(products.id, input.id));
      if (!product) throw new Error("Product not found");
      const newStatus = !product.isAvailable;
      await db
        .update(products)
        .set({ isAvailable: newStatus })
        .where(eq(products.id, input.id));
      return { id: input.id, isAvailable: newStatus };
    }),
});
