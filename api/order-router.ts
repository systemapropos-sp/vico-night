import { z } from "zod";
import { eq, and, desc, gte } from "drizzle-orm";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { orders, orderItems } from "@db/schema";

function generateOrderCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export const orderRouter = createRouter({
  // Public: Create order
  create: publicQuery
    .input(
      z.object({
        customerName: z.string().min(1),
        orderType: z.enum(["dine_in", "pickup"]),
        paymentMethod: z.enum(["cash", "card"]),
        items: z.array(
          z.object({
            productId: z.number(),
            productName: z.string(),
            quantity: z.number().min(1),
            unitPrice: z.string().or(z.number()),
            subtotal: z.string().or(z.number()),
          })
        ),
        total: z.string().or(z.number()),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const orderCode = generateOrderCode();
      const totalStr =
        typeof input.total === "number" ? input.total.toFixed(2) : input.total;

      const result = await db.insert(orders).values({
        orderCode,
        customerName: input.customerName,
        orderType: input.orderType,
        paymentMethod: input.paymentMethod,
        status: "pending",
        total: totalStr,
        notes: input.notes || null,
      }).$returningId();

      const orderId = result[0].id;

      for (const item of input.items) {
        await db.insert(orderItems).values({
          orderId,
          productId: item.productId,
          productName: item.productName,
          quantity: item.quantity,
          unitPrice:
            typeof item.unitPrice === "number"
              ? item.unitPrice.toFixed(2)
              : item.unitPrice,
          subtotal:
            typeof item.subtotal === "number"
              ? item.subtotal.toFixed(2)
              : item.subtotal,
        });
      }

      return { orderId, orderCode };
    }),

  // Public: Get order by code
  getByCode: publicQuery
    .input(z.object({ code: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [order] = await db
        .select()
        .from(orders)
        .where(eq(orders.orderCode, input.code.toUpperCase()));
      if (!order) return null;

      const items = await db
        .select()
        .from(orderItems)
        .where(eq(orderItems.orderId, order.id));

      return { ...order, items };
    }),

  // Admin: Get all orders (for kitchen/admin)
  list: adminQuery
    .input(
      z
        .object({
          status: z
            .enum(["pending", "preparing", "ready", "completed", "cancelled"])
            .optional(),
          limit: z.number().min(1).max(100).default(50),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];

      if (input?.status) {
        conditions.push(eq(orders.status, input.status));
      }

      const query = db
        .select()
        .from(orders)
        .orderBy(desc(orders.createdAt))
        .limit(input?.limit || 50);

      const results =
        conditions.length > 0
          ? await query.where(and(...conditions))
          : await query;

      // Get items for each order
      const ordersWithItems = await Promise.all(
        results.map(async (order) => {
          const items = await db
            .select()
            .from(orderItems)
            .where(eq(orderItems.orderId, order.id));
          return { ...order, items };
        })
      );

      return ordersWithItems;
    }),

  // Admin: Update order status
  updateStatus: adminQuery
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["pending", "preparing", "ready", "completed", "cancelled"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(orders)
        .set({ status: input.status })
        .where(eq(orders.id, input.id));
      return { id: input.id, status: input.status };
    }),

  // Admin: Get today's orders for kitchen view
  todayOrders: adminQuery.query(async () => {
    const db = getDb();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const results = await db
      .select()
      .from(orders)
      .where(gte(orders.createdAt, today))
      .orderBy(desc(orders.createdAt));

    const ordersWithItems = await Promise.all(
      results.map(async (order) => {
        const items = await db
          .select()
          .from(orderItems)
          .where(eq(orderItems.orderId, order.id));
        return { ...order, items };
      })
    );

    return ordersWithItems;
  }),

  // Admin: Cancel order
  cancel: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(orders)
        .set({ status: "cancelled" })
        .where(eq(orders.id, input.id));
      return { id: input.id, status: "cancelled" };
    }),
});
